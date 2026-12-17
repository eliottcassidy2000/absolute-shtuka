# Global bit budget for five binary reads

For known distinct odd roots whose squares are distinct, let D be the clean denominator loss and K=D₂−D the additional loss after squaring. Allow any five distinct nonnegative integer times and independent sample precisions. Even allowing a precision **below** clean on some reads, the minimum total precision above five copies of t+D that corrects one wrong report is exactly **3K−1**. The [consecutive bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73b88c9f8a428089445bb20c036b734c8c7e0c2d/sources/project03-binary-five-read-sharp-heterogeneous-precision.md) attains it.

Precisely the optimal time sets have a 3+2 parity split: the two times on the minority parity differ by 2 mod 4, and the three on the majority parity are distinct mod 8. On the majority side, the two in the same mod-4 class get K extra digits and the third gets K−1; the minority side gets zero extras.

## Inverse-column formulas

For three times, require each precision to cover the loss of its inverse column; for five times, take the maximum of that requirement over its ten surviving triples. This is exact by the one-error distance condition. Denote by m(h) the smallest valuation of the three differences x_i^h−x_j^h, and by L=m(2)−m(1). The minimum valuation of the two-row minors for a time pair with gap h is exactly m(h), by factoring out root powers from the two evaluation rows. Also D=v(det V₀)−m(1) by the initial three-time matrix's cofactors.

In a mixed-parity triple let j be the valuation of the same-parity gap. Its determinant gains j−1 over the initial Vandermonde, by the [mixed-parity recurrence-chart calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md). For an odd gap m(h)=m(1); for an even gap m(h)=m(2)+v₂(h)−1 by applying the square-root-power difference law after splitting off the first square. Thus the paired rows require D+j−1 each and the opposite singleton requires D−L.

For a same-parity triple, halve the gaps and use the squared roots. Those roots are all 1 mod 8. For three times u_i on roots in 1 mod 4, the determinant gains Σ_(i<j) v₂(u_i−u_j)−1 over the initial Vandermonde: first factor out the common power 2^k of the differences, which adds 3k to the root Vandermonde; the remaining times have mixed parity, so the mixed-parity formula finishes the calculation. Subtracting the minimal cofactor valuation shows that the row i in the original same-parity triple needs
     
    D₂ + Σ_(j≠i) v₂((n_i−n_j)/2) − 1.

In particular the three requirements sum to at least 3D₂−1. Equality holds precisely when the halved gaps have valuations 0,0,1, equivalently the three original times are distinct mod 8.

## Optimizing the parity split

For 3+2, the majority triple costs at least 3K−1 extra digits. Each minority time needs at least D because both are paired in a mixed triple, with equality requiring their gap valuation one. When equality holds in both parts, mixed triples demand at most D+1 at paired majority times, D at paired minority times and D−L for opposite singletons; all fit the displayed optimum because K≥2.

For 4+1, among the four majority times, at most one is alone in its mod-4 class. Each time with a partner in that class needs at least D₂ by a surviving same-parity triple using the partner. The possible singleton needs at least D₂−1. Hence the four cost at least 4K−1 extra digits; the fifth needs at least D−L. We have K≥L+1: in one root mod-4 class, L=1,K=2; in the split case let b be the valuation of the same-class difference and c,d≥2 the valuations of the two opposite-class sums. Then L=min(b,c,d), and K=1+c+d−L. So 4K−1−L strictly exceeds the optimum. For 5+0 the same partner argument gives at least 5K−1, also worse. These are all cases.

This compares bits and times in the local noisy sampling model; it does not alter any exact source theorem.
