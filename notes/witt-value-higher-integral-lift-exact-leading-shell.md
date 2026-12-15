# Exact leading shell of higher integral lifts on the Witt value carrier

This extends the [first Frobenius pulse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d71f7736fec9c9b9e9240197661be7718af9cb3/sources/project11-witt-first-frobenius-shell-exact-pulse.md) in one specific direction: compare two integral lifts with the same lower precision, without recomputing the entire base value tape. It uses the integer-evaluation ghost carrier, not invariance of the released Roth terminal spaces.

Let the p-typical Witt vector A(g) have ghosts g(Z^{p^i}) over Z_(p)[[Z]], for Z a list of named parameters. These ghosts satisfy the usual Frobenius congruences for the coefficient-identity, variable-pth-power lift. Put g' = g + p^r H, r≥1, H of parameter order at least d≥1, and write h for its degree-d part mod p. Let C_i be the constant digits of the common value g(0)=g'(0). Then:
- All reduced coordinates below index r agree identically, not merely on the first shell.
- All coordinates agree below parameter degree D=d p^r.
- At degree D the first response, in digit r, is exactly h^{p^r}. At digit i>r the response is
```
 E_i = - Σ_{j<i, C_j≠0} E_j,    E_r = h^{p^r},    E_j=0 for j<r.
```
In particular if C_r=0 the response has no later tail. If C_r≠0, the negative response persists from r+1 up to and including the first subsequent nonzero constant digit, then disappears; if there is no such digit, it persists. This includes p=2, where minus is plus.

## Proof

Over the integral ring, additivity of the ghosts and their injectivity give A(g')=A(g)+p^r A(H). Reduce coefficients to characteristic p. The [standard Witt identity p=VF](https://leanprover-community.github.io/mathlib4_docs/Mathlib/RingTheory/WittVector/Identities.html#WittVector.verschiebung_frobenius) now gives
```
 A(g') = A(g) + V^r F^r A(H)     over F_p[[Z]].
```
Here F is coordinatewise Frobenius; V shifts. The first coordinate of integral A(H) is H, and every later coordinate has parameter order ≥pd. Indeed the i-th ghost for i≥1 and every earlier power in the triangular recursion have order at least pd; dividing the resulting coefficients by p^i does not change order. Consequently the added vector has no terms below D and only one term through D, at index r.

Work modulo (Z)^(D+1). Degree D is a square-zero ideal annihilated by strictly positive degrees. Linearize Witt addition in that ideal, around the first summand's constant digits and the zero second summand. The universal differential identity for ghost i gives
```
 Σ_{j≤i} C_j^{p^(i−j)−1} E_j = input_i .
```
To obtain it differentiate the integral polynomial law first and cancel p^i *before* reducing. For j<i the multiplier is 1 at a nonzero C_j and 0 at zero; at j=i it is 1. Only input_r is nonzero. This yields the claimed recurrence and extinction. The first nonzero shell and its entry are both exact because Frobenius is injective on the associated graded polynomial ring. A direct integral replay gave 10,710 matching coefficient comparisons at primes 2, 3 and 5, with 246 nonzero output shells.

## Homogeneous fixed-value carrier: exact transverse rank

Suppose the lift is a degree-e homogeneous form evaluated on unit axes X_i=x_i(1+Z_i), i=0,…,m−1, at a fixed marked point x, m≥2. Restrict changes to p^r times a degree-e form whose expansion at x vanishes to order at least d. For 1≤d≤e, the available leading h are **exactly** the degree-d forms in the m−1 differences Z_i−Z_0. Thus the new shell in digit r has dimension binom(d+m−2,m−2) over F_p. If d>e it is zero.

To see necessity and sufficiency integrally, use the homogeneous linear coordinate basis X_0/x_0 and X_i/x_i−X_0/x_0. At x these become 1+Z_0 and Z_i−Z_0. A homogeneous form uniquely expands as a sum of homogeneous polynomials of degree j in the latter variables times (1+Z_0)^(e−j). The first nonzero j gives exactly the leading order and its homogeneous part; distinct degrees cannot cancel that leading term. Taking just j=d realizes every transverse form. Denominators are units at p, so one can clear them and rescale mod p when choosing integral lifts. In particular vanishing of a directional derivative in characteristic p is *not* a substitute for this exact projective restriction: the radial variable is absent as a polynomial, even at orders divisible by p.

## Source comparison

The [named-donor-to-integral-ghost translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/roth-named-donors-to-integral-ghost-graph.md) keeps the integral lift as part of the datum. The [fixed-axis repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97d3a7736da138f24e136d40dffc21aafc5c37b7/sources/project11-roth-prime-independent-fixed-axis-carry-repair.md) instead keeps the original form and constructs a recipe usable before choosing the Roth prime. The present comparison varies the integral form, so the dimension is not a count of independent marks available for one unchanged form. Likewise the [outer divided-jet identity](https://github.com/eliottcassidy2000/abstract-structures/blob/f520c5304bd99d2ab957ec6c452b1606902bb69b/abstract-concepts/divided-jet-composition-carry-and-outer-read.md) concerns operators within a fixed graph, not this value difference between lifts. No terminal membership, source height bound, or cross-prime comparison is claimed.
