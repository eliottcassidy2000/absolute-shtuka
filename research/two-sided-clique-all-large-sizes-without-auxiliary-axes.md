# Optimal two-sided rank on the original coordinates of every clique of size at least 64

The [full binary-cube compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89c0bd958d4f992ff62c18b08cfc98d3de865588/research/full-binary-cube-two-sided-integral-projection-without-padding.md) gives the optimal two-sided rank on 2^k−1 axes. The same support-swap principle works **at every size n≥64**, not just the saturated cube. For k=ceil(log₂(n+1)), there is a rank-k integral idempotent on the original n axes, of height at most k, preserving all coordinate lines and pairs on both sides at every prime. No untested axes or Smith completion are used. The sharper height in the full-cube note is not claimed here.

## Balanced three-bit fibers and the exact size adjustment

In the k-bit cube take the first three directions as free and choose one other direction, say direction 3 with indices starting at 0. Put m=ceil((n+1)/8), and choose m complete three-bit fibers. Include every fiber on the direction-3-zero side, and also the fiber whose outside label is e₃. This is possible because n≥2^(k−1), so m≥2^(k−4)+1. Include any additional fibers until size m. In particular, all k standard axes belong to this union Q. Now remove zero and r=8m−1−n distinct standard axes, with 0≤r≤7≤k, obtaining exactly n primal supports.

For every direction j whose standard axis was **not** removed, choose a disjoint surviving swap pair differing just in direction j. These pairs exist:
* if direction 3 needs a swap, do it first. Between the fibers above 0 and e₃, at least four of the original eight pairs survive: only the zero endpoint and possibly three free standard axes can be missing there (e₃ is present here);
* for every other required direction there are 2^(k−2) disjoint pairs in the full direction-3-zero halfcube before deletions. Zero, the r removed axes, and at most 2(k−1) earlier matched vertices obstruct at most 2k+6 pairs, less than 2^(k−2) for k≥7.

Define dual supports by swapping those pairs and keeping every other label unchanged. Supports are distinct and nonzero in both banks.

## One exact correction per direction, by either deletion or swap

For a fixed dual bit j, first work on the undeleted union Q. Sign its active indices (those with j-th bit one) by the parity of two of the three free bits different from j, with an optional global sign. The signed sum of their primal vectors is zero, on each selected fiber separately: any coordinate being summed omits at least one of the two freely varying parity bits. This remains true if j is itself one of the free bits, because the two sign bits were chosen different from j.

If e_j was removed, it is the only removed label active at bit j. Give it sign −1 in the undeleted bank; deleting it adds e_j to the signed sum. No swap in direction j is used in this case. Otherwise give sign −1 to the upper endpoint of the j-swap. The bit support replaces that endpoint by its neighbor one e_j lower; transfer the sign to the new index. Again the signed sum changes by exactly e_j. Swaps in other directions do not affect bit j. Thus either a named deletion or a named swap supplies each required diagonal entry, independently, giving Σ u_i v_i^T=I_k over Z.

The resulting projection P=SF has optimal rank by the nonzero mod-two color bound. Pairwise distinct signed binary supports give unit 2×2 minors on both sides (choose a differing support coordinate and a nonzero coordinate of the other vector). This proves the all-prime statement. The same compiler works for any proper n-coloring with all class sizes odd by using one representative per color and pairing the remaining copies with opposite signs; it is rank-optimal whenever the chromatic bound is k.

This establishes an auxiliary-free large-size sector. It does not claim the same for an arbitrary graph with arbitrary color multiplicities, or for dependent marked lattice columns.


## Opposite extreme: k auxiliary axes can be necessary

Take the complete multipartite graph with exactly 2^k−1 nonempty parts, each of even size. At the candidate rank k, reduction modulo two forces every part to carry exactly one fixed nonzero primal label and exactly one fixed nonzero dual label. Indeed labels used by different parts cannot coincide and there are just as many available labels as parts. The original contribution to FS on the two banks is therefore zero modulo two: each outer product is repeated an even number of times. If t additional untested axes are allowed, they contribute at most rank t, so FS=I requires t≥k. The known auxiliary compiler attains k (balanced signs make the original pairing zero over Z, and the missing identity is restored by k coordinate pairs), hence this is sharp. More generally, with h odd-size parts the same argument forces at least max(0,k−h) auxiliary axes. Thus the clique result and the necessity of auxiliary axes on some graphs coexist even with the same chromatic number.
