# Field Monitor: Brightness, Scopes, LUT · work record

> Copy one sheet per exercise. Record only observable facts.

## Condition sheet
| Input or condition | Where to confirm | This run |
|---|---|---|
| Core use | Summary and field note |  |
| Field conditions | Field practice |  |
| Source boundary | Source block and original links |  |

## Page-specific fields

| Field | This run |
|---|---|
| outdoor 800 nits / 1 hood |  |
| 5% vs 10% black distinct |  |
| 1 grey card / 1 LUT |  |
| waveform takes priority |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Outdoors set brightness to 800 nits and fit 1 hood | Outdoors set brightness to 800 nits and fit 1 hood | The screen is readable and 5% vs 10% black stays distinct |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Outdoors set brightness to 800 nits and fit 1 hood | The screen is readable and 5% vs 10% black stays distinct |  |
| 2 | Load 1 LUT and shoot 1 grey card | The card has a waveform reading at 5%, not an eyeball guess |  |
| 3 | Compare monitor skin tone with the waveform across 2 sources | The 2 agree in 2 checks, with no exposure set from the screen alone |  |
| 4 | View the same clip twice on 2 machines | Brightness and skin tone differ by under 1 stop |  |
| 5 | If waveform and screen keep conflicting, recalibrate brightness in 2 tests | The conflict clears after 1 test with 0 edits |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 3 · Compare monitor skin tone with the | if the monitor looks right in step 3 but the waveform shows skin 1 stop over, trust the waveform; recalibrate  | See walkthrough failure contrast | Redo from the named step |

## Acceptance
- [ ] screen readable and 5% vs 10% black distinct
- [ ] grey card has a waveform reading at 5%
- [ ] 2 sources agree in 2 checks
- [ ] computer view differs by under 1 stop
- [ ] conflict fixed by calibration with 0 edits
