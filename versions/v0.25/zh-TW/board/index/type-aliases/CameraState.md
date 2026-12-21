[@ue-too/board](../../modules.md) / [index](../index.md) / CameraState

# 型別別名: CameraState

> **CameraState** = `object`

定義於: [packages/board/src/camera/update-publisher.ts:133](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L133)

Snapshot of camera state at the time an event occurs.
Passed to all event callbacks alongside the event payload.

## 屬性

### position

> **position**: `Point`

定義於: [packages/board/src/camera/update-publisher.ts:135](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L135)

Camera position in world coordinates

***

### rotation

> **rotation**: `number`

定義於: [packages/board/src/camera/update-publisher.ts:139](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L139)

Current rotation in radians

***

### zoomLevel

> **zoomLevel**: `number`

定義於: [packages/board/src/camera/update-publisher.ts:137](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/camera/update-publisher.ts#L137)

Current zoom level
