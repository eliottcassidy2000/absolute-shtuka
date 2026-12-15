# Exact product-context trace register on an uneven Witt order

The [uniform attenuation theorem](https://github.com/eliottcassidy2000/math/blob/0f5f8a9f6fc7ea0d7aa64f3e878bedfea601713a/research/absolute_shtuka_attenuated_order_trace_product_context_smith_budget_20261215.md) prices traces on R+p^s O. The [mixed-digit inverse theorem](https://github.com/eliottcassidy2000/math/blob/dfd62bd36697995eebb0f8c22fad41f9ccc74eda/research/witt_digit_field_tower_inverse_mixed_radix_degree_20261215.md) prices interpolation on occupied prefixes. Here a nonuniform basis makes a third quantity computable: the smallest trace bank that has no product-context blindness at all.

## Setup and exact lane profile

Let R be an unramified complete DVR of residue characteristic p. Use the unramified degree-d extension O=R[θ], where θ^d=u is a unit and the defining binomial is irreducible modulo p. Assume p does not divide d. Indices are in Z/d. Choose nonnegative integers s_i with s_0=0 and s_(i+j)≤s_i+s_j, so A=⊕p^{s_i}R θ^i is an order. Denote by A_n its image in O/p^n O. A monomial mark t gives the named read Tr(θ^t x) mod p^n. Mark weights p^{b_t} are allowed, b_t≥0.

For each coordinate i put m_i=min_t(b_t+s_(-i-t)). The exact product-context register retains coordinate i to depth
```
e_i = max(0,n−s_i−m_i)
```
in its coefficient in the basis p^{s_i} θ^i. This also prices arbitrary recoding: there are exactly |R/pR|^(Σe_i) distinguishable inputs under all allowed future products.

Indeed the invisible differences form the ideal I={x∈A_n: Tr(p^{b_t}θ^t xy)=0 for every t and every y∈A_n}. Testing a single future factor is already necessary and sufficient for arbitrary products. For fixed t test y=p^{s_j}θ^j on each basis element. In the power basis trace is zero unless the exponent is a multiple of d and is then d times a power of the unit u; the first statement follows from the diagonal of the multiplication matrix. Thus each context sees exactly the complementary coefficient i=−t−j with valuation s_i+b_t+s_j. No cancellation between different i can hide it. The ideal quotient A_n/I is compositional and gives the stated profile. Empty bank has the zero register. The scalar plus equally attenuated nonconstant lanes with t=0 give depth n on the scalar and max(0,n−2s) on all others, as in the uniform case.

## Minimum number of marks for full context resolution

Let H={j:s_j=0}, a subgroup of Z/d. The weight s_i is constant on each H coset, by subadditivity in both directions using h and −h. Call a coset active if s_i<n anywhere (equivalently everywhere) on it. If there are b active cosets, the minimum number of trace marks recovering *all* of A_n from their product contexts is exactly **b**, even when one allows arbitrary weight elements λ∈O, not only powers of θ.

Upper bound: mark θ^(−i) for one representative i of each active coset (using any representative exponent mod d). Then every active lane has a complementary future basis element of valuation zero, hence m_i=0. For trace-one marks retain 1/d, and replace each other θ^t by (1+θ^t)/d: differences of the resulting reads recover the monomial marks, so the same minimum is possible in that convention.

Lower bound: the subspace of differences at ambient depth n−1 has one residue dimension per active i, for a total b|H|. At this depth only the image A mod p can multiply a difference without automatically killing it; it is the |H|-dimensional span of the powers indexed by H. One arbitrary λ can supply at most |H| independent scalar tests on this space, and r marks at most r|H|. Therefore r<b leaves a nonzero indistinguishable difference. When all cosets are active, b=d/|H|, not necessarily d or one.

Example: p=5, θ⁴=2, s=(0,1,0,1). The reduction is irreducible: no linear factors, and a hypothetical quadratic factorization (X²+aX+b)(X²−aX+c) either has a=0 and b²=2 or b=c and b²=−2, both impossible in F₅. The head subfield has index 2, and for n≥2 two marks suffice and are necessary, for instance 1 and θ. The scalar trace alone reads both even lanes to full depth but both odd lanes only to n−2. In the cubic case p=7, θ³=2 and s=(0,1,2), at n=5 the unmarked scalar trace gives lane depths (5,2,2); adding θ² gives (5,4,2); full resolution takes three marks. Direct all-state/context replay checked 3,505 combinations on three small orders (including full-mark banks and nontrivial lower subfield).

## Source and breadth boundary

- [Trace vs marked multiplication](https://github.com/eliottcassidy2000/translations/commit/660fe32beb949e95b4a32e72568e50e3f8d9b490) suggests asking for an ideal of invisible differences rather than just a kernel.
- [Complementary trace probes](https://github.com/eliottcassidy2000/abstract-structures/commit/a88e6a2d0669ae737027915f11d071b37b2c3b30) motivate retaining exactly which basis lane a context pairs with.
- [The two-trace precision tree](https://github.com/eliottcassidy2000/each-problem/commit/48fd3f2ca8f3be5cf7fa78269f546d5825bd3b5b) and [trace-return problem index](https://github.com/eliottcassidy2000/each-problem/commit/6bce0fe50739a5a14bd657fa8379d9a70a906f89) distinguish having a trace from preserving multiplication. [Numerology's one-mark split](https://github.com/eliottcassidy2000/numerology/commit/6c29e57bf7ee922381d2f11df1cf4db7a3625005) is a separate numeric occurrence, not evidence of that split for this order.

The [released scalar-descent seam](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/785fd7a2210a7948128a70d9078ca02b55a98150/Edition/P/Elimination/W/WittEliminationScalarDescent.lean) projects coefficients through a specific base-defined substitution. It does not posit arbitrary contexts in this order. The product-context closure here is proved in the proposed same-prime model, not interpreted as a cross-prime comparison or a completed absolute shtuka.
