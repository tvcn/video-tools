# DaVinci Nodes: Nodes Are Not Filters · work record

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
| 5 nodes (exposure/WB/contrast/look/output) |  |
| 1 indoor clip |  |
| switch each one off |  |
| 1 named version |  |

## Filled example (from this page worked example, not client data)

| Condition | Action | Pass signal |
|---|---|---|
| Create 5 nodes, exposure, white balance, contrast, look, output; name each | Create 5 nodes, exposure, white balance, contrast, look, output; name each | 5 nodes have clear jobs and a readable order |

## Step log

| Step | Action | Observation | Pass |
|---|---|---|---|
| 1 | Create 5 nodes, exposure, white balance, contrast, look, output; name each | 5 nodes have clear jobs and a readable order |  |
| 2 | Do 3 nodes first, exposure, white balance and contrast; keep style and LUT last of 5 nodes | The tint is removed at white balance and 0 tints stay locked by the LUT |  |
| 3 | Switch off each of 5 nodes from output back, watching 1 change each | All 5 nodes produce a matching change and can be attributed |  |
| 4 | Name 1 version and log 5 nodes | The version is findable with 0 undo steps |  |
| 5 | If white balance is dead in the source, stop at 1 point and redo 1 primary | The fault is fixed at source with 0 nodes stacked on top |  |

## Failure attribution

| Failed step | Symptom | Real cause | Fix |
|---|---|---|---|
| 3 · Switch off each of 5 nodes from ou | if switching off 1 node in step 3 changes nothing, that node is misnamed or the fault is in the source; rebuil | See walkthrough failure contrast | Redo from the named step |

## Acceptance
- [ ] 5 nodes have single jobs and a readable order
- [ ] tint removed at WB, not locked by LUT
- [ ] switching 5 nodes each gives a change
- [ ] key version findable with 0 undo steps
- [ ] source fault fixed with 0 new nodes
