[@ue-too/board](../../modules.md) / [index](../index.md) / CameraState

# 型エイリアス: CameraState

> **CameraState** = `object`

定義: [packages/board/src/camera/update-publisher.ts:133](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L133)

Snapshot of camera state at the time an event occurs.
Passed to all event callbacks alongside the event payload.

## プロパティ

### position

> **position**: `Point`

定義: [packages/board/src/camera/update-publisher.ts:135](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L135)

Camera position in world coordinates

***

### rotation

> **rotation**: `number`

定義: [packages/board/src/camera/update-publisher.ts:139](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L139)

Current rotation in radians

***

### zoomLevel

> **zoomLevel**: `number`

定義: [packages/board/src/camera/update-publisher.ts:137](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L137)

Current zoom level
