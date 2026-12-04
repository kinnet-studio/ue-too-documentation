[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / simplifyPoints

# Function: simplifyPoints()

> **simplifyPoints**(`points`, `tolerance`): [`PointPair`](../type-aliases/PointPair.md)[]

Defined in: [packages/board/src/whiteboard/geometry/simplify.ts:36](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/geometry/simplify.ts#L36)

Drops points that stray less than `tolerance` from the line through their
neighbours (Ramer–Douglas–Peucker), keeping both ends.

## Parameters

### points

[`PointPair`](../type-aliases/PointPair.md)[]

### tolerance

`number`

## Returns

[`PointPair`](../type-aliases/PointPair.md)[]

## Remarks

Iterative, so very long strokes can't overflow the call stack.
