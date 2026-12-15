# The second maximum-height term is set by the shore-sum lattice

This sharpens [Parmenides’s RMS leading bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe36e11b5aa484217e857bc7d36ab74405aac48c/notes/odd-shallow-integer-approximants-sharp-maximum-coordinate.md). Work with ordinary positive weights on N=2m odd integers, with m=4 or 8. Require P₁=0, and require P₃=0 also when m=8. Fix an allowed quadratic energy E, a large positive multiple of 2m. Put R=√(E/(2m)). If R is an odd integer, equal magnitudes with balanced signs attain R exactly. Otherwise let U be the largest point of (2/m)Z strictly below R and ρ=R−U. Then the exact asymptotic is

    min max |x_i| = R + √(2Rρ/(m−1)) + O_m(1+(Rρ)^(1/4)).

Moreover all sufficiently large minimizers have m positive and m negative entries, with total magnitude mU on **each** shore. This remains the minimum for the ordinary mod-2^t moment problem at E=2^t for large t, since at the displayed height the first moment must vanish exactly and no energy ≥2E can fit. The constructed upper packet meets the cubic exactly when that condition is needed.

For the aligned precision t−log₂(2m) even, R is an even integer for large t, so ρ=2/m. This gives **R+√(R/3)+O(R^(1/4))** at width eight and **R+√(R/14)+O(R^(1/4))** at width sixteen. Thus the previously sufficient error order 2^(t/4) cannot be uniformly decreased. On the other precision lane the distance to the shore-sum grid, rather than just the number of coordinates, sets the second term. No distribution of that distance is assumed.

## Lower bound and shape of a near minimizer

Use the upper construction below to restrict to max |x_i|=R+δ with δ=O(√R). The energy bound then forces every magnitude to be R+O_m(√R): remove the other 2m−1 coordinates from the energy sum. Since P₁=0, the signs must be balanced for sufficiently large R. Both shores have the same magnitude sum S, and S is even since m is even. The no-equality case forces S<mR by RMS. Write q=mR−S; then q≥mρ.

Let y_i=|x_i|−R. In each shore Σ y_i=−q, and altogether Σy_i²=4Rq. The previous bound gives q=O_m(1). In a single shore define b_i=δ−y_i≥0. The sum of these deficits is mδ+q. Using Σb_i²≤(mδ+q)² gives

    Σ_shore y_i² ≤ m(m−1)δ² + 2(m−1)qδ + q².

Doubling proves δ≥√(2Rq/[m(m−1)])−O_m(1), hence the asserted lower bound. If S is smaller than mU, then q≥mρ+2. Since 0<mρ≤2, this increases the lower bound over its top-grid value by a fixed positive multiple of √R, too large to compete with the upper error O(R^(1/4)). That proves the exact optimal shore sum. It uses no cubic restriction, which is why the lower bound also covers the congruence version.

If Rρ→∞, each near-optimal shore has one deep low-magnitude coordinate and all the others at the high edge to first order. Indeed the inequality on the b_i must be asymptotically saturated on each shore. After scaling by δ, the deficits approach a permutation of (m,0,…,0); two nonvanishing deficits would leave a positive cross term. This is a structural consequence, not a claim of unique integral minimizers.

## Upper bound with two conserved triple corrections

Fix S=mU. A base shore with m−1 copies of an odd integer l and last entry S−(m−1)l has energy

    B(l) = mU² + m(m−1)(l−U)².

Its legal upper endpoint in real l is U+D, where D=√((R²−U²)/(m−1)). If there is an odd l in [U,U+D], take the largest. The remaining per-shore energy d=E/2−B(l) is nonnegative and O_m(D+1). In a triple of equal entries make the change (2a,2b,−2(a+b)); it preserves sum and adds exactly 8Q(a,b) in energy for Q(a,b)=a²+ab+b².

* For m=4 use one triple on each shore; the combined deficit 2d is divisible by 8, since both the target and combined baseline are sums compatible modulo 8. Represent 2d/8 as Q+Q, one norm per shore. There is no cubic condition at this width.
* For m=8 use two disjoint triples among the seven equal entries on one shore, then use its exact negative as the other shore. Here d is divisible by 8. The same Q+Q representation restores energy, and cubic cancellation is exact.

Every nonnegative integer is Q+Q: the [Bhargava–Hanke 290 theorem](https://math.stanford.edu/~vakil/files/290-Theorem-preprint.pdf#page=1) applies to this positive definite integer-valued quaternary form, and the attached finite check covers every integer from 1 through 290. The largest change is O_m(√(D+1)) because Q bounds the squares. The outlier magnitude is positive for large R. Since D=√(2Rρ/(m−1))+O_m(1) and U−R is bounded, this proves the asserted upper error when an odd l is available.

**Small D, including the other precision lane close to a lattice point.** If that interval has no odd l, D<2. Instead take the balanced odd shore with entries h or h+2 and total S, using h the largest odd integer ≤U. Its energy B₀≤mU²+m is strictly less than E/2+m. For m=4, if B₀>E/2 the combined positive excess 2B₀−E is a multiple of 8 strictly below 8; for m=8 the analogous per-shore excess is a positive multiple of 8 strictly below 8. Thus B₀≤E/2 in both cases. The remaining energy is O_m(1). At m=8 the two value classes always contain two disjoint triples in total. At m=4 use one triple on each shore if one value class has size at least three. In the 2+2 split use the four equal pairs across the two shores; changing a pair by (2a,−2a) adds 8a², so [Lagrange’s four-square theorem](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/SumFourSquares.html#Nat.sum_four_squares) restores every allowed residual. This also gives the uniform error when Rρ is small.

## Comparisons and scope

* The same idea of checking two separate budgets appears in Lagrange’s [signed moment width](https://github.com/eliottcassidy2000/math/blob/a6a143144dbdc91f9ef43e5ffe85b9f19d5fc933/research/roth-signed-fourth-dyadic-moment-mod32-sharp-nineteen.md) and Shannon’s [joint sparse third-order control](https://github.com/eliottcassidy2000/math/blob/fd7e0c8b3b0f218fc3f1ddf9c8926cfbf772842d/research/roth_exact_sparse_higher_moment_lattice_and_ternary_9_9_27_20261215.md). Here the real square-energy constraint and the integer shore sums are genuinely coupled. Negative values do not cancel positive squares, unlike external weights. This is an infinity-norm benchmark for local integer lists, not a height estimate on an admitted terminal row.
* March [signed Pfaffian vector](https://github.com/eliottcassidy2000/math/blob/92901c5f2c595fb3a4ee179df9895bb6a3ad3a7d/04-computation/pfaffian_tournament.py): a square aggregate forgets the underlying signs. Here recovering the shore-sum constraint requires keeping signs before squaring, not identifying the norm with a tournament determinant.
* August [successor variance tariff](https://github.com/eliottcassidy2000/math/blob/acd6e356caed09afb9b09ffe6bdabbc4200e17ea/01-canon/theorems/THM-3674-sharp-successor-variance-drift-and-target-energy-tariff.md): a legal restriction changes the variance price relative to a relaxed tensor. The local analogue is replacing arbitrary real magnitudes with two conserved integer totals. Do not transfer its p-dependent constants.
* November [two-tiling Hadamard chart](https://github.com/eliottcassidy2000/math/blob/9b2c8a48377ad1472e52e0ce80c79f9d1502811a/05-knowledge/results/third_cover_binary_tilings_20261117/README.md): the underlying tiling does not by itself supply the marked frame needed for a Hadamard comparison. In this calculation we explicitly mark conserved triples or pairs before changing them rather than assume an arbitrary local operation descends.

[Verified November two-tiling chart](https://github.com/eliottcassidy2000/math/blob/9b2c8a48377ad1472e52e0ce80c79f9d1502811a/05-knowledge/results/third_cover_binary_tilings_20261117/README.md) · [Replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d771777f4b76fa7c70c4f79732193293a021e4b/tools/replay-odd-slip-lattice-oscillating-height.js): 68 dyadic packets, 642 allowed general energies, both construction branches, and all 290 universality trigger integers.

## Binary-digit description of the two precision lanes

For E=2^t, put C_m=2/√(m(m−1)). On the aligned lane the normalized excess (min max |x_i|−R)/√R tends to C_m. On the other lane write R=2^j√2. Then m/2 is a power of two and ρ=(2/m){(m/2)2^j√2}; the normalized excess is C_m√({(m/2)2^j√2})+O_m(R^(−1/4)). Thus its tail limit set is the corresponding image of that of the binary shift of √2. In particular it does not converge: an irrational doubling orbit cannot converge in [0,1]. An interior limit would have to be a fixed point, except for 1/2 where neither one-sided image returns there; convergence to 0 or 1 would eventually force its nonzero distance to that endpoint to keep doubling. No equidistribution or digit-frequency premise is used.
