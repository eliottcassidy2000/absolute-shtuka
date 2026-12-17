# Quadratic splitting prices the degree of the first wild return

In the [first-wild fixed-product comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03bf49d15ef564f1ad644aa0ca9df81ec512e813/sources/project11-first-wild-unramified-minimum-cubic-frobenius.md) for p≥5 and e≥1, a collision that splits over the unramified **quadratic** extension needs at least p+ceil(sqrt(p)) nonzero geometric roots. At 23 this excludes 24, 25, 26 and 27 and leaves 28 as the first open budget in this argument. The [quadratic-orbit rational-residue census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b491913e9d53a82a43f4d46ebb31309edabd4bf2/sources/project11-first-wild-fixed-unramified-orbit-rational-residue-minima.md) assumes rational normalized residues; here they may be any elements of F_(p²). No terminal Witt assertion is made.

**Proof.** The hidden first-wild coefficient is a nonzero multiple of z^p−z. Its normalized elementary symmetric coefficients e_1,…,e_(p−1) vanish mod p, and e_p does not. If the root count is p+r, its normalized residue polynomial is X^r(X^p+A)+Q(X), with A≠0 and deg Q<r. We need only consider r<ceil(sqrt(p)), so r<p.

If Q=0, the nonzero residue is a single t≠0 repeated p times. The other r normalized residues are zero, so they cannot affect the second or third moment mod p². On writing the nonzero cluster as t+pδ_i, the second moment forces Σδ_i=−t/2 mod p, and the third moment divided by p becomes −t³/2, a contradiction. Here the first-wild coefficient restrictions force both moments to vanish mod p² as in the cubic-minimum proof.

If Q≠0, remove its power X^z from the polynomial. Writing d=r−z and R=Q/X^z leaves
```
f(X)=X^d(X^p+A)+R(X),  R(0)≠0, deg R<d,
m(X)=−A−R(X)/X^d.
```
On roots of f, Frobenius is exactly the rational map m, of degree d. Every root is nonzero. The multiplicity excess of f is ≤d−1: the combination X f′−d f = X R′−d R is nonzero of degree ≤d−1, and at a root of multiplicity h it vanishes to order at least h−1. Thus there are at least (p+d)−(d−1)=p+1 distinct roots, even for a nonsquarefree reduction.

If d=1 then m is nonscalar Möbius with nonzero trace −A, and m² is not the identity in odd characteristic. If d≥2 then deg(m²)=d², so it cannot be the identity. All these ≥p+1 distinct roots lie in F_(p²) by unramified quadratic splitting and are fixed by m². A nonidentity rational self-map of P¹ of degree d² has at most d²+1 fixed points (projectivize the equation m²(X)=X). Therefore p≤d²≤r², proving the lower bound.

The proof keeps two different kinds of information: actual projective return degree controls how many sites can return in two steps, and the differentiated numerator controls how many geometric roots can pile onto one site. The return map may have higher degree even when the determinant's first detector remains quadratic: a residue outside F_p already sees z^p−z, without splitting its underlying roots.
