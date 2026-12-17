[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / drawEraserCursor

# Function: drawEraserCursor()

> **drawEraserCursor**(`ctx`, `cursor`, `theme`): `void`

Defined in: [packages/board/src/whiteboard/render/overlay.ts:65](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/render/overlay.ts#L65)

Draws the eraser's circle under the pointer, a constant size on screen
whatever the zoom.

## Parameters

### ctx

`CanvasRenderingContext2D`

### cursor

The circle's centre and radius in world units, and the camera zoom

#### center

`Point`

#### radius

`number`

#### zoom

`number`

### theme

[`WhiteboardTheme`](../interfaces/WhiteboardTheme.md)

## Returns

`void`
