# Exact fault tolerance for determinant probes: count surviving Frobenius orbits

Build on the [clustered determinant threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c3d7936044508eb3d4797201210520a2decdbf5/sources/project11-clustered-determinant-sharp-frobenius-probe-budget.md). Keep that sector: p prime, 1≤J<p, root depth e≥1, a=eJ+1, fixed known nominal degree D divisible by p^a, and all roots in p^e times an unramified ring. The target is the short-shift scalar, not the whole polynomial. One report is the complete determinant value at one address x^h mod p^a, even when that value belongs to an extension ring. Allow u wrong reports and v known erasures.

## Exact test for any fixed bank

Delete any 2u+v reports (or all if the bank is shorter). Take the union of the distinct nonzero powered residue addresses of the survivors, including their full Frobenius orbits. The bank tolerates the stated faults **if and only if every such union contains at least J elements**.

Indeed, delete positions where clean reports differ for two products with different scalar tolls. If J addresses survive, same-precision interpolation at those addresses and at zero gives identical relevant determinants, contradicting different tolls. Thus the clean cross-toll Hamming distance is >2u+v when the test passes. Conversely choose a deletion set leaving fewer than J. Against F=1, use the sharp clustered perturbation 1+p^(a−1)Q(z), where Q has degree J, vanishes at zero and on the surviving residue orbits, and has leading coefficient one. The unramified-root construction remains valid and the toll changes from 1 to p. Their clean reports differ in at most 2u+v positions; erase up to v of these and partition the rest into two sets of at most u. This makes the same received report vector legal for both products. Repeating a residue orbit at distinct lifts is allowed, but an adversary can wipe it out by deleting every copy at once.

## Exact budget in one permitted unramified evaluation field, distinct orbits

Let f be the degree of the evaluation field and N=(p^f−1)/gcd(h,p^f−1) the order of the nonzero powered subgroup. The number of available powered orbits of length d|f is
```
(1/d) Σ_(b|d) μ(d/b) gcd(N,p^b−1).
```
This is subgroup intersection with subfields followed by Möbius inversion. Sort all orbit lengths in descending order w₁≥w₂≥⋯. If the bank must choose distinct powered orbits, the exact least number n of probes is the first with
```
Σ_(i=2u+v+1)^n w_i ≥ J.
```
If none exist, that field cannot support the request in this distinct-orbit model. The worst deletion removes the 2u+v largest chosen orbits, and the largest n available weights dominate every other n-choice coordinatewise. The determinant address itself, not just the nominal degree of the evaluation field, determines how much of this budget a query buys.

## Example at 7 with three shores and J=3

At f=1, the powered nonzero subgroup has just two elements, so even unlimited clean reports there fail. At f=2 its order is 16. Two elements are rational and the other 14 give seven distinct degree-two orbits. At f=3 its order is 114. Six elements are rational and the other 108 give 36 degree-three orbits. Thus one wrong report plus one erasure needs exactly five degree-two-field reports with distinct powered orbits, or exactly four with the degree-three field. The clean minima are respectively two and one. These sharp numbers refer to fixed banks with whole-report faults, not coordinate corruption inside an extension value or adaptive queries.
