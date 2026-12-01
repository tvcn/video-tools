# CFexpress: Speed and Heat · work record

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
| 1 body write limit / 1 target bitrate |  |
| 2 cards with different advertised speeds |  |
| 10-minute record at top bitrate |  |
| 1 SSD / 1 write curve |  |
| 8 hours a day / 2 copies |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Look up 1 body write limit and 1 target bitrate; confirm 1 card type | Look up 1 body write limit and 1 target bitrate; confirm 1 card type | The write limit has 1 clear number and the type matches |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Look up 1 body write limit and 1 target bitrate; confirm 1 card type | The write limit has 1 clear number and the type matches |  |
| 2 | Record 10 minutes at top bitrate; log 2 items, stops and card temperature | 0 stops in 10 minutes and 1 temperature reading |  |
| 3 | Copy to 1 SSD and read 1 sustained-write curve | The curve shows 0 clear drops as the card warms |  |
| 4 | Swap in 1 other card and record 10 minutes at the same bitrate | 1 verdict says the drop follows the card or the body |  |
| 5 | Size cards from 8 hours of footage a day and 2 copies | 1 card count emerges, not an advertised recording time |  |
| 6 | Log 1 usable boundary (bitrate x duration) and ask 1 person to retest 10 minutes | They reproduce the boundary with 0 questions |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 2 · Record 10 minutes at top bitrate; lo | if recording stops during the 10 minutes in step 2, switch to 1 card with enough sustained write and record 10 | See walkthrough failure contrast | Redo from the named step |

## Acceptance
- [ ] write limit has a clear number and matching type
- [ ] 0 stops in 10 minutes
- [ ] 0 clear drops during copy
- [ ] 1 verdict on whether drop follows card or body
- [ ] card count sized for 2 copies, not ad time
