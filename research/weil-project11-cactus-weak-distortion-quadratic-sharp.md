# Cyclic cactus prices are sharp to second order, with rigidity

Use [the compressed square problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ea66063a625796bdef9478f98b25b6c53b7c4338/research/nemenyi-project11-cactus-all-pairs-distortion-exact-compression.md) with m named cheapest edges. Let K=e^t≥1 be the all-pairs price distortion cap, and R_m(t) the sharp common/separate ratio. For every fixed m≥2,
```
R_m(t) = 1 + (m−1)t/(2m) + (m−1)(2m−1)t²/(12m²) + o(t²).
```
Moreover every sequence achieving this expansion has, after relabeling and passing to the limit, uniform row weights and the cyclic log-price matrix d_(ij)=((j−i) mod m)/m. Thus [the cyclic construction](https://github.com/eliottcassidy2000/math/blob/553ce9e455aa4546bbb3aef33a9a095736012185/research/project11-cactus-all-pairs-distortion-cyclic-price-witness.md) is sharp through second order and rigid at that order. For unbounded m, with R_∞=sup_m R_m, there is also a **uniform** expansion
```
R_∞(t)=1+t/2+t²/6+O(t³).
```
The logarithmic mean (e^t−1)/t attains these coefficients. Neither statement asserts the full formula at fixed nonzero t.

## Fixed m: linear saturation forces a triangle energy problem

Write T_ij=exp(t d_ij), d_ii=0, 0≤d_ij≤1. Rows i and j and their two diagonal entries give d_ij+d_ji≤1. With row weights μ, the minimum column value is at most the μ-weighted column average. Its uniform Taylor expansion is
```
1 + t A + (t²/2) E + O(t³),
A=Σ μ_i μ_j d_ij ≤ (1−Σ μ_i²)/2 ≤ (m−1)/(2m),
E=Σ μ_i μ_j d_ij².
```
The cyclic lower example attains the last linear coefficient. Along any sequence approaching the second-order maximum, pass to a limit of the normalized schedules. Linear saturation forces μ_i=1/m and equality in every off-diagonal pair sum. Moreover every column's linear coefficient is at least (m−1)/(2m), since the minimum column reaches that to first order. Their average is exactly that value, so all column sums coincide. Set a_ij=d_ij−1/2 off the diagonal and a_ii=0. This is skew with all row sums zero.

A cross-ratio inequality on three distinct indices and one diagonal gives |a_ij+a_jk+a_ki|≤1/2. Expanding squared triangle sums gives
```
Σ_(i<j<k) (a_ij+a_jk+a_ki)^2
  = m Σ_(i<j) a_ij² − Σ_i(Σ_j a_ij)².
```
For example, each edge square occurs m−2 times on the left and the cross terms are the negatives of the incident-edge combinations in the squared row sums. With the row sums zero, the bound by binom(m,3)/4 gives
```
Σ_(i<j) a_ij²≤(m−1)(m−2)/24;
Σ_(i,j) d_ij²≤(m−1)(2m−1)/6.
```
This bounds the second-order Taylor coefficient on every limiting maximizing schedule; any linear defect before the limit only lowers the coefficient. The cyclic matrix attains equality and gives the asserted expansion. Its finite triangle identities were independently checked in integer scaling at m=2,…,45.

For rigidity every triangle sum must be ±1/2. Fix vertex 0 and orient each pair i,j of other vertices by the sign of c_(0ij)=a_0i+a_ij+a_j0. The relation c_(ijk)=c_(0ij)+c_(0jk)+c_(0ki) forbids a directed triangle, which would give magnitude 3/2. The remaining vertices have a transitive tournament order. This determines all curls as those of a cyclic matrix with 0 at the cut. Two skew matrices with the same curls differ by a gradient, and zero row sums force that gradient to vanish. For m=2 the common-column condition directly gives d_01=d_10=1/2. This proves the stated limiting rigidity.

## Uniform bound with unknown matrix size

It suffices to consider schedules whose minimum column is at least 1+t/2−O(t²); any smaller schedule cannot threaten the quadratic upper bound (and the logarithmic-mean examples supply near-maximizers). Let I,J,H be independent with law μ. Define s_ij=1−d_ij−d_ji, including s_ii=1, and a_ij=(d_ij−d_ji)/2. From the uniform Taylor expansion each column mean D_j=Σ_i μ_i d_ij is at least 1/2−O(t), while their weighted mean is (1−E s_IJ)/2≤1/2. Therefore E s_IJ=O(t) and E|D_J−1/2|=O(t). The row divergence b_j=Σ_i μ_i a_ji satisfies D_j=1/2−(Σ_i μ_i s_ij)/2−b_j. Hence E b_J²=O(t), using |b_j|≤1/2.

For distinct indices the log cross-ratio gives |a_ij+a_jk+a_ki|≤1/2+(s_ij+s_jk+s_ki)/2; the bound also holds when an index repeats because then the sum is zero. Its squared expectation is at most 1/4+O(t) by E s=O(t) and boundedness. The weighted energy identity from expanding the three terms is
```
E[(a_IJ+a_JH+a_HI)²] = 3 E[a_IJ²] − 6 E[b_I²].
```
So E[a_IJ²]≤1/12+O(t). Pairing i,j also gives E[d_IJ²]=E[((1−s_IJ)/2)²]+E[a_IJ²]≤1/3+O(t). The uniform column-average bound now yields 1+t/2+t²/6+O(t³). The lower construction approaches the logarithmic mean as m increases, completing the proof.

The triangle sum here is an antisymmetric circulation: compare the [rainbow-free swap factorization](https://github.com/eliottcassidy2000/math/commit/e5f3726567df3f34ad46ea4ff30ca6bf450e3d05), where triangle orientations similarly govern compatibility, but the operator there is a commutator. The [theta price formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md) changes the graph host rather than the price distortion. The [coherence-versus-cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) motivates retaining the circulations, rather than collapsing pair sums. This is not a claim about integral descent.
