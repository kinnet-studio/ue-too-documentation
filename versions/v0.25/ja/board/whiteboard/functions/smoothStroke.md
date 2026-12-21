[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / smoothStroke

# 関数: smoothStroke()

> **smoothStroke**(`samples`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

定義: [packages/board/src/whiteboard/geometry/smooth.ts:283](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/whiteboard/geometry/smooth.ts#L283)

Interpolate the samples with [smoothSegment](smoothSegment.md), optionally applying
a three-point Gaussian to dense samples first. Endpoints and sharp turns
stay fixed and use one-sided tangents.

## パラメータ

### samples

[`PointPair`](../type-aliases/PointPair.md)[]

### options

[`SmoothOptions`](../interfaces/SmoothOptions.md)

## 戻り値

[`PointPair`](../type-aliases/PointPair.md)[]
