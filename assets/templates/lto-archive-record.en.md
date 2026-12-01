# LTO Archive: Cold, Cheap, Slow · work record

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
| 1 LTO tape / 1 drive |  |
| 1 TB restore time |  |
| catalogue locates 1 file to volume and partition |  |
| cost per TB / 2 off-site copies |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Copy 1 TB from LTO to disk with a timer and log 1 elapsed figure | Copy 1 TB from LTO to disk with a timer and log 1 elapsed figure | The 1 TB restore has a measured time, not an estimate |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Copy 1 TB from LTO to disk with a timer and log 1 elapsed figure | The 1 TB restore has a measured time, not an estimate |  |
| 2 | Compare that time with the 2-day project cycle | 1 line says cold storage only or working disk |  |
| 3 | Check generation compatibility: the drive reads tapes from 1 generation back, and log 1 migration path | 1 path has an owner and a date |  |
| 4 | Check the catalogue and checksums and locate 1 file down to volume and partition | 1 file is located without relying on memory |  |
| 5 | Calculate cost per TB and confirm 2 off-site copies | 1 per-TB figure exists and 2 copies have storage records |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 4 · Check the catalogue and checksums | The restore cannot locate the file's volume | The write had no catalogue or checksums | Rebuild the index with catalogue software and redo the archive in 1 pass; do not find tapes by memory |

## Acceptance
- [ ] The 1 TB restore has a measured time
- [ ] 1 line compares restore time with the project cycle
- [ ] The catalogue locates 1 file to volume and partition
- [ ] 1 per-TB figure and 2 off-site copies are recorded
- [ ] Failed step and fix recorded
