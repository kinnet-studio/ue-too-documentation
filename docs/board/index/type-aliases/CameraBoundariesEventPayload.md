[@ue-too/board](../../modules.md) / [index](../index.md) / CameraBoundariesEventPayload

# Type Alias: CameraBoundariesEventPayload

> **CameraBoundariesEventPayload** = `object`

Defined in: [packages/board/src/camera/update-publisher.ts:59](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L59)

Payload for camera boundaries (pan area) change events.

## Remarks

The boundaries limit where the camera can move; changing them moves
nothing, but changes what a scroll bar shows (its thumb's length and
position are relative to the boundaries).

## Properties

### boundaries

> **boundaries**: [`Boundaries`](Boundaries.md) \| `undefined`

Defined in: [packages/board/src/camera/update-publisher.ts:61](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L61)

The camera's new position boundaries
