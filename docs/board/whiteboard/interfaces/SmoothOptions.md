[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / SmoothOptions

# Interface: SmoothOptions

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:8](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L8)

How [smoothStroke](../functions/smoothStroke.md) rounds a stroke.

## Properties

### cornerAngle

> **cornerAngle**: `number`

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:10](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L10)

A sample turning by at least this much (radians) stays a sharp corner.

***

### gaussianMaxStep?

> `optional` **gaussianMaxStep**: `number`

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:17](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L17)

Filter non-corner samples when both steps fit this distance in
world units. Omit to keep every sample.

***

### minSegment

> **minSegment**: `number`

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:12](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L12)

Segments shorter than this (world units) are left straight.

***

### tolerance

> **tolerance**: `number`

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:22](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L22)

How far (world units) the line through the filled-in points may stray
from the curve. Must be positive.
