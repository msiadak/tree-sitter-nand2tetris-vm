/**
 * @file VM language from the Nand2tetris course (https://nand2tetris.org)
 * @author msiadak <mike.siadak@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: 'nand2tetris_vm',

  rules: {
    // TODO: add the actual grammar rules
    source_file: ($) => repeat(choice($._command, $.function_block)),

    _command: ($) =>
      choice(
        $.add,
        $.sub,
        $.neg,
        $.eq,
        $.gt,
        $.lt,
        $.and,
        $.or,
        $.not,
        $.push,
        $.pop,
        $.label,
        $.goto,
        $.if_goto,
        $.call
      ),

    add: ($) => 'add',
    sub: ($) => 'sub',
    neg: ($) => 'neg',
    eq: ($) => 'eq',
    gt: ($) => 'gt',
    lt: ($) => 'lt',
    and: ($) => 'and',
    or: ($) => 'or',
    not: ($) => 'not',
    push: ($) => seq('push', $.segment, $.index),
    pop: ($) => seq('pop', $.segment, $.index),
    label: ($) => seq('label', $.symbol),
    goto: ($) => seq('goto', $.symbol),
    if_goto: ($) => seq('if-goto', $.symbol),
    call: ($) => seq('call', $.symbol, field('num_args', $.index)),

    index: ($) => /0|[1-9][0-9]*/,
    symbol: ($) => /[a-zA-Z_.$:]+[a-zA-Z0-9_.$:]*/,

    function_block: ($) =>
      seq(
        field(
          'signature',
          seq('function', field('name', $.symbol), field('num_locals', $.index))
        ),
        field('body', repeat($._command)),
        field('return', 'return')
      ),

    segment: ($) =>
      choice(
        'argument',
        'local',
        'static',
        'constant',
        'this',
        'that',
        'pointer',
        'temp'
      ),
  },
});
