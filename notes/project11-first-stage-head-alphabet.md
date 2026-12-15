# A common Project 11 menu at depth one, and an all-depth first-stage control

This is a source-level finite reduction, not the sampled-rule estimate. In [M56484](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M56484.lean#L78-L101) the first previous null space is zero. The support weights in [M36453](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M36453.lean) give weight p^(j+1−n) to digit j for depth n. The lift [M58801](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M58801.lean) maps x_i to X_(i,0)^(p^(n−1)); its weight is one.

## Full first stage with relations, at depth one

At depth n=1 all variables have weight one, and the zeroth coordinate of any Witt substitution is ordinary polynomial substitution. Thus over every residue field the relation image is the span of the ordinary products ρ^a for 1≤|a|≤k. The factor at each marked place f is u_f^g_f without modification; the integer Witt point reduces to z mod p. Use one common menu of integer columns: for each f list (u_f^g_f) x^b and ρ^a x^b, |b|≤k, 1≤|a|≤k. For each f keep its membership coefficients separately and enforce equality to the same G in the two upper cuts. G is indexed by ordinary x exponents with |a|≤k and τ·a≤γ. All comparisons use integer coefficient extraction, hence the first-stage presentation is literally reduction of one integer matrix. A uniform ambient column-output menu is |a|≤k²+k under the degree and exponent bounds in M56484 (for k≥1). No Frobenius completion or discrete logarithm is needed for this case.

This addresses the menu existence hypothesis in the [sharp precision guard](https://github.com/eliottcassidy2000/math/blob/75f0eb82f59902d3482119780b24d4cc1f2cddaf/research/project11-sharp-precision-guard-marked-kernel.md) at n=1. It supplies neither uniform control of the sharp guard as the input varies nor the local hypotheses for prime selection.

## All depths, first stage without relation rows

Put m=p^(n−1) and write T_i=X_(i,0)^m. Over the field K of characteristic p the Witt-coordinate ring is free over K[T] with the monomial basis in which the zeroth-digit exponents are <m and all higher-digit exponents are arbitrary. Call a basis monomial b a sector; weight of b times a polynomial in T is the sector's weight plus the polynomial's ordinary weight. Both the total and τ-weight bounds behave this way. Every U_f is the same ordinary polynomial u_f^g_f evaluated in T, so multiplication by it is sector diagonal. At first stage with no relation rows, the exact sector condition on G=b H(T) is therefore:

* H lies in every principal ideal (u_f^g_f) in K[T];
* deg H≤k−wt(b), and deg_τ H≤γ−wt_τ(b).

The multiplier bound is redundant: dividing H by a nonzero U_f reduces total degree by deg U_f≥0. Zero factors force zero output. No interchange of factors between fields is assumed; the intersection is evaluated separately in each field. If all τ≥0, each sector's H is also allowed in sector 1. Every sector evaluates at the integer point as b(z_Witt) times H(z mod p); here T_i(z_Witt) equals z_i mod p because the zeroth coordinate lies in F_p. Therefore the entire first-stage vanishing test is equivalent to the sector-1 test. The latter uses exactly the same integer menu as depth one, without relation rows. This is a simultaneous exact compression of the *test*, not of the full subspace dimension or arbitrary marked transports.

## The first obstruction to carrying the simplification further

A general relation row need not live in K[T]. For n=2 and ρ=x+y, the second Witt coordinate is

    X₁+Y₁− Σ_{a=1}^{p−1} (binom(p,a)/p) X₀^a Y₀^(p−a)  mod p.

It belongs to the relation menu at weight one, because X₀ and Y₀ have weight 1/p. Every displayed binomial coefficient divided by p is nonzero mod p. Thus already a single linear relation row couples the unit-basis sector at higher digits to p−1 distinct head residue sectors. Independent sectorwise rank gluing would discard exactly that mixed row. A route past this test must retain the row as a single Witt addition relation; the finite projector/guard results do not give a prime-independent support for those term lists. The example says nothing about whether compression by a symbolic carry presentation can succeed.

The archive's [retained mixed trace](https://github.com/eliottcassidy2000/math/blob/622d9d0e5fe9819fd4b07bbdf5debf6f64eb1bbb/research/marked-smith-polynomial-probe-degree-sharp-obstruction.md) is a conceptual parallel: a low-degree scalar probe can miss a relation surviving in the full marked comparison. Here the actual coefficient support identifies the first such carry.
