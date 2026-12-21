[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / extendSmoothStroke

# Function: extendSmoothStroke()

> **extendSmoothStroke**(`samples`, `settled`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:300](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L300)

Produce the same line as [smoothStroke](smoothStroke.md) after one new sample.
Segment j needs knots through j + 2. With filtering, that last knot
needs sample j + 3, so the last two segments remain provisional.

## Parameters

### samples

[`PointPair`](../type-aliases/PointPair.md)[]

The pointer samples so far, at least two

### settled

[`PointPair`](../type-aliases/PointPair.md)[]

Initialize with [samples[0]] and reuse for this stroke.

### options

[`SmoothOptions`](../interfaces/SmoothOptions.md)

How to smooth

## Returns

[`PointPair`](../type-aliases/PointPair.md)[]
