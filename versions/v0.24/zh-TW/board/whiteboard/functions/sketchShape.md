[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / sketchShape

# 函式: sketchShape()

> **sketchShape**(`shape`): [`SketchPart`](../interfaces/SketchPart.md)[]

定義於: [packages/board/src/whiteboard/render/sketch.ts:270](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/whiteboard/render/sketch.ts#L270)

The hand-drawn paths for a shape, in world units, fills first.

## 參數

### shape

[`Shape`](../type-aliases/Shape.md)

## 回傳

[`SketchPart`](../interfaces/SketchPart.md)[]

## 備註

A pure function of the record: all of its randomness comes from the
shape's seed, so a shape looks the same every frame and for everyone.
Text has no paths (it is drawn with the handwriting font instead).
