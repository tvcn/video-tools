# Field Recorder: 32-Bit Is Not Magic · work record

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
| −12 dB quiet line |  |
| 1 clip clipped past 0 dBFS |  |
| 1 wind passage with no windscreen |  |
| 2 cards / swap 1 mid-take |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Record 1 quiet line with peaks near −12 dB | Record 1 quiet line with peaks near −12 dB | Peaks sit near −12 dB and noise is audible but under the line |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Record 1 quiet line with peaks near −12 dB | Peaks sit near −12 dB and noise is audible but under the line |  |
| 2 | Deliberately clip once past 0 dBFS, then lower gain on playback | The clipped part is intelligible after 32-bit with 0 hard distortions |  |
| 3 | Record 1 wind passage with no windscreen | Wind covers the line and float recovers 0 of it, proving it is no insurance |  |
| 4 | Record to 2 cards and swap 1 mid-take | The other card keeps recording while 1 stops, with 0 lost clips |  |
| 5 | Play back once and check 3 items, peaks, intelligibility and monitoring | All 3 are logged, not left to float as a safety net |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 3 · Record 1 wind passage with no wind | if you expect 32-bit float to rescue a line swallowed by wind in step 3, playback shows 0 recovery; add a wind | See walkthrough failure contrast | Redo from the named step |

## Acceptance
- [ ] peaks near −12 dB and noise under the line
- [ ] clipped part intelligible with 0 distortions
- [ ] wind covers the line, float recovers 0
- [ ] 0 clips lost during the card swap
- [ ] 3 items logged, not left to float
