# Shifted Roth Smith profiles from homogeneous Euclidean degrees

The [axis-shifted Roth board](https://github.com/eliottcassidy2000/math/blob/0f59610351eee594268f8d3e12a98b876ec8e6ec/research/heraclitus_roth_axis_monomial_shifts_smith_cycle_interleaving_20261215.md) evaluates its proper minors by alternating matchings. The [weighted Euclidean reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78910916cbd808da101db2a780d7a09e29946e15/notes/roth-binomial-vertical-smith-weighted-euclidean-specializations.md) holds for two ordinary binomials. There is a direct formula for the shifted board as well, even though after factoring the common axis power its second polynomial need not have a constant term. In fact the formula holds for any two homogeneous monic-in-x polynomials over the coefficient field.

## Homogeneous Euclidean theorem

Let K be a field, R=K[[y]], and let f,g∈K[t] be monic of degrees D>J≥0. Write fᵗ(x,y)=y^D f(x/y) and gᵗ(x,y)=y^J g(x/y), the polynomials obtained by homogenization. We seek the Smith orders over R of multiplication by gᵗ on R[x]/fᵗ. Let

    n_0=D > n_1=J > … > n_r

be the degrees of the nonzero Euclidean remainders of (f,g), including f and g and ending with the degree of their gcd. Then there are, for each 0≤i<r,

    n_i−n_(i+1) copies of the order D+J−n_i−n_(i+1),

and n_r infinite orders. In particular degree zero of the gcd means no free lane. A uniform scalar y^h shifts all finite orders by h.

Proof. The cokernel is R[x]/(fᵗ,gᵗ). Write f=qg+ℓr₀ with r₀ monic of degree s<J and ℓ a nonzero scalar (use no remainder term when r₀=0). Upon homogenizing, the remainder becomes ℓ y^(D−s)r₀ᵗ. Modulo gᵗ the first relation is exactly this remainder, since the homogenized quotient copies only nonnegative powers of y. This gives a J-by-J multiplication presentation of the same cokernel, padded by D−J unit slots in the old presentation. If the remainder vanishes, the J slots are all free. Otherwise the common axis power D−s shifts every order in the smaller presentation. At the i-th recursion the accumulated shift telescopes to (n₀−n₂)+…+(n_(i−1)−n_(i+1))=D+J−n_i−n_(i+1). No diagonalization or matching-sign hypothesis is needed.

## Return to the named shifted cycle

In the cited strict binomial branches, x^d=b y^d, let the two actual row shifts be r₀ and r₁ in [0,d−1], and m the common depth. The matrix is multiplication by

    A y^(m−r₀)x^r₀ + B y^(m−r₁)x^r₁,

with coefficients in the generic donor field K. Put J=max(r₀,r₁), t=min(r₀,r₁). Factor y^(m−J) and the nonzero leading scalar. Apply the theorem to f=x^d−b and g=x^J−c x^t with c the induced unit in K. Each finite normalized order, after subtracting m, is now d−n_i−n_(i+1) with its prescribed multiplicity. This is the degree sequence of a single ordinary univariate Euclidean run, not a search across minors.

In the degree-five illustration at p=11 take the donor ratio so the scalar c=2. The X-shift gives g=x−2 and degrees (5,1,0), hence (−1,−1,−1,−1,4). The Y-shift gives g=x^4−2 and degrees (5,4,1,0), hence (−4,0,0,0,4). Both agree with the on-axis calculation. If a chosen donor specialization instead makes the univariate gcd nonconstant, the very same rule reports its degree as the number of free directions in this homogeneous branch model. This does not account for a nonhomogeneous deformation that lifts the free directions to finite orders.

An independent finite check compared 1,662 Smith orders from Euclid (216 coprime-shift boards with nonzero full determinant over F₁₀₁, degrees at most ten) against a row-mask matching computation. The proof handles longer or multiple cycles as long as the stated homogeneous model applies. The [named-marks atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) separates determinant order from the individual marked layers; the [weighted staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) separates homogeneity from unrestricted polynomial deletion. This reduction is a local invariant calculation: it does not show that the actual selector gives these donor ratios or that a class survives both terminal stages.
