[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / insideCapsule

# 関数: insideCapsule()

> **insideCapsule**(`p`, `capsule`): `boolean`

定義: [packages/board/src/whiteboard/geometry/erase.ts:29](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/erase.ts#L29)

Whether `p` is strictly inside the capsule: closer than `radius` to the
segment `from`–`to`. A point on the edge is outside.

## パラメータ

### p

`Point`

### capsule

[`Capsule`](../interfaces/Capsule.md)

## 戻り値

`boolean`
