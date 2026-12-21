[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / isCorner

# Function: isCorner()

> **isCorner**(`prev`, `at`, `next`, `cornerAngle`): `boolean`

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:124](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L124)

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
