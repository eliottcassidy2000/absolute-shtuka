# Exact scalar-jet collisions for reduced degrees 3 and 4

In the marked characteristic-zero scalar model, with algebraically closed constants, let the two possible reduced degrees be 3 and 4, so the corresponding hidden indices are d/3 and d/4 at a moving degree d divisible by 12. The [general z-derivative bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/edb566658da129b6e4b898b19b309a9fcbf3e2a5/sources/project04-nested-hidden-index-jets-and-z-derivative.md) caps total agreement thickness at five. The exact nonempty schedules with collisions are the subprofiles of **(4), (3,2), and (2,1,1)**. In particular (3,2) is the only total-five collision, and four ordinary fibers distinguish the indices. Thicknesses here are at distinct finite base points.

## Necessity

Agreement of the characteristic powers is equivalent to P^4≡Q^3 modulo the prescribed base factors, with P cubic and Q quartic. For total thickness H≥4 their leading nontrivial coefficients enforce a common affine centroid. Depress both and write P=z³+A z+B with deg A≤2, deg B≤3. The polynomial part of the unique monic cube root of P^4 at z-infinity is
```
 T=z⁴+(4/3)A z²+(4/3)B z+(2/9)A².
```
The next two coefficients, at z^(-1) and z^(-2), are (4/9)AB and (2/81)(9B²−2A³). Thus the jet product divides both AB and 9B²−2A³. At every marked point, P and Q specialize to powers of a common linear polynomial by coprimality of 3,4, and depression makes it z. Hence B vanishes there. B is not identically zero, as otherwise P is reducible. This rules out four ordinary points.

If H=5, the degree bound on every coefficient forces Q=T identically. Therefore A cannot be zero identically, since that would make T divisible by z. Each marked point must also be a root of A, so there are at most two. At a point of thickness h, let a,b be the orders of A,B. If a=1 and h≥4, then a+b≥h forces b≥3, but 9B²−2A³ has order three, a contradiction. Hence a thickness-four point requires a≥2 and cannot have a second point. Finally for h=5 at one point, a≥2 and a+b≥5 force a=2,b=3 by the global degree bounds. Then A and B are pure powers of the local coordinate of degrees two and three, and dividing P by its cube after substituting z=(t−a₀)w makes P split over the constant field. Thus (5) is impossible. The only remaining H=5 partition is (3,2). For H≤4 only (1,1,1,1) is excluded, and all others are covered by the constructions below.

## Three actual collisions

All degree bounds are preserved under affine changes of base point.

**(3,2):** Put A=t(t−1), B=t²(t−1), Q=T. Both negative Laurent coefficients above vanish to the required orders, as do all further ones: at t=0 every monomial of weighted degree at least five in A,B has order at least three (weights 2,3; orders 1,2); at t=1 every such monomial has at least two factors. Substitute z=tw and s=(t−1)/t. The cubic becomes w³+s(w+1) after removing t³, irreducible because it is primitive and linear in s. The quartic becomes
```
 w⁴+(4/3)s(w²+w)+(2/9)s².
```
As a quadratic in s its discriminant is (8/9)w²(w²+4w+2), not a square. It is primitive and therefore irreducible over the rational base as well.

**(4):** Put A=B=t² and Q=T+t⁴. All discarded terms have order at least four because they contain at least two factors of A,B. The cubic has one Newton slope of denominator three at t=0. Under z=tw and s=1/t, the quartic after removing t⁴ is w⁴+(4/3)w²+(4/3)sw+2/9+1, primitive and linear in s, so irreducible.

**(2,1,1):** At any three distinct points a,b,c put A=0, B=(t−a)(t−b)(t−c), and Q=T+(t−a)B. The discarded terms are multiples of B² and match the marked jets. The cubic is Eisenstein at b, and the quartic is likewise Eisenstein there. The geometric scalar powers follow by normalization of the plane images and covers of the prescribed hidden degrees, as in the linked exact incomparable case.

Consequently with f=e+2t whole-report faults and k=N−f>0, avoid the three collision profiles in every k-subset. For k=1 the exact cost is 5N. For k=2 it is min(1+4(N−1), 3N): the larger of the two smallest thicknesses must be at least four or both must be at least three. For k=3 the three smallest must sum to at least five. The exact cost is **2N−1**, attained by (1,2,2,…,2). For k≥4 all lengths one suffice. This concerns the scalar observer model, not the complete marked section ring.
