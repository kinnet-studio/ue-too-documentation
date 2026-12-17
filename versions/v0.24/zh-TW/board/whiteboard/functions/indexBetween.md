[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / indexBetween

# 函式: indexBetween()

> **indexBetween**(`before`, `after`): `string`

定義於: [packages/board/src/whiteboard/document/fractional-index.ts:47](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/document/fractional-index.ts#L47)

A key that sorts after `before` and before `after`.

## 參數

### before

`string` | `null`

### after

`string` | `null`

## 回傳

`string`

## 備註

`null` means "no neighbour on that side". Appending (`after` null) takes
the shortest key above `before`, so a long run of appends grows by one
character about every 60 keys.
