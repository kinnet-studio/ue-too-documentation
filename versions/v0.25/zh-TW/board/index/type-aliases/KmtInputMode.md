[@ue-too/board](../../modules.md) / [index](../index.md) / KmtInputMode

# 型別別名: KmtInputMode

> **KmtInputMode** = `"kmt"` \| `"trackpad"`

定義於: [packages/board/src/input-interpretation/input-state-machine/kmt-input-context.ts:596](https://github.com/kinnet-studio/ue-too/blob/fc73ee8932d6d26303d149cd0d074d37cca21d0d/packages/board/src/input-interpretation/input-state-machine/kmt-input-context.ts#L596)

The input device a KMT board is set up for.

## 備註

- `'kmt'`: keyboard + mouse. A plain scroll wheel zooms at the cursor.
- `'trackpad'`: a two-finger swipe pans; pinch (Ctrl+Scroll) zooms.

Boards start in `'kmt'`. Let the user choose rather than guessing: switch with
[ObservableInputTracker.setMode](../classes/ObservableInputTracker.md#setmode) (or `Board.setInputMode`).
