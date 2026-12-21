[@ue-too/being-portable](../globals.md) / MachineDefinition

# 型エイリアス: MachineDefinition

> **MachineDefinition** = [`MachineBody`](MachineBody.md) & `object`

定義: [being-portable/src/format/types.ts:170](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/being-portable/src/format/types.ts#L170)

A complete portable machine definition document.

## 型宣言

### effects?

> `readonly` `optional` **effects**: `Readonly`\<`Record`\<`string`, [`EffectDeclaration`](EffectDeclaration.md)\>\>

### format

> `readonly` **format**: `"being-machine@1"`

### id

> `readonly` **id**: `string`

### machines?

> `readonly` `optional` **machines**: `Readonly`\<`Record`\<`string`, [`MachineBody`](MachineBody.md)\>\>

### revision

> `readonly` **revision**: `number`
