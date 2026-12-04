[@ue-too/board](../../modules.md) / [index](../index.md) / createWorldAnchorZoomPanPath

# Function: createWorldAnchorZoomPanPath()

> **createWorldAnchorZoomPanPath**(`from`, `to`): `Pick`\<[`ZoomPanPath`](../type-aliases/ZoomPanPath.md), `"at"`\>

Defined in: [packages/board/src/camera/utils/zoom-pan-path.ts:269](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/camera/utils/zoom-pan-path.ts#L269)

Creates a zoom-and-pan path that interpolates the scene in viewport space.

## Parameters

### from

[`CameraView`](../type-aliases/CameraView.md)

Start view

### to

[`CameraView`](../type-aliases/CameraView.md)

Target view. Set its position to the world point to center.

## Returns

`Pick`\<[`ZoomPanPath`](../type-aliases/ZoomPanPath.md), `"at"`\>

A sampler with the same `at(t)` interface as [createZoomPanPath](createZoomPanPath.md).
Progress is clamped to [0, 1], and NaN gives the start view.

## Throws

RangeError if a position is non-finite or a zoom level is non-positive or non-finite.

## Remarks

Zoom and the viewport projection of every world point interpolate with the
same progress. With a fixed viewport size and rotation, a world point moves
along a straight line on screen as the view zooms. A point visible at both
endpoints stays visible throughout. Camera limits can change the result
when the sampled view is applied.

## Example

```typescript
const path = createWorldAnchorZoomPanPath(currentView, {
    position: targetWorldPoint,
    zoomLevel: 3,
});
const view = path.at(easedProgress);
rig.zoomTo(view.zoomLevel);
rig.panToWorld(view.position);
```
