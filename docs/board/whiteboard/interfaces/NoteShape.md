[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / NoteShape

# Interface: NoteShape

Defined in: [packages/board/src/whiteboard/document/types.ts:102](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L102)

A sticky note; `x`, `y` is its top-left corner. Its text wraps to its width.

## Extends

- [`ShapeBase`](ShapeBase.md)\<`"note"`\>

## Properties

### h

> **h**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:104](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L104)

***

### id

> **id**: `string`

Defined in: [packages/board/src/whiteboard/document/types.ts:63](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L63)

Random, 16 base-62 characters

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`id`](ShapeBase.md#id)

***

### index

> **index**: `string`

Defined in: [packages/board/src/whiteboard/document/types.ts:71](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L71)

Fractional index: stacking order, sorted as a plain string

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`index`](ShapeBase.md#index)

***

### rotation

> **rotation**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:69](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L69)

Radians; always 0 for now

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`rotation`](ShapeBase.md#rotation)

***

### seed

> **seed**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:73](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L73)

Fixes the sketchy wobble, so every viewer sees the same shape

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`seed`](ShapeBase.md#seed)

***

### style

> **style**: [`ShapeStyle`](ShapeStyle.md)

Defined in: [packages/board/src/whiteboard/document/types.ts:74](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L74)

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`style`](ShapeBase.md#style)

***

### text

> **text**: `string`

Defined in: [packages/board/src/whiteboard/document/types.ts:105](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L105)

***

### type

> **type**: `"note"`

Defined in: [packages/board/src/whiteboard/document/types.ts:64](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L64)

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`type`](ShapeBase.md#type)

***

### w

> **w**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:103](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L103)

***

### x

> **x**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:66](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L66)

World position of the shape's origin (see each shape type)

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`x`](ShapeBase.md#x)

***

### y

> **y**: `number`

Defined in: [packages/board/src/whiteboard/document/types.ts:67](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L67)

#### Inherited from

[`ShapeBase`](ShapeBase.md).[`y`](ShapeBase.md#y)
