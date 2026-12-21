[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / ShapeStyle

# Interface: ShapeStyle

Defined in: [packages/board/src/whiteboard/document/types.ts:43](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L43)

The style every shape carries.

## Properties

### color

> **color**: [`ColorName`](../type-aliases/ColorName.md)

Defined in: [packages/board/src/whiteboard/document/types.ts:44](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L44)

***

### fill

> **fill**: [`ShapeFill`](../type-aliases/ShapeFill.md)

Defined in: [packages/board/src/whiteboard/document/types.ts:46](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L46)

***

### size

> **size**: [`ShapeSize`](../type-aliases/ShapeSize.md)

Defined in: [packages/board/src/whiteboard/document/types.ts:45](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L45)

***

### width?

> `optional` **width**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:52](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L52)

Stroke width in world units, in place of the one `size` gives (see
[strokeWidth](../functions/strokeWidth.md)). Leave it out to draw at the size's width. A
positive, finite number.
