[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / SelectionOverlay

# インターフェイス: SelectionOverlay

定義: [packages/board/src/whiteboard/render/overlay.ts:40](https://github.com/kinnet-studio/ue-too/blob/4a4921998b7e55e3297fdfd999fde6095367f473/packages/board/src/whiteboard/render/overlay.ts#L40)

What the selection overlay shows this frame.

## プロパティ

### handles

> **handles**: [`Handle`](Handle.md)[]

定義: [packages/board/src/whiteboard/render/overlay.ts:43](https://github.com/kinnet-studio/ue-too/blob/4a4921998b7e55e3297fdfd999fde6095367f473/packages/board/src/whiteboard/render/overlay.ts#L43)

***

### marquee

> **marquee**: [`Box`](Box.md) \| `null`

定義: [packages/board/src/whiteboard/render/overlay.ts:45](https://github.com/kinnet-studio/ue-too/blob/4a4921998b7e55e3297fdfd999fde6095367f473/packages/board/src/whiteboard/render/overlay.ts#L45)

The rubber band being dragged, or null

***

### selection

> **selection**: [`Box`](Box.md) \| `null`

定義: [packages/board/src/whiteboard/render/overlay.ts:42](https://github.com/kinnet-studio/ue-too/blob/4a4921998b7e55e3297fdfd999fde6095367f473/packages/board/src/whiteboard/render/overlay.ts#L42)

Box around the selected shapes, or null

***

### zoom

> **zoom**: `number`

定義: [packages/board/src/whiteboard/render/overlay.ts:47](https://github.com/kinnet-studio/ue-too/blob/4a4921998b7e55e3297fdfd999fde6095367f473/packages/board/src/whiteboard/render/overlay.ts#L47)

Camera zoom, so the overlay keeps its size on screen
