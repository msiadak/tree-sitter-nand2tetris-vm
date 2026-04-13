package tree_sitter_nand2tetris_vm_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_nand2tetris_vm "github.com/msiadak/tree-sitter-nand2tetris-vm/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_nand2tetris_vm.Language())
	if language == nil {
		t.Errorf("Error loading Nand2tetris Virtual Machine language grammar")
	}
}
