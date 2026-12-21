[@ue-too/board](../../modules.md) / [whiteboard](../index.md) / smoothStroke

# 関数: smoothStroke()

> **smoothStroke**(`samples`, `options`): [`PointPair`](../type-aliases/PointPair.md)[]

定義: [packages/board/src/whiteboard/geometry/smooth.ts:283](https://github.com/kinnet-studio/ue-too/blob/63809e37b87f7457925df85978537944e6521856/packages/board/src/whiteboard/geometry/smooth.ts#L283)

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
