[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / penSmoothOptions

# 関数: penSmoothOptions()

> **penSmoothOptions**(`zoom`): [`SmoothOptions`](../interfaces/SmoothOptions.md)

定義: [packages/board/src/whiteboard/geometry/stroke-defaults.ts:59](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/stroke-defaults.ts#L59)

The smoothing options the pen uses at a zoom level, with the screen-pixel
tuning values converted to world units.

## パラメータ

### zoom

`number`

The camera zoom (screen px per world unit)

## 戻り値

[`SmoothOptions`](../interfaces/SmoothOptions.md)

Options for `smoothStroke` and `extendSmoothStroke`
