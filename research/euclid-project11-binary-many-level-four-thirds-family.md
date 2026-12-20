# Deep binary bundles approach a 4/3 precision premium

At two levels over a residue field of size Q, the [sharp arbitrary-host constant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9c9718a8c31e6148381e14aee3e621ced8fe14f/research/euclid-project11-two-level-bundle-all-residue-fields.md) at adjacent levels is 4Q/(3Q+1). Depth, not just residue-field size, can raise the ratio: for every Q≥2, there are two-terminal path bundles with all 2m levels priced whose ratio is exactly
```
4m / (3m + R_m),    R_m = Q^(−1) + … + Q^(−m).
```
In particular the ratio approaches 4/3 already over binary residue fields. This is a construction, not a universal upper bound at depth >2.

## A heavy prefix that disperses halfway through

Use the [minimal path-edge cost and trie rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f582d67f7704b6eabfa48ebf9cfd1f6be751b71/research/euclid-project11-theta-minimal-mixed-depth-obstruction.md). Choose one class mod πᵐ beneath a fixed first-digit class. Give its Qᵐ different leaves mod π^(2m) equal masses summing to A. Put all remaining mass B on one leaf of a different first-digit class. Set B/A=(m+R_m)/(2m). Positive integral prices can be obtained by scaling all masses.

For the first m levels the largest residue-bin mass is A. For the final m it is B, since the heavy side splits immediately into Q equal children and B>A/2≥A/Q. Thus the separate total failure cost is m(A+B).

A common terminal potential in the heavy class hits masses A at the first m levels and A/Q,…,A/Qᵐ at the last m. The common potential using the light leaf hits mass B for all 2m levels. Their matched scores are equal by choice of B. A choice elsewhere can only do worse, since it loses some matches within one side and cannot collect anything from the other after level zero. Therefore the common failure cost is 2mA. Their ratio is the displayed formula.

For Q=2 and m=2, four leaves on the heavy side may each have weight 4 and the lone light leaf weight 11. Independent levels cost 54; a common potential costs 64, giving 32/27. Arbitrarily large girth follows by realizing the masses as path prices and taking all paths to the same sufficiently large length. The marked classes differ by a unit; the saturated duplicate-selector model therefore applies. The examples concern the constructed model only, and do not assert integral descent in Project 11.
