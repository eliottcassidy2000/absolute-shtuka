# Finite repair, coherent descent, and dying forms in a cyclic wild tower

Euler's [two thresholds for a degree-p field](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc6c799fbb7479fbd5dcb7170fd7d8fcfe02d171/research/wild-prime-degree-descending-intermediate-fields-and-killing-carry.md) have an all-order version with a new phenomenon: every finite layer can be repaired by a finite unramified extension, even though there is no single finite repair for the tower. And even when the tower descends, finite-level forms need not survive.

Fix a local field F of residue characteristic p and an unramified extension F_h/F. Fix a continuous surjective unit character λ:O_F^×→Z_p (for odd p and F=Q_p, take p-adic logarithm on principal units divided by log(1+p), zero on the prime-to-p roots of unity). Mark the whole central target tower by the character
```
Ψ(u π^n) = λ(N_(F_h/F) u) + n z,   z ∈ Z_p.
```
Its reductions modulo p^r are surjective on units, so by local reciprocity they give actual nested totally ramified cyclic fields of degrees p^r. Over Q_p this example has conductor r+1 for a character of exact order p^r, regardless of z. Every character of order p^i in the finite extension has conductor i+1, hence its different exponent is Σ_{i=1}^r (p^i−p^{i−1})(i+1).

Put a=v_p(h), b=v_p(z), with b=∞ when z=0. A two-direction comparison first extends the target by relative degree k and then asks for a form over F_d, for d|h. At level r put t=v_p(k) and j=v_p(d). The exact test and number of forms are
```
min(r,a+t−j) ≤ min(r,b+t);
if true: p^min(r,a+t−j) distinct forms.
```
For a coherent tower the test is just a−j≤b, independent of the finite relative degree k, and the form is unique when it exists.

Consequences:

1. If b<a, all levels r≤b already descend to F. At each r>b the smallest intermediate base has degree p^(a−b), independent of r, whereas the least degree that repairs descent to F by *extending the target* is p^(r−b). There is no partial trade: any intermediate base smaller in p-adic depth than a−b still needs the full target repair p^(r−b).
2. If b≥a, the whole tower descends. For r≥a there are p^a forms at level r, but exactly p^max(a−s,0) of them extend to level r+s over F. Only one survives through all levels; looking ahead exactly a layers isolates it. For r≥a, exactly (p−1)p^(a−s−1) forms extend through s more layers but fail at the next, for 0≤s<a.
3. Over Q_7 take h=49 and z=7. The degree-seven layer descends to Q_7 without repair. At degree 7^r for r≥2, all layers descend over base degree seven, but repair over Q_7 needs relative degree 7^(r−1). No finite unramified extension of the target repairs the full tower. At z=0 and the same h, level r≥2 has 49 Q_7-forms. Seven extend one more layer, and just one extends two more.

## Proof and normalization

Use [local reciprocity and unramified unit norms](https://www.math.ucsd.edu/~csorense/teaching/math204B_W19/Milne_CFT.pdf). With the same uniformizer π, the norm from F_{hk} to F_d multiplies valuations by hk/d. The target after extension has uniformizer value kz. Surjectivity of the norm on units forces the normalized unit character on F_d to be λ∘N_(F_d/F). Finite normalization removes the unit ambiguity in characters representing a field, because their prescribed restrictions to units surject onto Z/p^r. Any field form of this central cyclic target is cyclic: a descent complement commutes with the target's deck group, so the kernel acts on the fixed field of the complement, faithfully with full degree. The infinite conclusion also follows by compatibility of the finite forms. Thus the exact equation is (hk/d)w=kz mod p^r. Its image and kernel give the criterion and the number above. Over Z_p there is no kernel, and canceling k gives the stated coherent descent test. Replacing π by πu with u a ground-field unit adds hλ(u) to z, so the obstruction and b whenever b<a are independent of that mark.

For persistence, write w_*=z/h when d=k=1 and b≥a. A level-r form differs from w_* by a multiple of p^(r−a) mod p^r. It extends through r+s precisely when its difference is a multiple of p^(r+s−a) in that same quotient (including the possibility that only zero remains). This gives the exact survival counts. With the ground uniformizer fixed, a compatible tower of forms is the inverse limit of these congruence fibers, not their separate sizes.

## Three older constructions that suggest the right observable

* [Residue-tree precision](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005): a list of occupancies misses which branches persist. Here the images of higher fibers determine the exact lifespan of a finite form.
* [Adams and smoothing precision](https://github.com/eliottcassidy2000/math/commit/6084f3b0f7c77b1e89286fcffa84c32f995aa89d): a first failing grade and its integral depth are different. Here the first failure is r=b+1 and the required repair exponent then grows at unit slope.
* [Tate thickness](https://github.com/eliottcassidy2000/math/commit/861a3a86098bfba6b85fedb22d0408bcf4baff2e): retaining the same integral extension through powers of p exposes an arbitrarily long gap that all prime-to-p data miss. Here the coefficient z lives in Z_p, not in its first residue.

These are central local field towers and actual norm comparisons, not a global construction.
