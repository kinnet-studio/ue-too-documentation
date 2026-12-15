[@ue-too/board](../../modules.md) / [index](../index.md) / OneFingerPanTouchInputEventOutputMapping

# Type Alias: OneFingerPanTouchInputEventOutputMapping

> **OneFingerPanTouchInputEventOutputMapping** = `object`

Defined in: [packages/board/src/input-interpretation/input-state-machine/one-finger-pan-touch-input-state-machine.ts:48](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/input-interpretation/input-state-machine/one-finger-pan-touch-input-state-machine.ts#L48)

Outputs of the one-finger-pan touch input state machine.

## Remarks

`touchmove` always outputs an array: one `pan` while **PANNING**, and a
`pan` followed by a `zoom` while **PINCHING**.
[InputOrchestrator.processInputEventOutput](../classes/InputOrchestrator.md#processinputeventoutput) applies them in order.

## Properties

### touchmove

> **touchmove**: [`TouchOutputEvent`](TouchOutputEvent.md)[]

Defined in: [packages/board/src/input-interpretation/input-state-machine/one-finger-pan-touch-input-state-machine.ts:49](https://github.com/kinnet-studio/ue-too/blob/33d4b3c2ab95e10639ae8064fdbee5a6c45684c7/packages/board/src/input-interpretation/input-state-machine/one-finger-pan-touch-input-state-machine.ts#L49)
