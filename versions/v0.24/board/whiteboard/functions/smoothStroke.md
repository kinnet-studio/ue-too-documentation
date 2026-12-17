[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / smoothStroke

# Function: smoothStroke()

> **smoothStroke**(`samples`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:227](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L227)

Every sample in order, with each segment's [smoothSegment](smoothSegment.md) points
between, so the result passes through every sample.

## Parameters

### samples

[`PointPair`](../type-aliases/PointPair.md)[]

### options

[`SmoothOptions`](../interfaces/SmoothOptions.md)

## Returns

[`PointPair`](../type-aliases/PointPair.md)[]

## Remarks

Segment `j` (`samples[j]` to `samples[j + 1]`) uses `samples[j − 1]` and
`samples[j + 2]` as its neighbours, except at the stroke's ends and at
corners ([isCorner](isCorner.md)), where that side is one-sided (`null`). A
corner therefore stays a sharp point, and each segment depends only on
the samples from `j − 1` to `j + 2`.
