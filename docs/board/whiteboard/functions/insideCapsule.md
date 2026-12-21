[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / insideCapsule

# Function: insideCapsule()

> **insideCapsule**(`p`, `capsule`): `boolean`

Defined in: [packages/board/src/whiteboard/geometry/erase.ts:29](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/erase.ts#L29)

Whether `p` is strictly inside the capsule: closer than `radius` to the
segment `from`–`to`. A point on the edge is outside.

## Parameters

### p

`Point`

### capsule

[`Capsule`](../interfaces/Capsule.md)

## Returns

`boolean`
