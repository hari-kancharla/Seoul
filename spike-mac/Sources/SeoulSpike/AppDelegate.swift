import AppKit
import WebKit

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    static let startURL = URL(string: "\(SchemeHandler.scheme)://app/index.html")!

    private var window: NSWindow!
    private var webView: WKWebView!
    private let checkOutput: URL?
    private let checkAsks: Bool

    nonisolated init(arguments: [String]) {
        if let index = arguments.firstIndex(of: "--check"), index + 1 < arguments.count {
            checkOutput = URL(fileURLWithPath: arguments[index + 1])
        } else {
            checkOutput = nil
        }
        checkAsks = !arguments.contains("--no-ask")
        super.init()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let webRoot = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(SchemeHandler(root: webRoot), forURLScheme: SchemeHandler.scheme)
        config.userContentController.addScriptMessageHandler(Bridge(), contentWorld: .page, name: Bridge.name)

        webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 1100, height: 760), configuration: config)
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
        NSApp.terminate(nil)
    }

    private static func errorJSON(_ error: Error) -> String {
        let body = ["error": error.localizedDescription]
        let data = (try? JSONSerialization.data(withJSONObject: body)) ?? Data("{}".utf8)
        return String(decoding: data, as: UTF8.self)
    }
}
