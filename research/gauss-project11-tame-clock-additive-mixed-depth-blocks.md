# Tame additive packing with arbitrary subfields, weights and Witt depths

[Littlewood's additive block theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1157847b4dab10d71435c122a7b4df43bddb86ec/research/littlewood-project11-witt-additive-all-fields-all-depth-cohorts.md) combines with the [depth-one fixed-clock formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a61443e8b960771483d288947aa4d1c53fad8ff8/research/gauss-project11-witt-packed-clock-exact-additive-cost.md). Let σ be a Frobenius clock on F_Q, F_K its fixed field, n=[F_Q:F_K], and let the target F_q be fixed pointwise. For an additive invariant retraction of any weighted mix of Witt lane depths, the full-register degree is exactly

    D_invariant(F_Q → F_q) = (Q/K) · D_unrestricted(F_K → F_q)

when p∤n. The unrestricted degree on the right is Littlewood's sorted block optimum calculated separately for the depth cohorts, with the given lane and Witt digit weights. When p|n there is no additive invariant retraction. This is a result about finite polynomial point registers, not about integral descent.

## Factor through the tame fixed field

At Witt length h, the coordinatewise normalized additive trace T=n^(−1)Σ σ^j projects onto W_h(F_K). Over the finite additive group, its kernel is the image of σ−1: the inclusion is immediate, and both subgroups have the same size because the fixed group is exactly W_h(F_K) and the trace is onto. Hence every invariant additive point retraction factors uniquely through these projections, and every unrestricted additive retraction over F_K gives one upstairs. In the wild case, any such retraction would induce one on the simultaneous first-digit quotients by p. There, the image of σ−1 is the trace kernel and contains the embedded F_q in every lane, giving a contradiction.

## The exact degree multiplier at any depth

Give digit j in lane i weight w_i p^j. Put L=Q/K. The trace sum before normalization is a Witt sum of field Frobenius twists with digit exponents 1,K,…,L. Each coordinate of the Witt sum is weighted-homogeneous of digit weight p^j before substitution (and lower-digit terms under multiplication by the integer unit have weighted degree at most p^j). Consequently each T_(i,j) has weighted degree at most Lw_i p^j. Its term containing the highest digit x_(i,j) is the ordinary linear combination of the field conjugates, with coefficient n^(−1) mod p, and its leading top-digit monomial is a nonzero multiple of x_(i,j)^L. All other terms at this weighted degree use only lower digits of that lane.

Order monomials first by weighted degree and then lexicographically with higher digits before lower digits, lane by lane. The leading monomial of T_(i,j) is exactly x_(i,j)^L times its nonzero coefficient. For a reduced input polynomial over F_K, substitution of T therefore sends the leading exponent vector u to Lu. Leading monomials of distinct input monomials stay distinct and the order is preserved. These leading exponents are each <Q because u_(i,j)<K. Any field reduction of another substituted term strictly lowers its positive weighted degree, so it cannot cancel a leading term at the maximum weighted degree. This proves exact multiplication of the reduced degree by L. Apply it to every probe in the full target register and minimize over the factorizations.

Thus tame equivariance changes the field available for packing and multiplies the degree cost, but introduces no new optimization across depth cohorts. The separate [norm reduction for arbitrary nonlinear maps](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f095db901031eae88aab3c0d74e9a9fac80fa53a/research/gauss-project11-witt-norm-reduction-mixed-clocks.md) solves a different problem and can remain viable in the wild case.
