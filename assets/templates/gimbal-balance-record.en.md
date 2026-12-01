# Gimbal Balance: Five Minutes Before Power · work record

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
| 1 gimbal / 3 axis locks |  |
| full 3-item build: lens, matte box, cables |  |
| 45 degrees for 2 seconds per axis |  |
| listen to the motor for 10 seconds / walk 5 metres |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Cut power, lock all 3 axes and fit the full 3-item build; set tilt front/back first | Cut power, lock all 3 axes and fit the full 3-item build; set tilt front/back first | Tilt holds its position when released; 0 axes swing on their own |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Cut power, lock all 3 axes and fit the full 3-item build; set tilt front/back first | Tilt holds its position when released; 0 axes swing on their own |  |
| 2 | Lock tilt, set roll left/right, then tilt roll by 45 degrees for 2 seconds and release | Roll returns to the same spot in 2 checks with 0 drift |  |
| 3 | Lock roll, set pan, then nudge each of the 3 axes once and log where it stops | All 3 axes return to center in 3 checks |  |
| 4 | Power on, run 1 auto-calibration and listen to the motor for 10 seconds in 2 passes | 0 continuous hum in 10 seconds; only fine corrections are audible |  |
| 5 | Change the lens or battery, re-level all 3 axes once, then walk 5 metres at low speed and replay in 2 passes | 0 tilt and 0 unusual motor noise in the 5-metre playback |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 4 · Power on, run 1 auto-calibration and listen to the motor for 10 seconds | The motor hums continuously after power-on with no stop in 10 seconds | Step 3 left 1 axis unbalanced and the motor is fighting it | Switch off and re-level that axis in 1 pass; do not repeat auto-calibration 2 times |

## Acceptance
- [ ] All 3 axes hold at 45 degrees when released
- [ ] 0 continuous hum in 10 seconds after power-on
- [ ] 0 tilt in the 5-metre playback
- [ ] All 3 axes re-levelled after a lens or battery change
- [ ] Failed step and fix recorded
