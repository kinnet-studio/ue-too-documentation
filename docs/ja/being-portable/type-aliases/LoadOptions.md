[@ue-too/being-portable](../globals.md) / LoadOptions

# 型エイリアス: LoadOptions

> **LoadOptions** = `object`

定義: [being-portable/src/api-types.ts:90](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L90)

## プロパティ

### autoStart?

> `readonly` `optional` **autoStart**: `boolean`

定義: [being-portable/src/api-types.ts:96](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L96)

Defaults to `true`. Ignored when `snapshot` is given.

***

### restoreMode?

> `readonly` `optional` **restoreMode**: [`RestoreMode`](RestoreMode.md)

定義: [being-portable/src/api-types.ts:94](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L94)

Defaults to `'strict'`.

***

### snapshot?

> `readonly` `optional` **snapshot**: `unknown`

定義: [being-portable/src/api-types.ts:92](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/being-portable/src/api-types.ts#L92)

Restore this snapshot instead of starting.
