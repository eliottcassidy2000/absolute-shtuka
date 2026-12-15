# Raw selector cuts that preserve named carry reads, and the shared-donor failure

## Released interface

[Project-zeros M83622:86–115](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M83622.lean#L86-L115) extends the realized inventory by a fresh finite product. [The three-address calculation](https://github.com/eliottcassidy2000/math/blob/53b0890ff43656c2fb30f37fa61e714af07a1fad/research/absolute_shtuka_release_selector_three_address_carry_20261215.md) expands its unit shears as one wrap bit per named coefficient. Its base rectangle has middle representative y in [0,b) and donor z in [0,c), with c≤b, so C=1[y+z≥b] has probability δ=(c−1)/(2b). The [coupled-carry note](https://github.com/eliottcassidy2000/math/blob/dc7403ae21a7630bb9a2a4cdfed2184f9dfddd8b/research/witt_carry_pools_digit_lower_coupled_slices_20261215.md) proves named reads attain the minimum nonzero probability among rank-r linear banks if the resulting carry law has nonincreasing point masses in coordinate order. The question is how to tell from a cut on the raw variables, before computing its carry law.

## Arbitrary coupled lower cuts on disjoint raw blocks

Let the baseline law be a product over disjoint blocks U_i. Inside each block assume positive association (it suffices that the raw coordinates are independent on ordered alphabets). Each C_i is the indicator of an increasing event on its block, with baseline probability δ_i. Tilt the whole product by any nonnegative weight W nonincreasing in the raw coordinate order, with positive total weight. The indicator of any nonempty downset of positive baseline probability qualifies; the cut may couple all blocks.

Write μ for the resulting carry-mask law. For a named bit i, fix any carry pattern s on the other blocks. Then

    (1−δ_i) μ(C_i=1, C_{−i}=s) ≤ δ_i μ(C_i=0, C_{−i}=s).

Indeed fix the other *raw* blocks first. In block i, association applied to the increasing C_i and the increasing −W gives E(C_i W)≤δ_i E W, or the displayed odds bound after splitting. Integrate only over the external raw assignments yielding s. For finite product blocks, association itself follows by induction on the coordinates: in one coordinate the covariance of two increasing functions equals half the expectation of the product of their differences on two independent draws, and conditioning gives the induction step. In particular no sign or independence assumptions on the *post-cut* carry bits are necessary.

If every δ_i≤1/2, μ is coordinatewise nonincreasing and therefore the pivot-zeroing proof in the coupled-carry note applies to linear banks over any field. This is sharp as a universal test for carry-law monotonicity: if some δ_i>1/2, the uncut product fails on that coordinate (and the uncut product attains each odds bound). In the released unit-shear rectangle all δ_i<1/2, so every such raw cut works, even though fixing a high donor inside a rectangle can make its conditional wrap probability exceed 1/2. This explains why checking each donor separately would impose a false extra requirement.

## Reusing one marked donor is not a lower cut

Take D≥2 independent uniform receivers Y_i in [0,b), all with the **same** uniform donor Z in [0,c); define Q=Z/b and C_i=1[Y_i+Z≥b]. Each named read still detects with probability E Q. A binary linear rank-one bank of support m detects with probability (1−E(1−2Q)^m)/2. Since x^m≤x² for x∈[−1,1] and m≥2, the exact best bank is either one named read or parity of any two. The parity strictly beats every named read iff E Q²>E Q/2, which for these uniform moduli is exactly 4c−2>3b.

For b=c=3 the named probability is 1/3 while parity detects only 8/27. For two named carries the mask (1,1) has mass 5/27, larger than the mass 4/27 of (1,0). No congruence conditioning or signed cancellation in a fixed coefficient was used. It is the reuse of a donor, equivalently a diagonal identification not a lower restriction on independent raw copies, that breaks the bound.

There is also a sharp criterion for this exchangeable carry law to be downward in every point mass. Let a_k=E[Q^k(1−Q)^(D−k)] be the mass of one specified mask of weight k, not the total mass of that weight. The a_k are log-convex by Cauchy–Schwarz on the two adjacent integrands. Thus monotonicity is equivalent to a_D≤a_(D−1), or 2E Q^D≤E Q^(D−1). This also follows at zero masses by continuity from 0<Q<1. The threshold for full monotonicity can fail in high dimension even when rank-one named reads still attain the minimum.

Exact integer replay checked the mass cutoff and the rank-one comparison in 3036 modulus/dimension triples (2≤c≤b≤24, 2≤D≤12).

## What the two source tests separate

In [the square-zero first-return computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63c1438ffed6321043c722941ee4dc3032d86239/notes/project11-first-return-box-mixed-characteristic-matching-cost.md), disjoint supports survive multiplication, but terms with one marked union can still cancel in the inverse. Here disjoint **raw blocks** guarantee that a downward cut can be compared within one genuine product fiber. Reusing a mark changes that fiber, even though all one-site reads agree. The next source audit is to distinguish comparisons that restrict by lower weights from comparisons that identify or re-use the same previously selected coordinate. Neither sort of external modification is asserted by M83622, and neither supplies prime-to-prime transport or an absolute shtuka.
