[@ue-too/board](../../modules.md) / [index](../index.md) / CameraState

# 型別別名: CameraState

> **CameraState** = `object`

定義於: [packages/board/src/camera/update-publisher.ts:133](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/camera/update-publisher.ts#L133)

Snapshot of camera state at the time an event occurs.
Passed to all event callbacks alongside the event payload.

## 屬性

### position

> **position**: `Point`

定義於: [packages/board/src/camera/update-publisher.ts:135](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/camera/update-publisher.ts#L135)

Camera position in world coordinates

***

### rotation

> **rotation**: `number`

定義於: [packages/board/src/camera/update-publisher.ts:139](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/camera/update-publisher.ts#L139)

Current rotation in radians

***

### zoomLevel

> **zoomLevel**: `number`

定義於: [packages/board/src/camera/update-publisher.ts:137](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/camera/update-publisher.ts#L137)

Current zoom level
