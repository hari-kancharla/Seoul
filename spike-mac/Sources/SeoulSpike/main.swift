import AppKit

let app = NSApplication.shared
let delegate = AppDelegate(arguments: CommandLine.arguments)
app.delegate = delegate
app.setActivationPolicy(.regular)
app.mainMenu = Menu.make()
app.run()
