[@ue-too/math](../../modules.md) / [index](../index.md) / segmentCircleIntersections

# Function: segmentCircleIntersections()

> **segmentCircleIntersections**(`start`, `end`, `center`, `radius`): `object`[]

Defined in: [index.ts:700](https://github.com/kinnet-studio/ue-too/blob/4a4921998b7e55e3297fdfd999fde6095367f473/packages/math/src/index.ts#L700)

Finds where a line segment crosses a circle.

## Parameters

### start

[`Point`](../type-aliases/Point-1.md)

Start point of the segment

### end

[`Point`](../type-aliases/Point-1.md)

End point of the segment

### center

[`Point`](../type-aliases/Point-1.md)

Center of the circle

### radius

`number`

Radius of the circle

## Returns

`object`[]

Crossings sorted by ascending `offset`, where `offset` is the
position along the segment in [0, 1] (0 at `start`, 1 at `end`)

## Remarks

A segment passing through the circle yields two entries, one that starts or
ends inside yields one. A tangent segment yields a single entry only when the
discriminant is exactly zero; a near-tangent segment may yield none or two
nearly equal entries.
A zero-length segment or a `radius` that is not positive yields an empty array.

## Example

```typescript
const hits = segmentCircleIntersections(
    { x: -10, y: 0 },
    { x: 10, y: 0 },
    { x: 0, y: 0 },
    5
);
// [{ intersection: { x: -5, y: 0 }, offset: 0.25 },
//  { intersection: { x: 5, y: 0 }, offset: 0.75 }]
```
