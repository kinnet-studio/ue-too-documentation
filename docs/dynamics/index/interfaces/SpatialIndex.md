[@ue-too/dynamics](../../modules.md) / [index](../index.md) / SpatialIndex

# Interface: SpatialIndex\<T\>

Defined in: [dynamic-tree.ts:15](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/dynamics/src/dynamic-tree.ts#L15)

Interface for spatial indexing data structures.

## Type Parameters

### T

`T` *extends* [`SpatialIndexObject`](SpatialIndexObject.md)

## Methods

### clear()

> **clear**(): `void`

Defined in: [dynamic-tree.ts:16](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/dynamics/src/dynamic-tree.ts#L16)

#### Returns

`void`

***

### draw()?

> `optional` **draw**(`context`): `void`

Defined in: [dynamic-tree.ts:19](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/dynamics/src/dynamic-tree.ts#L19)

#### Parameters

##### context

`CanvasRenderingContext2D`

#### Returns

`void`

***

### insert()

> **insert**(`object`): `void`

Defined in: [dynamic-tree.ts:17](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/dynamics/src/dynamic-tree.ts#L17)

#### Parameters

##### object

`T`

#### Returns

`void`

***

### retrieve()

> **retrieve**(`object`): `T`[]

Defined in: [dynamic-tree.ts:18](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/dynamics/src/dynamic-tree.ts#L18)

#### Parameters

##### object

`T`

#### Returns

`T`[]
