[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / parseSnapshot

# Function: parseSnapshot()

> **parseSnapshot**(`json`): [`Shape`](../type-aliases/Shape.md)[]

Defined in: [packages/board/src/whiteboard/document/snapshot.ts:110](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/document/snapshot.ts#L110)

Reads the records out of a snapshot.

## Parameters

### json

`unknown`

## Returns

[`Shape`](../type-aliases/Shape.md)[]

## Remarks

Records that aren't valid shapes, and repeats of an id already read, are
dropped so one bad record doesn't cost the rest. A later format version
adds its migration here.

## Throws

[SnapshotError](../classes/SnapshotError.md) when the value isn't a snapshot, has another
schema, or comes from a newer version
