[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / PointerInput

# クラス: PointerInput

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:63](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L63)

Turns raw pointer events into tool events, and decides which presses are
the whiteboard's.

## Remarks

A primary-button press (or a touch or pen contact) starts a gesture,
unless the board is busy with one of its own gestures or the app's
screen-space controls own that spot. A second pointer during a gesture
cancels it, and everything is ignored until every pointer is up: two
fingers belong to the board's pinch and pan. A press becomes a drag past
5 screen pixels; two clicks close in time and space also report
a `doubleClick`. A mouse or pen hovering reports moves with
`pressed: false` (touch never hovers). When a hovering pointer leaves the
canvas, `leave` dispatches `pointerLeave` so tools hide their hover
feedback.

## コンストラクター

### コンストラクター

> **new PointerInput**(`_deps`): `PointerInput`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:73](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L73)

#### パラメータ

##### \_deps

[`PointerInputDeps`](../interfaces/PointerInputDeps.md)

#### 戻り値

`PointerInput`

## アクセッサー

### pressed

#### 署名を取得する

> **get** **pressed**(): `boolean`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:76](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L76)

Whether a gesture is under way

##### 戻り値

`boolean`

## メソッド

### cancel()

> **cancel**(): `void`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:228](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L228)

Abandons the gesture and forgets every pointer (window blur, pointercancel)

#### 戻り値

`void`

***

### down()

> **down**(`s`): `void`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:80](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L80)

#### パラメータ

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### 戻り値

`void`

***

### leave()

> **leave**(`s`): `void`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:160](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L160)

The pointer left the canvas: tools hide their hover feedback (ignored mid-press)

#### パラメータ

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### 戻り値

`void`

***

### lostCapture()

> **lostCapture**(`id`): `void`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:216](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L216)

The browser took the pointer away from the canvas mid-gesture

#### パラメータ

##### id

`number`

#### 戻り値

`void`

***

### move()

> **move**(`s`): `void`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:112](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L112)

#### パラメータ

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### 戻り値

`void`

***

### up()

> **up**(`s`): `void`

定義: [packages/board/src/whiteboard/editor/pointer-input.ts:166](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/editor/pointer-input.ts#L166)

#### パラメータ

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### 戻り値

`void`
