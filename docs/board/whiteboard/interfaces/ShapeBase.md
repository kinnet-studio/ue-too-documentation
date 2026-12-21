[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / ShapeBase

# Interface: ShapeBase\<T\>

Defined in: [packages/board/src/whiteboard/document/types.ts:61](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L61)

Fields every shape record has. Records are plain JSON and immutable: an
update replaces the whole record.

## Extended by

- [`RectShape`](RectShape.md)
- [`EllipseShape`](EllipseShape.md)
- [`NoteShape`](NoteShape.md)
- [`ArrowShape`](ArrowShape.md)
- [`LineShape`](LineShape.md)
- [`PenShape`](PenShape.md)
- [`TextShape`](TextShape.md)

## Type Parameters

### T

`T` *extends* [`ShapeType`](../type-aliases/ShapeType.md)

## Properties

### id

> **id**: `string`

Defined in: [packages/board/src/whiteboard/document/types.ts:63](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L63)

Random, 16 base-62 characters

***

### index

> **index**: `string`

Defined in: [packages/board/src/whiteboard/document/types.ts:71](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L71)

Fractional index: stacking order, sorted as a plain string

***

### rotation

> **rotation**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:69](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L69)

Radians; always 0 for now

***

### seed

> **seed**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:73](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L73)

Fixes the sketchy wobble, so every viewer sees the same shape

***

### style

> **style**: [`ShapeStyle`](ShapeStyle.md)

Defined in: [packages/board/src/whiteboard/document/types.ts:74](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L74)

***

### type

> **type**: `T`

Defined in: [packages/board/src/whiteboard/document/types.ts:64](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L64)

***

### x

> **x**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:66](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L66)

World position of the shape's origin (see each shape type)

***

### y

> **y**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:67](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L67)
