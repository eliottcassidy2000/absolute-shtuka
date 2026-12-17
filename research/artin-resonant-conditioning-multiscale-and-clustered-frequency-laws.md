# Resonant sampling at multiple rates: spacing sets the noise powers

The [mixed high-phase theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb09e179c3636a48556c2eec4d9065834fcd3ccc/research/artin-resonant-conditioning-mixed-high-phase-budgets.md) uses fixed distinct multipliers at a single high scale. The Stieltjes frame also gives sharp powers when different frequencies grow at different rates, or when they crowd together with fixed absolute separation. The latter are still injective as exact reads, but cost extra powers of noise.

Keep L fixed paired anchors and r=R−2L>0. Treat each high phase separately, with p=1 for raw sine and p=2 for raw cosine. Index its frequencies j=0,1,... from smallest to largest.

* **Different growth scales.** If ω_j∼n_j Ω^(α_j), with α_j>0 nondecreasing and distinct positive n_j within any tied α group, the powers for that phase are
  `e_j = p α_j + 2 Σ_(i<j) α_i`.
* **One translated cluster per phase.** If ω_j=nΩ+κ_j with one fixed n>0 and distinct fixed offsets κ_j, all compatible with grid resonance, the powers for that phase are
  `e_j = p + 3j`.

Merge the two phase lists at their actual sample counts. If at least r reads are available, the smallest r merged powers are exactly the vanishing singular-value exponents (the other 2L singular values stay of order one). In particular with enough samples of both phases in translated clusters the exponents are 1,2,4,5,7,8,..., and the worst loss for r directions is Ω^floor((3r−1)/2), instead of Ω^r for distinct fixed multipliers. Statements are for a fixed finite grid and the respective sampling pattern; they do not claim this formula for arbitrary interleaved microscopic clusters.

## A divided difference with an exact integral remainder

Use the [common resonant Stieltjes measure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d38dec2487d605f1d1b325507ca27abb7b5e3bf/research/artin-uniform-bin-resonant-stieltjes-exact-grid-recovery.md) ν, allowing signed coefficient directions. Set x_j=ω_j^(-2) and δ=p−1. The raw row is ω_j^(−p) times F_δ(x_j), where
```
F_δ(x) = ∫ t^δ/(1+t²x) dν(t).
```
Subtract its polynomial interpolant from the previous j readings in **that** phase, first retaining the known scalar frequency factors. Specifically the row transform has coefficients ω_j^(−p)/ω_i^(−p) times the ordinary Lagrange cardinal polynomials at x_j (i<j), and diagonal one. It gives the exact residual
```
ω_j^(−p) ∏_(i<j)(x_j−x_i) F_δ[x_0,...,x_j],
F_δ[x_0,...,x_j] = (−1)^j ∫ t^(2j+δ)/∏_(i≤j)(1+t²x_i) dν(t).
```
The second identity is the elementary divided-difference formula of a reciprocal affine function, applied before integration. No Taylor truncation is needed to cancel occupied lower moments. Once normalized by its scalar product, each row converges to its own marked moment M_(2j+δ), up to sign. Convergence is uniform on bounded coefficient vectors because the corresponding absolute moments are bounded and every denominator is at least one.

The row operations and their inverses are bounded uniformly in Ω in the two stated patterns. For the rate-separated pattern, any factor in a Lagrange cardinal with previous indices l<i is bounded because |x_i−x_l| is comparable to x_l, and one with l>i is bounded because |x_i−x_l| is comparable to x_i and |x_j−x_l| is at most x_l. Comparability also holds for tied growth scales by the distinct leading multipliers. Every multiplier ω_j^(−p)/ω_i^(−p) is bounded. For the translated cluster all node differences are comparable to Ω^(−3), again bounding all cardinal factors. Finite triangular row changes with unit diagonals have bounded inverses here.

Thus the scalar prefactor has size Ω^(−pα_j−2Σ_(i<j)α_i) in the first case, and Ω^(−p−3j) in the second. For example a cluster does not merely repeat the same rank: it shifts the cost of the j-th already distinct moment by j extra powers.

## Combine the phases without letting unused moments leak

In each phase the powers are increasing. Hence choosing the first r merged exponents picks an initial string of moments from each parity. The [mixed-phase anchored sign proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb09e179c3636a48556c2eec4d9065834fcd3ccc/research/artin-resonant-conditioning-mixed-high-phase-budgets.md) then makes these moments and the fixed anchor rows a basis. In the kept subsystem, the normalized rows converge to that basis; bounded changes of row basis and the diagonal scalings give all the lower singular estimates. For the upper estimates in the full system, at level j annihilate the fixed anchors and the first j−1 **exact transformed rows**. This kernel has the correct codimension for large Ω. Every other transformed row has size O(Ω^(−e_j)) on it, proving the matching bound by min–max. Thus the method handles unused high observations without pretending their unsampled series tails vanish. The smallest singular scale gives exactly the same worst local bounded-noise amplification via two nearby positive decreasing bin vectors with intersecting observation boxes.

Three archive transfers from the [observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): distinguish the observation from its noisy realization (B04); keep the marked local precision before merging shelves (A03); and annihilate only exact shared dependencies, as with the same-address budget (C07). In this example the inverse-frequency node differences carry the precision price that the bare count of resonances discards.

## Arbitrary positive-frequency schedules: weighted greedy pivots

The preceding two closed forms have a general version requiring no clustered or fixed-ratio hypothesis. Let all high frequencies tend to infinity, allow any spacing among the distinct nodes within each phase, and keep the number of physical reads fixed. In one phase put x_j=ω_j^(-2), w_j=ω_j^(-p). Starting with no chosen node, repeatedly choose the available j maximizing
```
π_j = w_j ∏_(chosen i) |x_j−x_i|.
```
Record that pivot and continue, independently in the two phases. Merge the two **decreasing** pivot lists. The largest r pivots are, up to constants independent of the high spacing as the largest x_j tends to zero, exactly the r vanishing singular-value scales after the L fixed anchors. Thus the last retained pivot, not a formal exponent, gives the sharp noise loss even when spacings do not have a single power law.

To prove this, do the Newton elimination progressively rather than evaluating a possibly ill-conditioned global Lagrange matrix. After i pivots, any unused row is exactly its signed prefactor w_j∏_(chosen l)(x_j−x_l) times the divided difference F_δ[x_0,...,x_(i−1),x_j]. Divide the prefactors of an unchosen row and the greedy pivot to choose the physical subtraction multiplier; it has magnitude at most one. The subtraction of the two divided differences factors out x_j−x_i by the divided-difference recursion. This is exactly the residual for step i+1, even for arbitrarily close nodes. All these triangular operations and their inverses have norms bounded solely in terms of the number of rows. The pivot values decrease because the additional factors |x_j−x_i| are less than one for all sufficiently high frequencies. Once normalized, row i tends uniformly to (−1)^i M_(2i+δ) by the integral identity above. The bound on the difference from that moment is O(max x_j) times a fixed absolute higher moment. The chosen rows in each phase are again a prefix; the anchored sign certificate and min–max argument apply verbatim. This explains why using a geometry-blind elimination order could falsely amplify the noise, even though some bounded elimination always exists.
