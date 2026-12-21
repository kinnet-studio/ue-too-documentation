[@ue-too/being-portable](../globals.md) / LoadOptions

# Type Alias: LoadOptions

> **LoadOptions** = `object`

Defined in: [being-portable/src/api-types.ts:90](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L90)

## Properties

### autoStart?

> `readonly` `optional` **autoStart**: `boolean`

Defined in: [being-portable/src/api-types.ts:96](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L96)

Defaults to `true`. Ignored when `snapshot` is given.

***

### restoreMode?

> `readonly` `optional` **restoreMode**: [`RestoreMode`](RestoreMode.md)

Defined in: [being-portable/src/api-types.ts:94](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L94)

Defaults to `'strict'`.

***

### snapshot?

> `readonly` `optional` **snapshot**: `unknown`

Defined in: [being-portable/src/api-types.ts:92](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L92)

Restore this snapshot instead of starting.
