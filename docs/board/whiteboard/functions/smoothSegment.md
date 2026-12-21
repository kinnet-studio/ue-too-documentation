[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / smoothSegment

# Function: smoothSegment()

> **smoothSegment**(`prev`, `from`, `to`, `next`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:158](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L158)

The points strictly between `from` and `to` on the centripetal
Catmull–Rom curve through `prev`, `from`, `to`, `next`: evenly spaced along
the curve's parameter, enough that the line through them stays within
`tolerance` of the curve. The count comes from a conservative bound, so it
may be a few more than strictly needed, and it is capped at 63 points: past
that the tolerance may not hold. `[]` when the segment is straight or
shorter than `minSegment`.

## Parameters

### prev

[`PointPair`](../type-aliases/PointPair.md) | `null`

### from

[`PointPair`](../type-aliases/PointPair.md)

### to

[`PointPair`](../type-aliases/PointPair.md)

### next

[`PointPair`](../type-aliases/PointPair.md) | `null`

### options

[`SmoothOptions`](../interfaces/SmoothOptions.md)

## Returns

[`PointPair`](../type-aliases/PointPair.md)[]

## Remarks

A `null` neighbour is a one-sided end (a stroke's end, or a corner): it is
extended along the parabola through the three known points
(`3·from − 3·to + next`, `3·to − 3·from + prev`), so the curve keeps
bending as the samples on its side do and ignores anything across the
end. With both neighbours `null` the segment stays straight and gains no
points.
