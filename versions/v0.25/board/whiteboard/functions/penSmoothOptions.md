[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / penSmoothOptions

# Function: penSmoothOptions()

> **penSmoothOptions**(`zoom`): [`SmoothOptions`](../interfaces/SmoothOptions.md)

Defined in: [packages/board/src/whiteboard/geometry/stroke-defaults.ts:59](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/stroke-defaults.ts#L59)

The smoothing options the pen uses at a zoom level, with the screen-pixel
tuning values converted to world units.

## Parameters

### zoom

`number`

The camera zoom (screen px per world unit)

## Returns

[`SmoothOptions`](../interfaces/SmoothOptions.md)

Options for `smoothStroke` and `extendSmoothStroke`
