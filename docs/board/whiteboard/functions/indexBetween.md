[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / indexBetween

# Function: indexBetween()

> **indexBetween**(`before`, `after`): `string`

Defined in: [packages/board/src/whiteboard/document/fractional-index.ts:47](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/document/fractional-index.ts#L47)

A key that sorts after `before` and before `after`.

## Parameters

### before

`string` | `null`

### after

`string` | `null`

## Returns

`string`

## Remarks

`null` means "no neighbour on that side". Appending (`after` null) takes
the shortest key above `before`, so a long run of appends grows by one
character about every 60 keys.
