[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / insideCapsule

# 函式: insideCapsule()

> **insideCapsule**(`p`, `capsule`): `boolean`

定義於: [packages/board/src/whiteboard/geometry/erase.ts:29](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/erase.ts#L29)

Whether `p` is strictly inside the capsule: closer than `radius` to the
segment `from`–`to`. A point on the edge is outside.

## 參數

### p

`Point`

### capsule

[`Capsule`](../interfaces/Capsule.md)

## 回傳

`boolean`
