[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / textLines

# 函式: textLines()

> **textLines**(`shape`, `env`): `string`[]

定義於: [packages/board/src/whiteboard/geometry/text.ts:135](https://github.com/kinnet-studio/ue-too/blob/9e912a4f7794264e459907123420a6df1bb49e20/packages/board/src/whiteboard/geometry/text.ts#L135)

The lines a text shape or note is drawn as.

## 參數

### shape

[`NoteShape`](../interfaces/NoteShape.md) | [`TextShape`](../interfaces/TextShape.md)

### env

[`TextEnv`](../interfaces/TextEnv.md)

## 回傳

`string`[]

## 備註

Text breaks only at newlines. A note also wraps each paragraph to its
width less [NOTE\_PADDING](../variables/NOTE_PADDING.md) on each side: at spaces, between Chinese,
Japanese and Korean characters, and inside a word too long for a line.
