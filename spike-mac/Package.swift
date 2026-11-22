// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "SeoulSpike",
    platforms: [.macOS(.v13)],
    targets: [
        .executableTarget(
            name: "SeoulSpike",
            path: "Sources/SeoulSpike",
            linkerSettings: [
                .linkedFramework("AppKit"),
                .linkedFramework("WebKit"),
                .linkedFramework("Carbon"),
            ]
        )
    ]
)
