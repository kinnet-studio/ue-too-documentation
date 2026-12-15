[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / sketchShape

# 関数: sketchShape()

> **sketchShape**(`shape`): [`SketchPart`](../interfaces/SketchPart.md)[]

定義: [packages/board/src/whiteboard/render/sketch.ts:270](https://github.com/kinnet-studio/ue-too/blob/fab4cda2ee196c29485813b17d7855b694203db1/packages/board/src/whiteboard/render/sketch.ts#L270)

The hand-drawn paths for a shape, in world units, fills first.

## パラメータ

### shape

[`Shape`](../type-aliases/Shape.md)

## 戻り値

[`SketchPart`](../interfaces/SketchPart.md)[]

## Remarks

A pure function of the record: all of its randomness comes from the
shape's seed, so a shape looks the same every frame and for everyone.
Text has no paths (it is drawn with the handwriting font instead).
