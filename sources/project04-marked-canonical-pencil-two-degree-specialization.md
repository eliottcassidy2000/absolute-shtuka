# Project 04: finite pencil module and a two-degree specialization test

In the [marked Project 04 curve model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4699fa2d2e60db2248b17452243694008639f610/sources/project04-pluricanonical-pole-divisor-exact-model.md), put M_m(B)=H⁰(X,mK−B), where B is the actual common pole divisor. The [denominator-to-field transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eca403b1dab8004234eed9d51ef8adef26b3af0f/sources/project04-marked-denominator-to-field-sharp-unmarked-transfer.md) recovers ratios. Here the stronger question is when a small marked bank recovers **all sections**, and when that bank specializes.

## A common two-section pencil controls the whole marked module

Let X be a smooth projective geometrically connected curve of genus g≥2 over an infinite field. Set kappa=2g−2 and write deg B=q kappa+r, 0≤r<kappa. Choose a basepoint-free canonical pencil s,t in H⁰(K): choose s nonzero, then t outside the finitely many vanishing subspaces at its zeros, using global generation of K. Let M(B)=⊕ M_m(B), allowing all integer degrees (sufficiently negative pieces vanish).

**M(B) is a free graded module of rank kappa over k[s,t].** The multiplicity of generators in grade m is
```
a_m = h⁰(mK−B) − 2h⁰((m−1)K−B) + h⁰((m−2)K−B).
```
The standard [basepoint-free pencil sequence](https://jvoight.github.io/articles/stacky-canonical-rings-final-fixederrata.pdf#page=20), tensored by (m−1)K−B, identifies the sole relations between s and t in degree m with M_(m−2)(B). Thus a_m is the dimension of the quotient by sM_(m−1)+tM_(m−1). Lift its bases. The lifts generate by induction, and the exact Hilbert function identity shows the free module on those lifts has precisely the target dimension in every degree. The eventual linear slope is kappa by Riemann–Roch, which is the free rank. The symbols s,t really are algebraically independent as graded elements: a homogeneous relation would make the nonconstant function t/s algebraic over the constants.

Serre duality and cancellation of the linear Riemann–Roch term give a_m(B)=a_(3−m)(−B). Hence generators can occur only from ceil(deg B/kappa) to q+3. More exactly:
* If r>0, write u=h⁰((q+1)K−B), v=h⁰(B−qK). At q+1,q+2,q+3 the multiplicities are (u,kappa−u−v,v).
* If r=0 and B is linearly equivalent to qK, the four multiplicities at q,q+1,q+2,q+3 are (1,g−2,g−2,1).
* If r=0 and B is not equivalent to qK, they are (0,g−1,g−1,0).

## An exact two-degree base-change gate over a DVR

Let X→Spec R be smooth proper with geometrically connected curve fibers over a DVR, with infinite residue field or after a finite residue extension allowing a pencil, and let B be a relative effective Cartier divisor of constant degree. A basepoint-free canonical pencil on the special fiber lifts: H⁰(omega) commutes with base change because h⁰=g on the fibers, and relative properness rules out a generic common zero when the special pencil has none.

The cutoff for marked sections is different. The exact sequence given by multiplication by a uniformizer π identifies the cokernel of reduction of M_m with the π-torsion of H¹(mK−B). Equivalently, reduction onto the special space holds iff the generic and special h⁰ agree; H⁰ over R is finite free, commutes with generic base change, and its reduction injects. All terms with m<q vanish on both fibers, while m≥q+2 have degree strictly greater than kappa, so H¹ vanishes on both fibers. Therefore **only grades q and q+1 can obstruct section base change**, and if r>0 only q+1 can. If these tests pass, every pencil quotient has constant rank and commutes with reduction (right exactness); lift quotient bases and use Nakayama degree by degree. This gives one free graded comparison module over R[s,t] and compatible free bases on both fibers. If the tests fail, identical rank and eventual field generation do not by themselves recover the missing sections. In the r>0 case a unit jump in that boundary dimension changes the three generator multiplicities by (+1,−2,+1), not by a determinant scalar.

## A physical mixed-characteristic pole mark attaining both failures

Over R=Z_7 use the smooth genus-two curve y²=x⁵−x+1, with its usual infinity point, P₀=(0,1), and P=(7, sqrt(7⁵−7+1)) with square root congruent to 1 mod 7. This is a smooth proper relative hyperelliptic model: the quintic is squarefree modulo 7, and Hensel's lemma gives the section P. With P₀⁻=(0,−1), take B=P+P₀⁻+4∞. This is the actual pole divisor, on each fiber, of
```
x² + (y+y(P))/(x−7) + (y−1)/x.
```
At the two finite poles the other terms are regular (including on the special fiber after cancellation at the conjugate points); at infinity the x² term has strictly largest pole order. The 3-canonical section x(dx/y)³ has divisor P₀+P₀⁻+4∞. Thus B is 3K on the special fiber, but differs generically by P−P₀, a nonprincipal degree-zero divisor (a principal difference of distinct points would give a degree-one map to the projective line). Here q=3,r=0. The two marked dimensions in grades (3,4) are (0,1) generically and (1,2) in the special fiber. The pencil generator profile in grades 3 through 6 changes from (0,1,1,0) to (1,0,0,1), despite constant free rank two on the individual fibers.

This specializes the geometric section model and exhibits an exact local obstruction. It neither asserts that Project 04 has a cross-characteristic comparison identifying these raw rings nor constructs Frobenius descent over Spec Z.

Archive analogies: in Frobenius branch transport a scalar trace hides different flags; affine antipodal markers keep a common comparison through a sign choice; rank-two defect trees separate common Smith offset from a marked direction. Here the missing datum is the two boundary dimensions, with a physically realized jump.
