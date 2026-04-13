from unittest import TestCase

from tree_sitter import Language, Parser
import tree_sitter_nand2tetris_vm


class TestLanguage(TestCase):
    def test_can_load_grammar(self):
        try:
            Parser(Language(tree_sitter_nand2tetris_vm.language()))
        except Exception:
            self.fail("Error loading Nand2tetris Virtual Machine language grammar")
