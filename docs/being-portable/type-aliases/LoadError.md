[@ue-too/being-portable](../globals.md) / LoadError

# Type Alias: LoadError

> **LoadError** = `object`

Defined in: [being-portable/src/errors.ts:47](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/being-portable/src/errors.ts#L47)

One problem found while loading a definition or restoring a snapshot.

## Properties

### code

> `readonly` **code**: [`LoadErrorCode`](LoadErrorCode.md)

Defined in: [being-portable/src/errors.ts:48](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/being-portable/src/errors.ts#L48)

***

### message

> `readonly` **message**: `string`

Defined in: [being-portable/src/errors.ts:49](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/being-portable/src/errors.ts#L49)

***

### path

> `readonly` **path**: `string`

Defined in: [being-portable/src/errors.ts:51](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/being-portable/src/errors.ts#L51)

JSON path into the document, e.g. `states.READY.on.select.do[1]`.
