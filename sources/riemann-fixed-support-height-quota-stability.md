# The fixed-support height optimizer is stable when the quota sets recover

The [canonical height transport analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/18238a88ef1c1bee3bcf6d22d488a688757b8d82/sources/heraclitus-project-zeros-canonical-height-transport-and-limit-gap.md) shows that uniformly converging shift functions need not recover the limiting entropy optimizer. On the same fixed marked matrix, one can isolate the missing hypothesis quantitatively: it suffices that the **feasible column quota sets** converge in Hausdorff distance. Fixed-quota transport itself does not have an optimizer jump.

## Sharp l1 lifting bound for column quotas

Fix r row vertices, q column vertices, and an allowed support E. Every row sum is one. Let b,b' both be attainable column vectors. From **any** transport W at b one can reach some transport W' at b' with
```
||W'−W||_1 ≤ min(r,q−1) ||b'−b||_1.
```
Choose any transport V at b'. In the bipartite graph, direct each negative entry of V−W from its column to its row and each positive entry from its row to its column, weighted by its magnitude. Each row balances. Decompose the flow into directed surplus-to-deficit paths and cycles. Ignore all cycles and remove repetitions within each path. The remaining paths still move the full quota difference; their entries never move past the corresponding entries in V and therefore respect support and nonnegativity. Each simple path uses at most min(r,q−1) rows and changes two matrix entries per visited row. The total mass moved along paths is ||b'−b||_1/2, giving the claim.

Sharpness: let q=r+1, row i supported on columns i and i+1, with W entirely on column i. To move quota mass t from column 1 to column q, all r rows must move t to the right; cost is exactly r·2t.

## Consequence for the source entropy

For nonnegative supported transports on the fixed board, write F(W)=Σ W log|v|−Σ W log W. Let M bound |log|v_ij|| on its nonzero support, and m=|E|. If D is the entrywise l1 distance, then
```
|F(W)−F(W')| ≤ ω(D) := MD + D log(em/D)  (ω(0)=0).
```
Indeed the change in −x log x on [0,1] under displacement u is at most u log(e/u), then sum by concavity. In applying this bound use the actual L1 distance bounded by m, or cap an upper bound for D at m.

Let Q,Q' be nonempty compact convex sets of attainable column quotas, for example the attained intersections with the subgradient constraints in the fixed source schemes. If their Hausdorff l1 distance is δ, then every feasible transport for one has a transport for the other within D=min(r,q−1)δ (capped at m). The optimal values differ by at most ω(D). Also, if W* is the optimizer on the first set, choose U feasible in the first set within D of the second optimizer W'*. Its entropy deficit is at most 2ω(D). The [fixed-set strong concavity estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/18238a88ef1c1bee3bcf6d22d488a688757b8d82/sources/heraclitus-project-zeros-canonical-height-transport-and-limit-gap.md) gives Σ_i ||U_i−W*_i||_1²≤4ω(D), hence
```
||W' * − W*||_1 ≤ D + 2 sqrt(r ω(D)).
```
Here W' * denotes the optimizer for Q'. Thus fixed quotas that converge, and more generally recovered feasible quota sets, are sufficient for convergence of canonical transports. The one-row limit counterexample fails exactly this hypothesis: its attainable quota set is always a single endpoint until the limit, where it becomes the whole segment. None of these estimates asserts that source subgradient sets recover, or that primewise layers share a law.
