[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / SelectionOverlay

# Interface: SelectionOverlay

Defined in: [packages/board/src/whiteboard/render/overlay.ts:40](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/render/overlay.ts#L40)

What the selection overlay shows this frame.

## Properties

### handles

> **handles**: [`Handle`](Handle.md)[]

Defined in: [packages/board/src/whiteboard/render/overlay.ts:43](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/render/overlay.ts#L43)

***

### marquee

> **marquee**: [`Box`](Box.md) \| `null`

Defined in: [packages/board/src/whiteboard/render/overlay.ts:45](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/render/overlay.ts#L45)

The rubber band being dragged, or null

***

### selection

> **selection**: [`Box`](Box.md) \| `null`

Defined in: [packages/board/src/whiteboard/render/overlay.ts:42](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/render/overlay.ts#L42)

Box around the selected shapes, or null

***

### zoom

> **zoom**: `number`

Defined in: [packages/board/src/whiteboard/render/overlay.ts:47](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/render/overlay.ts#L47)

Camera zoom, so the overlay keeps its size on screen
