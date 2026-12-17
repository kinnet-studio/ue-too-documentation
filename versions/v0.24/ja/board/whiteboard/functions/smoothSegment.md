[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / smoothSegment

# 関数: smoothSegment()

> **smoothSegment**(`prev`, `from`, `to`, `next`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

定義: [packages/board/src/whiteboard/geometry/smooth.ts:153](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L153)

The points strictly between `from` and `to` on the centripetal
Catmull–Rom curve through `prev`, `from`, `to`, `next`: evenly spaced along
the curve's parameter, enough that the line through them stays within
`tolerance` of the curve. The count comes from a conservative bound, so it
may be a few more than strictly needed, and it is capped at 63 points: past
that the tolerance may not hold. `[]` when the segment is straight or
shorter than `minSegment`.

## パラメータ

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

## 戻り値

[`PointPair`](../type-aliases/PointPair.md)[]

## Remarks

A `null` neighbour is a one-sided end (a stroke's end, or a corner): it is
extended along the parabola through the three known points
(`3·from − 3·to + next`, `3·to − 3·from + prev`), so the curve keeps
bending as the samples on its side do and ignores anything across the
end. With both neighbours `null` the segment stays straight and gains no
points.
