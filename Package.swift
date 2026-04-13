// swift-tools-version:5.3

import Foundation
import PackageDescription

var sources = ["src/parser.c"]
if FileManager.default.fileExists(atPath: "src/scanner.c") {
    sources.append("src/scanner.c")
}

let package = Package(
    name: "TreeSitterNand2tetrisVm",
    products: [
        .library(name: "TreeSitterNand2tetrisVm", targets: ["TreeSitterNand2tetrisVm"]),
    ],
    dependencies: [
        .package(name: "SwiftTreeSitter", url: "https://github.com/tree-sitter/swift-tree-sitter", from: "0.9.0"),
    ],
    targets: [
        .target(
            name: "TreeSitterNand2tetrisVm",
            dependencies: [],
            path: ".",
            sources: sources,
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift",
            cSettings: [.headerSearchPath("src")]
        ),
        .testTarget(
            name: "TreeSitterNand2tetrisVmTests",
            dependencies: [
                "SwiftTreeSitter",
                "TreeSitterNand2tetrisVm",
            ],
            path: "bindings/swift/TreeSitterNand2tetrisVmTests"
        )
    ],
    cLanguageStandard: .c11
)
