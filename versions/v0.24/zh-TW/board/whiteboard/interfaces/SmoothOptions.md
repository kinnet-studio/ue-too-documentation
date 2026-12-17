[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / SmoothOptions

# 介面: SmoothOptions

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:8](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L8)

How [smoothStroke](../functions/smoothStroke.md) rounds a stroke.

## 屬性

### cornerAngle

> **cornerAngle**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:10](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L10)

A sample turning by at least this much (radians) stays a sharp corner.

***

### minSegment

> **minSegment**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:12](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L12)

Segments shorter than this (world units) are left straight.

***

### tolerance

> **tolerance**: `number`

定義於: [packages/board/src/whiteboard/geometry/smooth.ts:17](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L17)

How far (world units) the line through the filled-in points may stray
from the curve. Must be positive.
