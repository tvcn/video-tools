# Depth-of-Field and Blocking Record

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Use one unit: s = 3m × 1000 | Use one unit: s = 3m × 1000 | s = 3000mm |

## Project and setup

| Item | Entry |
|---|---|
| Project / scene |  |
| Setup ID / take |  |
| Date / recorder |  |
| Camera / recording format |  |
| Lens model / zoom state |  |
| Extender / crop / stabilizer state |  |
| Target viewing size / monitor |  |
| Camera / focus owner |  |

## Parameters and measurement reference

| Parameter | Value | Unit | Source / tool | Reference point / note |
|---|---:|---|---|---|
| Actual focal length f |  | mm |  |  |
| Actual aperture N |  | f/ |  |  |
| Focus distance s |  | m |  |  |
| Converted focus distance s |  | mm |  |  |
| Circle of confusion c |  | mm |  |  |
| CoC basis / version |  |  |  |  |
| Target action speed |  |  |  |  |

## Calculated result

| Item | Formula or action | Result | Recalculated by / date |
|---|---|---|---|
| Hyperfocal H | f² ÷ (N × c) + f |  |  |
| Near limit | H × s ÷ (H + s − f) |  |  |
| Far limit | If s < H: H × s ÷ (H − s + f) |  |  |
| Depth | Far limit − near limit |  |  |
| Rounding method |  |  |  |
| Calculator capture / file location |  |  |  |

## Blocking and margin check

| Mark | Distance (m) | Related limit (m) | Model margin (m) | Model status | Camera-test status | Adjustment |
|---|---:|---:|---:|---|---|---|
| Forward start |  | Near: |  |  |  |  |
| Closest forward point |  | Near: |  |  |  |  |
| Focus mark |  | Focus: |  |  |  |  |
| Farthest rear point |  | Far: |  |  |  |  |
| Rear end |  | Far: |  |  |  |  |
| Critical prop / hand / eyes |  |  |  |  |  |  |

## Parameter changes

| Date / take | Changed item | Old value | New value | New near / far | Reason | Reviewer |
|---|---|---|---|---|---|---|
|  | Focal / aperture / distance / CoC / lens |  |  |  |  |  |
|  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |

## Camera-test acceptance

| Take | Full-action file / timecode | Viewing size | Critical detail sharp? | Focus-loss position / cause | Resolution |
|---|---|---|---|---|---|
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |

- [ ] Actual focal length and aperture come from camera or lens records.
- [ ] The focus-distance reference point is documented.
- [ ] CoC is a project choice, not a universal industry rule.
- [ ] Near, far and depth can be recalculated from the stated formula.
- [ ] Every blocking endpoint has model margin.
- [ ] Results were recalculated after parameter changes.
- [ ] Full action passes at the target viewing size.
- [ ] Teaching examples are not recorded as measurements.

## Final decision and open items

| Item | Entry |
|---|---|
| Chosen focal / aperture / focus distance |  |
| Chosen blocking range |  |
| Follow focus required? |  |
| Pickup / reblocking required |  |
| Open item / owner / due date |  |
| Camera sign-off / date |  |
| Focus sign-off / date |  |
| Edit or delivery review / date |  |
