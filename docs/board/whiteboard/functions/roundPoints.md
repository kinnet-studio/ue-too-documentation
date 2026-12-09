[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / roundPoints

# Function: roundPoints()

> **roundPoints**(`points`, `decimals`): [`PointPair`](../type-aliases/PointPair.md)[]

Defined in: [packages/board/src/whiteboard/geometry/simplify.ts:80](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/geometry/simplify.ts#L80)

Rounds every coordinate to `decimals` places (half away from zero), to keep
saved drawings small.

## Parameters

### points

[`PointPair`](../type-aliases/PointPair.md)[]

### decimals

`number` = `2`

## Returns

[`PointPair`](../type-aliases/PointPair.md)[]
