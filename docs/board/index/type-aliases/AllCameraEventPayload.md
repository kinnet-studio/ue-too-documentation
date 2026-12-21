[@ue-too/board](../../modules.md) / [index](../index.md) / AllCameraEventPayload

# Type Alias: AllCameraEventPayload

> **AllCameraEventPayload** = [`CameraRotateEvent`](CameraRotateEvent.md) \| [`CameraPanEvent`](CameraPanEvent.md) \| [`CameraZoomEvent`](CameraZoomEvent.md) \| [`CameraBoundariesEvent`](CameraBoundariesEvent.md)

Defined in: [packages/board/src/camera/update-publisher.ts:148](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L148)

Union type of all camera event payloads with type discriminators.
Used for the 'all' event which fires for any camera change.
