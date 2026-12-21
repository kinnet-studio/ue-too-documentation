[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / isCorner

# Function: isCorner()

> **isCorner**(`prev`, `at`, `next`, `cornerAngle`): `boolean`

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:124](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L124)

Whether the stroke turns by at least `cornerAngle` (radians) at `at`,
between `at − prev` and `next − at`. A zero-length side has no direction
and counts as a corner.

## Parameters

### prev

[`PointPair`](../type-aliases/PointPair.md)

### at

[`PointPair`](../type-aliases/PointPair.md)

### next

[`PointPair`](../type-aliases/PointPair.md)

### cornerAngle

`number`

## Returns

`boolean`
