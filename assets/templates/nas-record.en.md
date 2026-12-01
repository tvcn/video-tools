# NAS: Shared Storage, Shared Rules · work record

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
| 1 NAS with 2 mirrored disks / 3-person team |  |
| 30-day snapshots / 1 offline drive |  |
| conflict warning when 2 people write 1 file |  |
| offline copy readable after 1 power cut |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Create 3 accounts: 2 editors read/write, 1 client read-only, and keep 1 permission table | Create 3 accounts: 2 editors read/write, 1 client read-only, and keep 1 permission table | 3 roles are visible in 2 checks and the client has 0 write permissions |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Create 3 accounts: 2 editors read/write, 1 client read-only, and keep 1 permission table | 3 roles are visible in 2 checks and the client has 0 write permissions |  |
| 2 | Enable the bin and 30-day snapshots, delete 1 test file and recover it | 1 file returns from the bin and 30 days of snapshots are active |  |
| 3 | Have 2 people write the same file at once and watch for 1 conflict warning | 1 conflict warning or lock appears with 0 silent overwrites in 2 checks |  |
| 4 | Restore 1 version from a snapshot 7 days old | 1 old version opens with content matching the record |  |
| 5 | Unplug the NAS in 1 check and open media on the offline drive | 1 offline copy is readable with 0 dependence on the NAS |  |
| 6 | Check the 2-disk mirror and rehearse 1 failed-disk rebuild | 2 disks mirror correctly and 1 rebuild finishes |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 3 · Have 2 people write the same file at once and watch for 1 conflict warning | no conflict when 2 people write 1 file | write access is too broad across the team | revoke extra write permissions and retest in 1 pass |

## Acceptance
- [ ] 3 roles visible with 0 client write permissions
- [ ] bin restores 1 file and 30-day snapshots are active
- [ ] 1 conflict warning with 0 silent overwrites
- [ ] 1 version from 7 days ago restores correctly
- [ ] 1 offline copy readable with NAS unplugged
