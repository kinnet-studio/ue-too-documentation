[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / insideCapsule

# Function: insideCapsule()

> **insideCapsule**(`p`, `capsule`): `boolean`

Defined in: [packages/board/src/whiteboard/geometry/erase.ts:29](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/erase.ts#L29)

Whether `p` is strictly inside the capsule: closer than `radius` to the
segment `from`–`to`. A point on the edge is outside.

## Parameters

### p

`Point`

### capsule

[`Capsule`](../interfaces/Capsule.md)

## Returns

`boolean`
