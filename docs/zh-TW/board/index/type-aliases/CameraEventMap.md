[@ue-too/board](../../modules.md) / [index](../index.md) / CameraEventMap

# 型別別名: CameraEventMap

> **CameraEventMap** = `object`

定義於: [packages/board/src/camera/update-publisher.ts:70](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L70)

Mapping of camera event names to their payload types.
Used for type-safe event subscription.

## 屬性

### all

> **all**: [`AllCameraEventPayload`](AllCameraEventPayload.md)

定義於: [packages/board/src/camera/update-publisher.ts:80](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L80)

Any camera change event (union of pan, zoom, rotate, boundaries)

***

### boundaries

> **boundaries**: [`CameraBoundariesEventPayload`](CameraBoundariesEventPayload.md)

定義於: [packages/board/src/camera/update-publisher.ts:78](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L78)

Position boundaries change event

***

### pan

> **pan**: [`CameraPanEventPayload`](CameraPanEventPayload.md)

定義於: [packages/board/src/camera/update-publisher.ts:72](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L72)

Position change event

***

### rotate

> **rotate**: [`CameraRotateEventPayload`](CameraRotateEventPayload.md)

定義於: [packages/board/src/camera/update-publisher.ts:76](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L76)

Rotation change event

***

### zoom

> **zoom**: [`CameraZoomEventPayload`](CameraZoomEventPayload.md)

定義於: [packages/board/src/camera/update-publisher.ts:74](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/camera/update-publisher.ts#L74)

Zoom level change event
