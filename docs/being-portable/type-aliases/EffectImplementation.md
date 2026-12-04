[@ue-too/being-portable](../globals.md) / EffectImplementation

# Type Alias: EffectImplementation

> **EffectImplementation** = `object`

Defined in: [being-portable/src/host.ts:18](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/being-portable/src/host.ts#L18)

One host capability, as the host writes it.

## Properties

### args

> `readonly` **args**: `Readonly`\<`Record`\<`string`, [`TypeSpec`](TypeSpec.md)\>\>

Defined in: [being-portable/src/host.ts:20](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/being-portable/src/host.ts#L20)

Argument names and types; must match the document's declaration exactly.

***

### returns?

> `readonly` `optional` **returns**: [`TypeSpec`](TypeSpec.md)

Defined in: [being-portable/src/host.ts:22](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/being-portable/src/host.ts#L22)

Return type; must match the document's declaration exactly.

***

### run()

> `readonly` **run**: (`args`) => [`Value`](Value.md) \| `void`

Defined in: [being-portable/src/host.ts:24](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/being-portable/src/host.ts#L24)

Receives validated, frozen arguments.

#### Parameters

##### args

`Readonly`\<`Record`\<`string`, [`Value`](Value.md)\>\>

#### Returns

[`Value`](Value.md) \| `void`
