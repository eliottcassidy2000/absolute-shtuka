# Strengthened two-tail carry odds: entropy tensorizes and the best overlap reverses

Start with the [safe two-sided exposure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5f0a6790dc8223be5ebc0198f891660c1b374490/notes/two-sided-source-shear-maximal-safe-exposure-20261215.md) and the [one-tail joint-report bound](https://github.com/eliottcassidy2000/math/blob/cb1f36edfa44da44cbe72b92b08332d6db5a7a21/research/witt_carry_safe_side_information_exact_entropy_20261215.md). The ordinary safe criterion is odds at most one. What if a bank asks for a strict penalty at every erasure, as in the [weighted Newton matching bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5429be90fd7657322acfbccf88462450419a95e6/notes/lower-cut-carry-odds-weighted-newton-matching.md)?

## One middle address

Keep disjoint extreme left and right tails of sizes L,R, and M middle values, with q=M+L+R. Expose the donor and a report of the original middle address. Let k≥1 be an integer. Require that in every exposed fiber, the odds of either tail atom against the middle atom are at most 1/k. The three atoms encode 10,01,00, so this is the coordinatewise zeroing bound on the two-bit law. The worst-size tails suffice for all smaller magnitudes and donor values, since shrinking a tail converts its excess to middle.

A deterministic partition exists iff M≥k max(L,R). The maximum number of cells is
```
M − (k−1) max(L,R).
```
For a cell with m middle, l left and r right, the exact test is m≥k max(l,r). Summing proves necessity and shows that the loss from M singleton cells is sum(m−1)≥(k−1) sum max(l,r)≥(k−1) max(L,R), counting pure-middle cells as well. Attain the bound by using max(L,R) disjoint groups of k middle values, placing at most one of either tail into each group and pairing tails whenever possible. Release every spare middle value separately.

For the entropy optimum H in bits, put
```
s = max(0,L+R−M)   if k=1,
s = min(L,R)      if k≥2,
H = log₂ q − [(L+R−2s)(k+1)log₂(k+1) + s(k+2)log₂(k+2)]/q.
```
At k=1 minimize the number s of paired tails; at every stronger reciprocal-integer odds cap maximize it. To see this in a partition, refine each safe cell into k-middle groups with at most one tail of each color, plus singleton middles. A feasible overlap s lies between max(0,ceil(L+R−M/k)) and min(L,R). The conditional entropy cost is affine in s with slope (k+2)log₂(k+2)−2(k+1)log₂(k+1), positive for k=1 and negative for k≥2 (the negative sign holds at k=2 and its derivative stays negative). This gives the formula. For instance L=R=1,M=4 uses two pairs and two singletons at k=1, but a four-element paired cell and two singletons at k=2, not two triples.

## Global entropy: nonlinear joint disclosure cannot improve it

Let X consist of D independent uniform middle addresses and let W be any deterministic report of the full tuple, not assumed coordinatewise. Freeze the largest donor tuple. Impose the same odds bound on every fiber of W for the **full** carry mask, after conditioning on the other bits; a transfer for all exposed joint restrictions must pass this case. Summing over the other bits implies each one-coordinate ternary marginal given W satisfies
```
p_L ≤ p_0/k,     p_R ≤ p_0/k.
```
The feasible triangle cut has four vertices: pure middle, the two single-tail mixes with counts (k,1,0) and (k,0,1), and the paired mix with counts (k,1,1), normalized by their sums. Decompose each conditional ternary law into these vertices; by concavity its entropy is at least the corresponding vertex-entropy average. Average over W. Scaling the four resulting vertex weights by q and dividing respectively by 1, k+1, k+1, k+2 gives effective group counts alpha_0,alpha_L,alpha_R,alpha_LR. The unconditional masses force
```
alpha_L+alpha_LR=L, alpha_R+alpha_LR=R,
alpha_0+k(alpha_L+alpha_R+alpha_LR)=M.
```
Thus the same affine cost and endpoint optimization apply (now over real overlaps). The optimizing endpoint in the displayed H formula is integral. Each coordinate's conditional carry entropy is therefore at least log₂ q−H. Do **not** add those single-coordinate conditional entropies directly: conditional carries may correlate. Instead order coordinates and compute the chain rule for the ternary carry tuple; for each term also freeze the earlier carries. The full-mask odds bound implies the same marginal inequalities upon averaging over the as-yet-unseen carries. The unconditional one-coordinate means are unchanged. Hence each chain term still costs at least log₂ q−H. The carry tuple is determined by X with donors fixed, so H(X|W) is at least that total carry entropy and H(W)≤D H. Independent application of the one-coordinate optimal partition attains this; at worst donors the remaining middle uncertainty within each cell is exactly its ternary carry uncertainty. The proof handles unequal address sizes by summing the individual optima. This is a joint **entropy** theorem; no formula for the joint maximum support size at k>1 is asserted.

## Source boundary and related mechanisms

With the source bounds in the two-sided note, take worst shift U₀ both ways and T₀=U₀(r−1)>0. The strongest uniform integer k on a nontrivial fixed partition is floor((q−2T₀)/T₀), where feasibility includes the constant report. Also q≥Γr and Γ/U₀≥R₀²⁰/8 by those inequalities. This guarantees very small *possible* conditional odds, not permission to read an added report in the source. The [oriented digit chart](https://github.com/eliottcassidy2000/abstract-structures/blob/a5a1c16ec5f787b443accab2d99f2244649a6e9c/concepts/exact-vs-noisy-traces/carry-order-before-and-after-shear.md) must be specified; a cut after the shear is not a cut on these original middle values. The [trace retraction dossier](https://github.com/eliottcassidy2000/each-problem/blob/6bce0fe50739a5a14bd657fa8379d9a70a906f89/absolute-shtuka/witt-trace-retraction-marked-products.md) likewise separates preserving individual values from preserving two-input products. A probability-fiber constraint here neither changes the inventory of determinant rows nor repairs cancellation at a fixed signed coefficient.

**Replay.** Enumerated every set partition of q≤8, all disjoint extreme-tail sizes, and k=1,…,4 (656 instances). Checked infeasibility, the maximum number of cells, and the exact entropy optimum.
