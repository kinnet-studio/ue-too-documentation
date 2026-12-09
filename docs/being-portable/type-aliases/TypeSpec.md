[@ue-too/being-portable](../globals.md) / TypeSpec

# Type Alias: TypeSpec

> **TypeSpec** = [`Scalar`](Scalar.md) \| \{ `type`: [`Scalar`](Scalar.md); \} \| \{ `of`: [`Scalar`](Scalar.md); `type`: `"list"`; \}

Defined in: [being-portable/src/format/types.ts:14](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/being-portable/src/format/types.ts#L14)

A type written in a document: a bare scalar name, `{ "type": scalar }`, or
`{ "type": "list", "of": scalar }`.
