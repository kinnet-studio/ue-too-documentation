[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / EllipseShape

# インターフェイス: EllipseShape

定義: [packages/board/src/whiteboard/document/types.ts:92](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L92)

An ellipse; `x`, `y` is the top-left corner of its box.

## 拡張

- [`ShapeBase`](ShapeBase.md)\<`"ellipse"`\>

## プロパティ

### h

> **h**: `number`

定義: [packages/board/src/whiteboard/document/types.ts:94](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L94)

***

### id

> **id**: `string`

定義: [packages/board/src/whiteboard/document/types.ts:63](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L63)

Random, 16 base-62 characters

#### 継承元

[`ShapeBase`](ShapeBase.md).[`id`](ShapeBase.md#id)

***

### index

> **index**: `string`

定義: [packages/board/src/whiteboard/document/types.ts:71](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L71)

Fractional index: stacking order, sorted as a plain string

#### 継承元

[`ShapeBase`](ShapeBase.md).[`index`](ShapeBase.md#index)

***

### rotation

> **rotation**: `number`

定義: [packages/board/src/whiteboard/document/types.ts:69](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L69)

Radians; always 0 for now

#### 継承元

[`ShapeBase`](ShapeBase.md).[`rotation`](ShapeBase.md#rotation)

***

### seed

> **seed**: `number`

定義: [packages/board/src/whiteboard/document/types.ts:73](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L73)

Fixes the sketchy wobble, so every viewer sees the same shape

#### 継承元

[`ShapeBase`](ShapeBase.md).[`seed`](ShapeBase.md#seed)

***

### style

> **style**: [`ShapeStyle`](ShapeStyle.md)

定義: [packages/board/src/whiteboard/document/types.ts:74](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L74)

#### 継承元

[`ShapeBase`](ShapeBase.md).[`style`](ShapeBase.md#style)

***

### type

> **type**: `"ellipse"`

定義: [packages/board/src/whiteboard/document/types.ts:64](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L64)

#### 継承元

[`ShapeBase`](ShapeBase.md).[`type`](ShapeBase.md#type)

***

### w

> **w**: `number`

定義: [packages/board/src/whiteboard/document/types.ts:93](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L93)

***

### x

> **x**: `number`

定義: [packages/board/src/whiteboard/document/types.ts:66](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L66)

World position of the shape's origin (see each shape type)

#### 継承元

[`ShapeBase`](ShapeBase.md).[`x`](ShapeBase.md#x)

***

### y

> **y**: `number`

定義: [packages/board/src/whiteboard/document/types.ts:67](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/types.ts#L67)

#### 継承元

[`ShapeBase`](ShapeBase.md).[`y`](ShapeBase.md#y)
