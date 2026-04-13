import XCTest
import SwiftTreeSitter
import TreeSitterNand2tetrisVm

final class TreeSitterNand2tetrisVmTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_nand2tetris_vm())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Nand2tetris Virtual Machine language grammar")
    }
}
