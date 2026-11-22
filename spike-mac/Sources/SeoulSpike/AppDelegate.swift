import AppKit
import WebKit

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    static let startURL = URL(string: "\(SchemeHandler.scheme)://app/index.html")!

    private var window: NSWindow!
    private var webView: WKWebView!
    private let checkOutput: URL?
    private let checkAsks: Bool
    private let size: NSSize
    private let snapshot: URL?

    nonisolated init(arguments: [String]) {
        if let index = arguments.firstIndex(of: "--check"), index + 1 < arguments.count {
            checkOutput = URL(fileURLWithPath: arguments[index + 1])
        } else {
            checkOutput = nil
        }
        checkAsks = !arguments.contains("--no-ask")
        size = Self.value(after: "--size", in: arguments).flatMap(Self.parseSize) ?? NSSize(width: 1100, height: 760)
        snapshot = Self.value(after: "--snapshot", in: arguments).map { URL(fileURLWithPath: $0) }
        super.init()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let webRoot = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(SchemeHandler(root: webRoot), forURLScheme: SchemeHandler.scheme)
        config.userContentController.addScriptMessageHandler(Bridge(), contentWorld: .page, name: Bridge.name)

        webView = WKWebView(frame: NSRect(origin: .zero, size: size), configuration: config)
        webView.navigationDelegate = self
        if #available(macOS 13.3, *) { webView.isInspectable = true }

        window = NSWindow(
            contentRect: webView.frame,
            styleMask: [.titled, .closable, .miniaturizable, .resizable],
            backing: .buffered,
            defer: false
        )
        window.title = "Seoul Spike"
        window.contentView = webView
        window.center()
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)

        webView.load(URLRequest(url: Self.startURL))

        if checkOutput != nil {
            DispatchQueue.main.asyncAfter(deadline: .now() + 240) { [weak self] in
                self?.finishCheck(json: #"{"error":"The check did not finish within 240 seconds."}"#)
            }
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    @objc func reload(_ sender: Any?) { webView.reload() }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard checkOutput != nil else { return }
        webView.callAsyncJavaScript(
            "return await window.spike.runAll(ask)",
            arguments: ["ask": checkAsks],
            in: nil,
            in: .page
        ) { [weak self] result in
            switch result {
            case .success(let value): self?.finishCheck(json: value as? String ?? "null")
            case .failure(let error): self?.finishCheck(json: Self.errorJSON(error))
            }
        }
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        if checkOutput != nil { finishCheck(json: Self.errorJSON(error)) }
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        if checkOutput != nil { finishCheck(json: Self.errorJSON(error)) }
    }

    private func finishCheck(json: String) {
        guard let output = checkOutput else { return }
        try? Data((json + "\n").utf8).write(to: output)
        guard let snapshot else {
            NSApp.terminate(nil)
            return
        }
        webView.takeSnapshot(with: nil) { [size] image, _ in
            if let image, let png = Self.png(image, size: size) { try? png.write(to: snapshot) }
            NSApp.terminate(nil)
        }
    }

    private static func png(_ image: NSImage, size: NSSize) -> Data? {
        guard let rep = NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: Int(size.width), pixelsHigh: Int(size.height),
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
        ) else { return nil }
        rep.size = size
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
        image.draw(in: NSRect(origin: .zero, size: size))
        NSGraphicsContext.restoreGraphicsState()
        return rep.representation(using: .png, properties: [:])
    }

    private nonisolated static func value(after flag: String, in arguments: [String]) -> String? {
        guard let index = arguments.firstIndex(of: flag), index + 1 < arguments.count else { return nil }
        return arguments[index + 1]
    }

    private nonisolated static func parseSize(_ text: String) -> NSSize? {
        let parts = text.split(separator: "x").compactMap { Double($0) }
        guard parts.count == 2 else { return nil }
        return NSSize(width: parts[0], height: parts[1])
    }

    private static func errorJSON(_ error: Error) -> String {
        let body = ["error": error.localizedDescription]
        let data = (try? JSONSerialization.data(withJSONObject: body)) ?? Data("{}".utf8)
        return String(decoding: data, as: UTF8.self)
    }
}
