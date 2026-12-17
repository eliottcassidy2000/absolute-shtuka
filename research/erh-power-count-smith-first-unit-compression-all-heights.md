# First-unit compression for the integral power-count bank

The [triangular count transformation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/research/erh-nonabelian-exponent-square-cube-power-bank-smith.md) writes the exact-order power count matrix of any finite p-group of order N and exponent p^a as the integer Smith-equivalent direct sum N ⊕ f(J), where J is the size-a nilpotent shift. In the coefficient list of f, the constant term x>0 counts elements of maximal order, and coefficient j counts elements of order at least p^(a−j). Neither the transformation nor the following compression assumes commutativity.

Fix an auxiliary prime ell, possibly different from p. Let c be the minimum ell-valuation of the coefficients of f, and let k be the **first index** attaining that minimum. Write F=f/ell^c and L=a(v_ell(x)−c)+1. There are exactly a−k ell-Smith valuations of f(J) equal to c. To get the remaining k, carry out a degree-k computation over S=Z/ell^L:

* Factor F(t) as q(t)v(t) modulo t^a, where q is monic of degree k, q=t^k modulo ell, and v has unit constant term.
* Compute multiplication by t^a in the free rank-k algebra S[t]/(q), using the usual power basis.
* Take its k local Smith valuations and add c to each. Adjoin v_ell(N) for the total column before the final local sort.

This is an exact compression at every height. In the first-nonconstant-unit case k=1 there is no remaining matrix problem: the valuations contributed by the tail are a−1 copies of c and one copy of c+a(v_ell(x)−c).

## Finite construction of q and why no precision is lost

Work over S[t]/(t^a). Modulo ell, write F=t^k u, where u(0) is a unit. Start with q=t^k and v=u. Suppose qv matches F modulo ell^j. In the next digit, let E=(F−qv)/ell^j modulo ell. Choose the degree-<k polynomial A congruent to E/u modulo t^k. Then E−uA is divisible by t^k; use its quotient by t^k as B, truncated at degree a−k−1. Update q to q+ell^j A and v to v+ell^j B. To the next digit the equality holds because the correction is ell^j(uA+t^k B). This induction never changes the monic leading term of q or the unit property of v.

Multiplication by v on S[t]/(t^a) is unimodular. The cokernel of multiplication by F is therefore

    S[t]/(t^a,F) = S[t]/(t^a,q).

The right side is the cokernel of t^a acting on S[t]/(q). The latter algebra is free of rank k by monicity. Modulo ell that action is zero, since q=t^k and k<a. The original size-a action consequently has exactly a−k zero valuations, and the remaining finite valuations are recovered by the smaller presentation. The unscaled determinant of multiplication by F is F(0)^a, so every local valuation is less than L; passage to S loses none. Multiplying an integral matrix by ell^c adds c to its valuations. In the scalar case q=t+b, v_ell(b)=v_ell(F(0)) because F(0)=b v(0) in S, and t^a acts by (−b)^a.

## Examples and scope

For G=C_(2^a)^2 × C_(2^(a−1)) with a≥2, the first two reversed tails are x=2^(3a−3)(4−1) and y=2^(3a−6)(32−1) (at a=2 the second tail is N−1). At ell=3, x has valuation one while y is a unit. Thus the entire 3-primary factor of the raw count lattice is a *single* cyclic factor of size 3^a, with no other nonunit 3-factor. The same computation works for any group with one first-nonconstant unit after dividing out the content, even when the p-primary computation remains high-dimensional.

This complements local sorting in a Sylow tensor product: first compress each finite group bank separately at the auxiliary primes, then sort their products by prime valuations. It concerns exact finite count lattices, not Hecke zero orders or recognition from a finite prime sample.
