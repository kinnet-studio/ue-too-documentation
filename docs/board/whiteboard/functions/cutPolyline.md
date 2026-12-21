[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / cutPolyline

# Function: cutPolyline()

> **cutPolyline**(`points`, `capsule`, `minLength`): [`PointPair`](../type-aliases/PointPair.md)[][] \| `null`

Defined in: [packages/board/src/whiteboard/geometry/erase.ts:141](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/erase.ts#L141)

Cuts a pen polyline where it crosses the capsule's edge and keeps the parts
outside.

## Parameters

### points

[`PointPair`](../type-aliases/PointPair.md)[]

### capsule

[`Capsule`](../interfaces/Capsule.md)

### minLength

`number`

## Returns

[`PointPair`](../type-aliases/PointPair.md)[][] \| `null`

`null` when no part of the polyline is inside (it is untouched);
otherwise the outside runs, which is `[]` when all of it is inside

## Remarks

Each kept run starts and ends at an exact cut point (or at the stroke's own
end) and keeps every original point in between, gaining no others. Runs
shorter than `minLength` are dropped. A one-point polyline (a dot) is removed
when its point is inside.
