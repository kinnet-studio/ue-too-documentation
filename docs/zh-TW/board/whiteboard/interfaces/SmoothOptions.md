[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / SmoothOptions

# 介面: SmoothOptions

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:8](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L8)

How [smoothStroke](../functions/smoothStroke.md) rounds a stroke.

## 屬性

### cornerAngle

> **cornerAngle**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:10](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L10)

A sample turning by at least this much (radians) stays a sharp corner.

***

### gaussianMaxStep?

> `optional` **gaussianMaxStep**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:17](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L17)

Filter non-corner samples when both steps fit this distance in
world units. Omit to keep every sample.

***

### minSegment

> **minSegment**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:12](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L12)

Segments shorter than this (world units) are left straight.

***

### tolerance

> **tolerance**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:22](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L22)

How far (world units) the line through the filled-in points may stray
from the curve. Must be positive.
