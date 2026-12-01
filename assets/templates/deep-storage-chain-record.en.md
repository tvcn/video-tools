# Storage chain: card, SSD, NAS and LTO · work record

> Copy one sheet per exercise. Record observable facts only; every conclusion must be checkable from ticks and playback.

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Count card files as N and play back 1 sample; confirm RAID 0 is working media only | Count card files as N and play back 1 sample; confirm RAID 0 is working media only | N is recorded, the sample decodes, and RAID is not the only store |

## Condition sheet
| Input or condition | Where to confirm | Not applicable / common error | This run |
|---|---|---|---|
| storage | Single page and material list | Do not make RAID 0 the only storage; one drive failure takes all … |  |
| SSD RAID: Edit Array, Not Archive | Single page and project file | Do not plan to back up tomorrow; if the card is lost, three copie… |  |
| 3-2-1 Backup: Finish It Today | Single page and reviewer | Only the result is kept, not the condition |  |


## Page-specific fields

| Field | This run |
|---|---|
| Card file count N |  |
| file count of each copy |  |
| RAID 0 as working media only |  |
| media types and offsite flag |  |
| capacity and speed per copy |  |
| LTO restore time |  |
| moment the card was formatted |  |

## Variable log
| Round | Only change | Before | After | Observable signal | Keep/revert |
|---|---|---|---|---|---|
| Baseline | Starting state |  |  |  |  |
| Changed |  |  |  |  |  |

## Checks
- [ ] RAID 0 holds working media only and originals are backed up elsewhere
- [ ] A RAID 1 or NAS backup job runs
- [ ] A full-drive test logs the write-speed drop

## Failure record
| Failed version | Symptom | Real cause | Fix | Repeat result |
|---|---|---|---|---|
|  |  |  |  |  |

## Acceptance
- [ ] One variable changed per round, with the change and signal recorded
- [ ] Failed version archived
- [ ] Another person repeated the run from the record
- [ ] Keep/revert decision has a written reason
