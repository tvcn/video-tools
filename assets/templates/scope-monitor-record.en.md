# Scope Field Record Template

Use: record the signal chain, reference images, subject waveform, vector observations, fixes and recorded-file rechecks. Duplicate and complete one row per shot or significant setting change. Example readings explain the method; they are not measurements from any model.

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Send a known gray-step reference and record model, format, range and LUT state | Send a known gray-step reference and record model, format, range and LUT state | Black is about 0 IRE and white about 100 IRE, so chain range agrees |

## Task

| Item | Entry |
|---|---|
| Project / scene |  |
| Shot number / timecode |  |
| Problem to solve | Highlight flat top / crushed shadows / color cast / chain fault / monitor-recording mismatch |
| Camera model / firmware |  |
| Scope model / firmware |  |
| Recorder / monitor model |  |
| Connector / cable / converter |  |
| Resolution / frame rate / scan type |  |
| Color space / transfer function | Rec.709 SDR / Log / HLG / PQ / other |
| Signal range | Video / Full / unconfirmed |
| LUT name and location | Camera / recorder / scope / display / none |
| Reference and version | Bars / gray steps / gray card / color chart / other |
| Recorder / date / time zone |  |

## Reference chain check

| Check | Expected value or project standard | Actual entry | Pass / fail / not tested |
|---|---|---|---|
| Input lock | Matches camera output |  |  |
| Black level | Confirmed for current range and bit depth |  |  |
| White level | Confirmed for current range and bit depth |  |  |
| Bar and gray-step levels | Match the test-pattern definition |  |  |
| Gray-card midtone | Record position only; do not demand both endpoints |  |  |
| Vector neutral reference | Compare direction with the project reference |  |  |
| LUT state | Matches the actual scoped path |  |  |
| Recording playback | Matches the monitored route |  |  |

## Shot record

| Shot / timecode | Input format | Range / LUT | Black / gray / white | Face or subject highlights | Vector observation | Single change | Result | Recorded-file recheck |
|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |

## Failure and fix record

| Symptom | Diagnosed cause | Evidence | Fix | Recheck result | Still open |
|---|---|---|---|---|---|
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |

## Acceptance

- [ ] Model, firmware, input format, range, color space and LUT are complete.
- [ ] Known-reference black and white match the current mode.
- [ ] Waveform and vectorscope observations are recorded or captured.
- [ ] Only one variable changed between comparisons.
- [ ] The recording was rechecked on the target player or in post.
- [ ] The gray card, skin line or histogram did not replace full acceptance.
- [ ] Untested items are marked and examples are not treated as measurements.

## Final decision

- Accepted exposure / white balance / tint:
- Creative cast retained:
- Pickups or rerecording required:
- Project level or gamut tolerance:
- Conditions still unconfirmed:
- Recorded by / reviewed by / date:
