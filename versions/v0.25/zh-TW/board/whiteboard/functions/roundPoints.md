[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / roundPoints

# 函式: roundPoints()

> **roundPoints**(`points`, `decimals`): [`PointPair`](../type-aliases/PointPair.md)[]

定義於: [packages/board/src/whiteboard/geometry/simplify.ts:80](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/simplify.ts#L80)

Rounds every coordinate to `decimals` places (half away from zero), to keep
saved drawings small.

## 參數

### points

[`PointPair`](../type-aliases/PointPair.md)[]

### decimals

`number` = `2`

## 回傳

[`PointPair`](../type-aliases/PointPair.md)[]
