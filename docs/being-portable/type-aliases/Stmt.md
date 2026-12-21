[@ue-too/being-portable](../globals.md) / Stmt

# Type Alias: Stmt

> **Stmt** = \{ `set`: `string`; `to`: [`Expr`](Expr.md); \} \| \{ `push`: `string`; `value`: [`Expr`](Expr.md); \} \| \{ `index`: [`Expr`](Expr.md); `removeAt`: `string`; \} \| \{ `else?`: readonly `Stmt`[]; `if`: [`Expr`](Expr.md); `then`: readonly `Stmt`[]; \} \| \{ `args?`: `Readonly`\<`Record`\<`string`, [`Expr`](Expr.md)\>\>; `call`: `string`; `into?`: `string`; \} \| \{ `output`: [`Expr`](Expr.md); \}

Defined in: [being-portable/src/format/types.ts:60](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/being-portable/src/format/types.ts#L60)

A statement.
