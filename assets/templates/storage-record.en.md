# Media Backup and Restore Record Template

Use: copy this record for each shoot day. Record three retained copies, capacity, verification, restore tests and card-format release. Write unconfirmed for unknown items; never use copy progress as verification. Keep the original record and add a row after a fix.

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Camera A for one day: 200 × 480 × 60 ÷ 8 ÷ 1000 | Camera A for one day: 200 × 480 × 60 ÷ 8 ÷ 1000 | 720 GB |

## Project and shoot day

| Item | Entry |
|---|---|
| Project name / short code |  |
| Shoot date / time zone |  |
| Location |  |
| Camera lead |  |
| Data manager |  |
| Post recipient |  |
| Camera / firmware / recording mode |  |
| Camera report version and location |  |
| Record ID |  |

## Naming and folder convention

- Filename pattern: date_project_scene_camera_card_take.
- Originals folder:
- Audio folder:
- Proxy folder:
- Project folder:
- Export folder:
- Generated-asset record folder:
- Version and delivery-status record location:

| Check | Result | Evidence or note |
|---|---|---|
| Date is the shoot date, not the copy date | Pass / fail / unconfirmed |  |
| Scene, camera and card match the camera report | Pass / fail / unconfirmed |  |
| No final, new folder or camera-default names remain | Pass / fail / unconfirmed |  |
| Renames are reflected in project, proxy and report references | Pass / fail / unconfirmed |  |

## Capacity calculation

Use decimal GB: file GB ≈ bitrate Mbps × duration seconds ÷ 8 ÷ 1000. Total = sum of camera totals × retained copies × (1 + planning headroom). Add audio, proxies, graphics and project caches separately.

| Camera / card | Bitrate Mbps | Duration minutes | Original GB | File count | Total bytes | Recording-mode evidence |
|---|---:|---:|---:|---:|---:|---|
|  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |

| Summary | Entry |
|---|---|
| Sum of original GB for all cameras |  |
| Retained copy count |  |
| Planning headroom ratio |  |
| Total GB for all copies |  |
| Required GB at each destination |  |
| Additional GB for audio / proxies / graphics / project |  |
| Usable capacity minus requirement |  |
| Calculation reviewer / date |  |

## Three copy locations

| Copy | Device or service | Unique ID | Medium / failure domain | Full path | Off-site or offline state | Capacity / free space | Owner |
|---|---|---|---|---|---|---|---|
| Work copy |  |  |  |  |  |  |  |
| Offline copy |  |  |  |  |  |  |  |
| Off-site copy |  |  |  |  |  |  |  |

- [ ] One building, account, deletion operation or power failure cannot remove all three copies.
- [ ] The card is only the transfer source and is not counted after formatting.
- [ ] An independent copy exists outside the NAS, sync folder or RAID.

## Verification record

Prefer file-by-file checksum comparison. If only counts and total sizes are compared, state that this cannot prove every byte.

| Source card / folder | Destination | Algorithm or comparison | Source count / bytes | Destination count / bytes | Difference-list location | Result | Reviewer / time |
|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  | Pass / fail |  |
|  |  |  |  |  |  | Pass / fail |  |
|  |  |  |  |  |  | Pass / fail |  |

## Restore tests

| Sample position | Filename | Restored from which copy | Restored to an empty folder | Open and playback result | Duration / sound / picture | Evidence location | Reviewer / time |
|---|---|---|---|---|---|---|---|
| Start |  |  |  | Pass / fail |  |  |  |
| Middle |  |  |  | Pass / fail |  |  |  |
| End |  |  |  | Pass / fail |  |  |  |

Project restore test:

- [ ] Open the project or media manifest from an empty folder.
- [ ] Relink the original media.
- [ ] Record plugins, fonts, LUTs and generated-asset dependencies.
- [ ] Record where the restore failed and how it was fixed.

## Card-format release

| Release condition | Result | Evidence location |
|---|---|---|
| All three retained copies exist | Pass / fail |  |
| Count, size and checksum differences are zero | Pass / fail |  |
| All three restore samples play fully | Pass / fail |  |
| Manifest is updated | Pass / fail |  |
| Exceptions are closed or have an explicit retain decision | Pass / fail |  |

- Decision: format / retain card / recopy.
- Card IDs released:
- Data manager / date / time:
- Camera or project owner confirmation:
- Reason formatting is not allowed:

## Failure, fix and retest

| Time | Symptom | Actual cause | Affected files or folders | Fix | Retest method | Result | Owner |
|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |

## Handoff and limits

- Post recipient / date:
- Missing media or offline items found at receipt:
- Off-site copy or restore test still required:
- Cloud account, region and version-retention limits:
- Media-health, sustained-write and temperature check location:
- Target editing system and player:
- This record cannot prove provenance, rights or generated-media disclosure; related review record location:
