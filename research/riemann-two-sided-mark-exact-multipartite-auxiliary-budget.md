# Exact auxiliary cost at the two-sided color bound

For a graph G on old coordinate axes, preserve every old line and every named edge's pair over every prime after both an integral idempotent P and its transpose. In the [binary color construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a2ebee9c767455f07ff0d6cf27253d2b34640ff/research/euler-two-sided-graph-mark-optimal-rank-with-bounded-height.md), rank k may need up to k extra, untested axes. This budget is sharp even if all primal and dual labels can be changed.

Let G have exactly 2^k−1 nonempty parts and all edges between parts, and let t≤k of its parts have odd size. Then the exact number of untested axes needed to achieve rank k over the integers, with marks retained at every prime, is **k−t**. In particular all-even saturated multipartite graphs require k extra axes, so an original-coordinate rank-k construction is impossible.

## Lower bound at two, for unrestricted labels

Reduce any integral rank-k idempotent mod 2. The image and kernel split the integral lattice, so reduction retains rank k. Factor it as P=XY with YX=I_k, where X maps image coordinates into the full coordinate space, and Y maps the full space to image coordinates. The primal labels are the columns y_j of Y, and dual labels are the rows x_j of X (viewed as vectors). For each side, every old vertex has a nonzero label, and cross-part vertices have distinct labels by the named edge constraint. There are exactly as many parts as nonzero labels in F₂^k, so each part uses one fixed label on each side. The primal and dual assignments may be different permutations; this does not affect the argument.

The old contribution to I_k=YX=Σ y_j x_j is thus a sum of at most t rank-one matrices: each even part cancels outright. Every auxiliary axis adds at most one to rank, so k−t extra axes are necessary. This lower bound is not restricted to a particular binary coding or sign convention.

## Matching integral construction

Assign the odd parts t different standard basis colors and distribute the remaining nonzero binary colors to the even parts. Take the chosen binary vector as the primal label throughout its part, and the same vector with a sign as the dual label. Balance the signs to total one in odd parts and zero in even parts. The paired sum over the old axes is exactly diag(I_t,0), so add one matching standard-axis outer product for each missing direction. The complete paired sum is I_k over Z. This produces a rank-k integral idempotent. Binary nonzero labels are primitive; distinct ones have a unit 2×2 minor, so all old edges survive on both sides at every prime. Its entries have absolute value at most k.

This is an example in which all-place compression at the color rank with *no* unnamed axes fails for a concrete parity reason. It complements, rather than contradicts, the [one-sided height-one construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ecf1d64a9522bcac9601aaca55841889ada4995f/research/measured-distance-equality-and-all-prime-graph-marks.md).
