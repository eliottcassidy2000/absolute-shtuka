# Exact worst-r fault aperture on the prime-per-edge exchange construction

The [prime-per-edge cut witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/113b83b13e3103ae6c31e8d16074ae5f666e14eb/sources/ferrers-exchange-global-sublevel-cut-cover.md) and [supermodular reserve criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06442d2b9466421745b5096c68e8d9fa03affa81/sources/ferrers-exchange-reserve-sharp-joint-fault-loss.md) together admit an exact minimax rule, not just greedy approximation. Put arbitrary positive integral depth k_e at the prime p_e assigned to an edge e=ij: endpoints i,j have valuation zero, all other vertices have valuation k_e. Keep primitive exchanges on K_n. Define the score of edge e to be w_e=k_e log p_e.

For any connected retained graph H the total logarithmic loss from the original complete graph is exactly the sum of the scores of omitted edges. At p_e, the sublevel graph from height zero up to k_e−1 consists of the two endpoints and possibly e. At height k_e both graphs are connected. Thus omitting e loses exactly k_e digits at p_e, and omitting other edges does not alter that local loss.

Choose b physically retained edges before an adversary deletes r of them. For b>r, if the chosen graph is not (r+1)-edge-connected its worst loss is infinite. Otherwise sort its weights w_(1)≥⋯≥w_(b); the worst surviving recovered index relative to no edges, measured in the finite score ledger, is exactly w_(r+1)+⋯+w_(b). Equivalently the worst loss from the complete graph is total score minus that sum. The adversary deletes the r largest retained scores; no interactions remain in this special construction. One can express the design threshold with a single truncation parameter:
```
sum of the b−r smallest retained scores
 = max_{λ≥0} [ Σ_{e retained} min(w_e,λ) − rλ ].
```
This follows by increasing λ: its slope drops from b−r to −r at the retained weights, so choose λ between the r-th and (r+1)-st largest. The maximum over (r+1)-edge-connected b-edge subgraphs can therefore be taken as a finite family of *ordinary capped-weight* maximizations, one per original score threshold (include zero). It gives an exact structural benchmark for reserve heuristics while preserving the rational-rank requirement.

For equal scores all feasible b-edge designs tie at b−r recovered units, and the cut requirement persists even when the score arithmetic is trivial. This construction is inside the exchange model; it makes no claim about the full Lean size filter.
