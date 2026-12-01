# Delivery Specification and Receipt Record Template

Use: keep each destination's specification, actual-file inspection, playback checks and recipient receipt in one record. Use one row per destination and one file record per export. Add a retest after each repair instead of overwriting the previous result. Leave unknown cells blank or mark them pending; never present a planned value as a measurement.

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Create a row for each destination with required fields, owner and confirmation state | Create a row for each destination with required fields, owner and confirmation state | Client review and website versions remain separate; pending fields block export |

## Project and file control

| Item | Entry |
|---|---|
| Project / project owner |  |
| Record date / record version |  |
| Project version / master filename |  |
| Colour pipeline / audio layout |  |
| Current delivery-note filename |  |
| Final recipient / receipt deadline |  |
| Previous-version location |  |

## Destination specifications

| Destination | Primary-file purpose | Frame | Pixel dimensions | Frame rate | Codec / container | Bitrate or quality tier | Colour / range | Sample rate / channels / loudness | Subtitle type and language | Runtime | Source and confirmation date | Owner | State |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Platform |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Client review |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Event |  |  |  |  |  |  |  |  |  |  |  |  |  |
| Archive |  |  |  |  |  |  |  |  |  |  |  |  |  |

## Capacity and transfer plan

| File or version | Duration | Assumed average bitrate | Calculated load | Planning allowance | Estimated capacity | Actual capacity | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
|  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |

Calculation note: average video Mbps ÷ 8 × seconds gives an idealised MB value. Audio, container, encoder, image content and platform processing change the actual file; actual files govern.

## Actual-file inspection

| Filename / version | Export time | Frame and dimensions | Frame rate | Codec and container | Colour tags | Audio and subtitles | Actual runtime | Inspection tool | Result | Evidence location |
|---|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |  |

## Full-playback record

| File / version | Device and application | Viewing conditions | Opening and ending | Transitions and sync | Black / frozen frames | Clipping / peaks | Subtitles and safe area | Processed platform version | Result | Checker / date |
|---|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |  |

## Failures, repairs and retests

| ID | File / version | Timecode | Symptom | Cause | Repair | Owner | Retest scope | Retest result | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| F01 |  |  |  |  |  |  |  |  |  |
| F02 |  |  |  |  |  |  |  |  |  |
| F03 |  |  |  |  |  |  |  |  |  |

## Delivery manifest

| No. | Filename | Purpose | Destination | Version | Primary file | Known limit | Receipt state |
|---|---|---|---|---|---|---|---|
| 1 |  |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |  |

## Recipient receipt

| Recipient | Destination | Version received | Opens | Sound works | Subtitles correct | Primary file clear | Issue description | Receipt time | State |
|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |

## Acceptance

- [ ] Every destination field has a source, confirmation date and owner.
- [ ] One master exists, destination versions derive from it, and previous versions were not overwritten.
- [ ] Actual-file parameters match the destination specification item by item.
- [ ] Filenames, runtime, folders and manifest agree.
- [ ] Full target-device playback passes, including the processed platform version.
- [ ] Every failure has a repair and retest result.
- [ ] The named recipient confirms opening, sound, subtitles and the primary file.
- [ ] Known limits, revision route, rights scope and receipts are archived.

- Prepared by / date:
- Technical acceptance by / date:
- Recipient confirmation by / date:
- Open items and next action:
