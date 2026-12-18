# Six-name split Witt bank count: lower exponent two

Let N(δ) count ordered rational six-name banks up to PGL₂(Q) with normalized split residual product U≥δ. The [averaged-anchor estimate](https://github.com/eliottcassidy2000/math/blob/3bf846bd66cc6979e84616d655bae7f16f369a44/research/hardy-split-witt-anchor-average-count.md) gives N(δ) ≪_ε δ^(−4−ε). Conversely N(δ) ≫_ε δ^(−2+ε).

In the fixed frame (∞,0,1), choose three other named rational points with primitive homogeneous coordinates (a_i,b_i), 1≤a_i,b_i≤H, avoiding repeats and the anchors. There are ≫ H⁶ banks: primitive pairs in the box have positive density, and the ordered anchors kill all projective isomorphisms respecting names.

For each p, two primitive homogeneous pairs have the same projective reduction modulo p^k exactly when their determinant vanishes modulo p^k. Their bracket valuation is therefore the sum of depths of the common residue clades. The sum over pairs is Σ binom(h,2) ell_C. The normalized split charge is invariant under the chart, and the projective reduction tree can be rooted at its standard residue partition. Its edge charge satisfies gamma(h)≤binom(h,2)/5 for six names: gamma(2)=gamma(4)=1/5, gamma(3)=3/5, and the uncharged cases are zero.

Thus total charge D is at most 1/5 times the sum of the logarithms of the absolute pair brackets. Three moving–moving brackets are O(H²); nine moving–anchor brackets are O(H); three anchor brackets are units. Therefore D≤3 log H+O(1). The [uniform split Euler estimate](./littlewood-witt-euler-quartet-height-law.md) gives log U=−D+O(1+D/log(2+D)), so U≥H^(−3−o(1)) throughout the box. Taking H of order δ^(−1/(3+η)) for arbitrarily small fixed η>0 gives the claimed lower bound.

This concerns the split invariant only. The counting exponents 2 and 4 do not yet match.
