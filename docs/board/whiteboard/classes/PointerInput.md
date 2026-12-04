[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / PointerInput

# Class: PointerInput

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:63](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L63)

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

## Constructors

### Constructor

> **new PointerInput**(`_deps`): `PointerInput`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:73](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L73)

#### Parameters

##### \_deps

[`PointerInputDeps`](../interfaces/PointerInputDeps.md)

#### Returns

`PointerInput`

## Accessors

### pressed

#### Get Signature

> **get** **pressed**(): `boolean`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:76](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L76)

Whether a gesture is under way

##### Returns

`boolean`

## Methods

### cancel()

> **cancel**(): `void`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:228](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L228)

Abandons the gesture and forgets every pointer (window blur, pointercancel)

#### Returns

`void`

***

### down()

> **down**(`s`): `void`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:80](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L80)

#### Parameters

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### Returns

`void`

***

### leave()

> **leave**(`s`): `void`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:160](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L160)

The pointer left the canvas: tools hide their hover feedback (ignored mid-press)

#### Parameters

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### Returns

`void`

***

### lostCapture()

> **lostCapture**(`id`): `void`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:216](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L216)

The browser took the pointer away from the canvas mid-gesture

#### Parameters

##### id

`number`

#### Returns

`void`

***

### move()

> **move**(`s`): `void`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:112](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L112)

#### Parameters

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### Returns

`void`

***

### up()

> **up**(`s`): `void`

Defined in: [packages/board/src/whiteboard/editor/pointer-input.ts:166](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/editor/pointer-input.ts#L166)

#### Parameters

##### s

[`PointerSample`](../interfaces/PointerSample.md)

#### Returns

`void`
