[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / shapeBounds

# 関数: shapeBounds()

> **shapeBounds**(`shape`, `env`): [`Box`](../interfaces/Box.md)

定義: [packages/board/src/whiteboard/geometry/bounds.ts:41](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/geometry/bounds.ts#L41)

The box a shape covers in world units, including half its stroke.

## パラメータ

### shape

[`Shape`](../type-aliases/Shape.md)

### env

[`TextEnv`](../interfaces/TextEnv.md)

## 戻り値

[`Box`](../interfaces/Box.md)

## Remarks

Text measures its widest line (at least half a font size wide) and is as
tall as its lines.
