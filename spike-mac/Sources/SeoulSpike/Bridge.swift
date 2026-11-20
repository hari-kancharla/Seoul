import Foundation
import WebKit

// The page calls window.webkit.messageHandlers.seoul.postMessage({ call, args }) and awaits the reply.
final class Bridge: NSObject, WKScriptMessageHandlerWithReply {
    static let name = "seoul"

    private static var osVersion: String {
        let v = ProcessInfo.processInfo.operatingSystemVersion
        return "\(v.majorVersion).\(v.minorVersion).\(v.patchVersion)"
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage,
        replyHandler: @escaping (Any?, String?) -> Void
    ) {
        guard message.frameInfo.securityOrigin.protocol == SchemeHandler.scheme else {
            replyHandler(nil, "Calls are only answered for the bundled page.")
            return
        }
        guard let body = message.body as? [String: Any], let call = body["call"] as? String else {
            replyHandler(nil, "A bridge call needs a call name.")
            return
        }
        let args = body["args"] as? [String: Any] ?? [:]

        switch call {
        case "ping":
            replyHandler(
                [
                    "reply": "pong",
                    "echo": args["from"] ?? NSNull(),
                    "shell": "mac",
                    "os": Self.osVersion,
                ],
                nil
            )
        case "tabs.list":
            let ask = args["ask"] as? Bool ?? true
            TabReader.readAll(ask: ask) { browsers in
                DispatchQueue.main.async { replyHandler(browsers, nil) }
            }
        default:
            replyHandler(nil, "Unknown call \(call).")
        }
    }
}
