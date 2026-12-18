# The source local-jet filtration is a valuation, with a concrete first cancellation

Source pass, 18 December 2026. The upstream
[reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md#how-the-certificate-enters)
is unchanged. This note analyzes the local-jet filtration that actually
feeds the certificate. It does not identify an absolute shtuka or
compute the dimensions of the final intersection spaces.

## Pinned source crosswalk

- [Original M01690:15–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37):
  w296434 is localJetTuple, v514491 is the parameter coordinate,
  w755000 is the normalized support lower bound, w530030 is
  vanishingConditions, and w201001 exposes all of its derivative tests.
  Compare the [renamed definitions](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/Edition/P/CoordinateModels/L/LocalJetsAndAuxiliaryPolynomialSpaces.lean#L21-L44).
- [Original M01690:83–105](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L83-L105):
  w327275 is the multiplicative vanishing bound; w584588 transports
  vanishing after one coefficient derivative.
- [Original M57832:19–23](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M57832.lean#L19-L23)
  gives sig. [Original M34780:14–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37)
  identifies the three sector changes and their inverse matrices.
  [M34780:91–109](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L91-L109)
  is a second source check: w053200 gives a lower bound on the
  parameter exponent for every evaluated coefficient derivative,
  and w846341 gives the precise normalization by p^m.

## Exact value underlying the source tests

Keep the source depth m+1 and denote its parameter coordinate z_(1,0)
by t. Put lambda=e+m+1. For a polynomial P in the two source Witt
slots, substitute the source jet plus a universal Witt probe, then
replace each probe coordinate eta_(l,j) by t^(lambda*p^j) eta_(l,j).
Call the resulting polynomial Psi_(v,e)(P). It is an algebra map:
it is the actual Witt-addition substitution underlying the coefficient
operator in [M36453:69–78](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78),
with the separate coefficient-variable scaling just described.

Say w(P)=ord_t Psi_(v,e)(P), treating all other target variables
as indeterminates. This map is injective: over the fraction field
of the jet-variable ring, t is invertible, the probe scaling is
invertible, and translation by the jet is a polynomial automorphism
with translation by its Witt negative as inverse. Consequently w
on nonzero P is a finite integer, with w(PQ)=w(P)+w(Q) and
w(P+Q)>=min(w(P),w(Q)). It extends to the fraction field by
differences. No nontrivial P is silently sent to zero.

From the coefficient expansion and source weight p^(j-m),

    w(P) = min_I [ ord_t(ev(jet)(D_I P)) + lambda * sum_(l,j) p^j I_(l,j) ].

Each summand corresponds to a distinct probe monomial, so this
minimum has no cross-probe cancellation. With nu=w/p^m, the source
condition w530030(v,e,g) is **exactly** nu(P)>=g, including the
boundary, not merely a sufficient condition. Thus the bound
w327275 is really induced by addition of exact values in one
sector, while the proof's full intersection can still involve
many sectors. To compare w053200, add the derivative's probe
weight back to each displayed support bound and take the minimum.
The new value does not replace the arithmetic work needed to
construct a polynomial satisfying those bounds.

## When the value is monomial, and the first obstruction

Assume characteristic p and 1<=e<p, the range used when the
certificate takes 1<=e<=r<p. Use source-adapted Witt coordinates
(U,V): (X,Y) in sector 0, (Y,X) in sector 1, and (X+_W Y,Y) in
sector 2. Their centers are U=z_1^e z_2 and V=z_0. The associated
change of probe coordinates respects t^(lambda*p^j) scaling by
weighted homogeneity of Witt addition. The latter is the
grading also used by the source coefficient composition.

The exact raw coordinate values are

    w(V_j)=0,
    w(U_j)=p^j*max(e-j,0).

For j<e, the normalized first term of U_j is

    binom(e,j) * z_(1,1)^(j*p^(j-1)) * z_(2,0)^(p^j),

with the first factor involving z_(1,1) read as 1 when j=0.
The same formula applies at j=e if that coordinate exists.

To see this, write z_1=[t]+Verschiebung(u), with u_0=z_(1,1).
Expand its eth power in the Witt ring. The k-th summand contains
Verschiebung(u)^k and is zero below index k, since in characteristic
p that power is V^k(F^(k-1)(u^k)) for k>=1. At index i it is
divisible by t^((e-k)p^i) after the Teichmuller multiplier and
multiplication by z_2. For j<=e all summands with k<j have strictly
higher weighted t-order at index j, even including their addition
carries (Witt sums are homogeneous for weights p^i), while the
k=j summand contributes the displayed first term. This term is
nonzero since e<p. For j>e the value zero is witnessed by putting
t=0 and specializing u to 1: multiplication by V(1)^e=p^e
gives the e-fold Verschiebung of the Frobenius of order e on z_2.
The probe has order lambda*p^i at index i, with lambda>e, so it
cannot change these first terms.

- At m=0 or 1, the normalized leading U coordinates are z_(2,0)
  and, when present, e z_(1,1) z_(2,0)^p. They and all V coordinates
  are algebraically independent. Hence the exact value is the
  monomial valuation in the displayed adapted coordinates.
- At e=1 the same holds at every depth: with t=0, the higher
  U coordinates are the successive coefficients of
  V(u F(z_2)). These are triangular in u with nonzero diagonal
  over the rational function field containing z_(2,0).
  Together with U_0's normalized residue and the V coordinates,
  they are algebraically independent.
- At m>=2 and e>=2, monomiality in this carrier fails. The
  nonzero source polynomial

      P = U_0^(p²) U_2 - [binom(e,2)/e²] U_1^(2p)

  has two terms of the same raw value (2e-2)p², but their first
  terms are equal, so w(P)>(2e-2)p². At p=5,e=2 the common raw
  weight is 50 and the coefficient ratio is 1/4 in F5.
  This is cancellation *inside the named jet*, not between
  unrelated rows or unrelated primes.

This pinpoints why the [ambient Witt block count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4919d7b8f19a552cac1c3ccbdb036a883e58f9b/sources/heraclitus-original-witt-filtered-frobenius-kernel-blocks.md)
cannot simply be carried to the certificate by counting adapted
monomials with the right individual weights. The local initial
relations have to be retained. This is an independent mathematical
reconstruction against checked declarations, not a fresh Lean build.
