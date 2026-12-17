[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / extendSmoothStroke

# Function: extendSmoothStroke()

> **extendSmoothStroke**(`samples`, `settled`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

Defined in: [packages/board/src/whiteboard/geometry/smooth.ts:268](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/geometry/smooth.ts#L268)

The smoothed stroke after the newest of `samples` arrived (the same as
`smoothStroke(samples, options)`), settling one more segment into
`settled`, so each new sample smooths two segments however long the
stroke is.

Sample `n` decides the last unknowns of segment `n − 2`: its far
neighbour, and whether sample `n − 1` is a corner. That segment and
sample `n − 1` join `settled`; segment `n − 1` is drawn one-sided, with
what is known so far.

## Parameters

### samples

[`PointPair`](../type-aliases/PointPair.md)[]

The pointer samples so far, at least two

### settled

[`PointPair`](../type-aliases/PointPair.md)[]

The caller's settled points: create it as `[samples[0]]`
when the stroke starts. It is appended to, never rewritten

### options

[`SmoothOptions`](../interfaces/SmoothOptions.md)

How to smooth

## Returns

[`PointPair`](../type-aliases/PointPair.md)[]

The smoothed stroke, starting with the contents of `settled`
