[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / SketchPart

# 介面: SketchPart

定義於: [packages/board/src/whiteboard/render/sketch.ts:25](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/render/sketch.ts#L25)

One path of a sketched shape and how to paint it.

## 備註

`outline` and `hachure` are stroked in the shape's colour, `solid` is
filled in its colour at low opacity, `paper` is a note's sheet.

## 屬性

### kind

> **kind**: `"stroke"` \| `"fill"`

定義於: [packages/board/src/whiteboard/render/sketch.ts:26](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/render/sketch.ts#L26)

***

### ops

> **ops**: [`PathOp`](../type-aliases/PathOp.md)[]

定義於: [packages/board/src/whiteboard/render/sketch.ts:28](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/render/sketch.ts#L28)

***

### role

> **role**: `"hachure"` \| `"solid"` \| `"outline"` \| `"paper"`

定義於: [packages/board/src/whiteboard/render/sketch.ts:27](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/render/sketch.ts#L27)
