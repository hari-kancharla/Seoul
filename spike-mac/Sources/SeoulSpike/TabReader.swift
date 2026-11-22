import AppKit
import Carbon

struct Browser {
    let name: String
    let bundleID: String
    let titleProperty: String
}

// Reads open tabs with AppleScript. A browser that is not running is never launched.
enum TabReader {
    static let browsers = [
        Browser(name: "Safari", bundleID: "com.apple.Safari", titleProperty: "name"),
        Browser(name: "Chrome", bundleID: "com.google.Chrome", titleProperty: "title"),
    ]

    private static let queue = DispatchQueue(label: "tabs")

    static func readAll(ask: Bool, done: @escaping ([[String: Any]]) -> Void) {
        queue.async {
            done(browsers.map { read($0, ask: ask) })
        }
    }

    private static func read(_ browser: Browser, ask: Bool) -> [String: Any] {
        let started = Date()
        var result = readTabs(browser, ask: ask)
        result["browser"] = browser.name
        result["ms"] = Int(Date().timeIntervalSince(started) * 1000)
        return result
    }

    private static func readTabs(_ browser: Browser, ask: Bool) -> [String: Any] {
        var result: [String: Any] = [:]

        guard NSWorkspace.shared.urlForApplication(withBundleIdentifier: browser.bundleID) != nil else {
            result["state"] = "not installed"
            return result
        }
        guard !NSRunningApplication.runningApplications(withBundleIdentifier: browser.bundleID).isEmpty else {
            result["state"] = "not open"
            return result
        }

        let permission = Permission.check(bundleID: browser.bundleID, ask: ask)
        result["permission"] = Int(permission)
        guard permission == noErr else {
            result["state"] = state(for: Int(permission))
            return result
        }

        var tabs: [[String: String]] = []
        var errorNumber: Int?
        DispatchQueue.main.sync {
            var error: NSDictionary?
            let output = NSAppleScript(source: script(for: browser))?.executeAndReturnError(&error)
            if let error {
                errorNumber = error[NSAppleScript.errorNumber] as? Int ?? -1
            } else if let output {
                tabs = parse(output)
            }
        }
        if let errorNumber {
            result["state"] = state(for: errorNumber)
            result["code"] = errorNumber
        } else {
            result["state"] = "read"
            result["tabs"] = tabs
        }
        return result
    }

    private static func state(for code: Int) -> String {
        switch code {
        case Int(errAEEventNotPermitted): return "refused"
        case Int(errAEEventWouldRequireUserConsent): return "not asked"
        case Int(errAETimeout): return "not right now"
        case Int(procNotFound): return "not open"
        default: return "error"
        }
    }

    private static func script(for browser: Browser) -> String {
        """
        tell application id "\(browser.bundleID)"
            set out to {}
            repeat with w in windows
                try
                    repeat with t in tabs of w
                        set end of out to {\(browser.titleProperty) of t, URL of t}
                    end repeat
                end try
            end repeat
            return out
        end tell
        """
    }

    private static func parse(_ list: NSAppleEventDescriptor) -> [[String: String]] {
        guard list.numberOfItems > 0 else { return [] }
        return (1...list.numberOfItems).compactMap { index in
            guard let item = list.atIndex(index) else { return nil }
            return ["title": text(item.atIndex(1)), "url": text(item.atIndex(2))]
        }
    }

    private static func text(_ descriptor: NSAppleEventDescriptor?) -> String {
        guard let descriptor, descriptor.descriptorType != typeType else { return "" }
        return descriptor.stringValue ?? ""
    }
}

enum Permission {
    // noErr when allowed, errAEEventNotPermitted when refused, errAEEventWouldRequireUserConsent when not asked yet.
    static func check(bundleID: String, ask: Bool) -> OSStatus {
        var target = AEAddressDesc()
        let id = Array(bundleID.utf8)
        let created = id.withUnsafeBytes { bytes in
            AECreateDesc(typeApplicationBundleID, bytes.baseAddress, bytes.count, &target)
        }
        guard created == noErr else { return OSStatus(created) }
        defer { AEDisposeDesc(&target) }
        return AEDeterminePermissionToAutomateTarget(&target, typeWildCard, typeWildCard, ask)
    }
}
