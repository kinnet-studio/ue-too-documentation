[@ue-too/board](../../modules.md) / [index](../index.md) / AllCameraEventPayload

# 型別別名: AllCameraEventPayload

> **AllCameraEventPayload** = [`CameraRotateEvent`](CameraRotateEvent.md) \| [`CameraPanEvent`](CameraPanEvent.md) \| [`CameraZoomEvent`](CameraZoomEvent.md) \| [`CameraBoundariesEvent`](CameraBoundariesEvent.md)

定義於: [packages/board/src/camera/update-publisher.ts:148](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L148)

Union type of all camera event payloads with type discriminators.
Used for the 'all' event which fires for any camera change.
