# All-tail rectification: exact Newton basis and sharp observer core

18 December 2026. Extend the [four-observer one-tail theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/72c3e6f23966a679d40cbdff704ac737c69000e8/concepts/coherence-vs-cost/witt-many-box-rectification-four-observer-sharp-core.md), [translation pencil](https://github.com/eliottcassidy2000/absolute-shtuka/blob/819627320abc4c7fca6d4e6afeb8915c57e0b7ec/sources/witt-rectification-multiple-box-pencil-exact-overlap.md), and [actual Witt carry split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d46fae1d01c58dc33f9fe1e5cd4137ed66875d8b/sources/fermat-witt-three-sector-carry-splitting-pascal-rank.md). This prices simultaneous transported slot boxes, **without adding the vanishing gates**.

## 1. Model and exact theorem

Over any field K, heads x,y have weight 1, first tails A,B weight p. Consider all homogeneous degree-D polynomials with total tail degree <=d. Observer j substitutes A->A+alpha_j F(x,y), B->B+beta_j G(x,y), and requires first-slot weight in [l_j,u_j]. F,G arbitrary nonzero homogeneous head forms of ordinary degree p. Let delta_A be the largest y exponent in F and delta_B the largest x exponent in G. Assume both positive. The result is independent of all their other coefficients, even for dense overlapping supports.

For every distinct alpha define l(alpha)=max l_j among reads having that alpha; for distinct beta define u(beta)=min u_j among reads having that beta. For each a,b>=0 with a+b<=d, and i,j>=0 with i+j+p(a+b)=D, define

    r_alpha = max(0, ceil((l(alpha)-i-(p-delta_A)*a)/delta_A)),
    s_beta  = max(0, ceil((i+p*a+delta_B*b-u(beta))/delta_B)).

Then the exact dimension of the simultaneous intersection is the number of triples (i,a,b) satisfying

    sum_alpha r_alpha <= a     and     sum_beta s_beta <= b.

A named basis is obtained by replacing every counted monomial x^i y^j A^a B^b by

    x^i y^j A^(a-sum r) B^(b-sum s)
         * product_alpha (A-alpha F)^r_alpha
         * product_beta  (B-beta G)^s_beta.

If a carry has zero spill, its own directional cut is simply a single monomial-weight inequality and that side needs only the tightest endpoint. The positive-spill formula above is the interesting case. The result includes d=1, and for any field, not just characteristic zero or d<p.

## 2. Proof by the top tail layer (no generic-rank assumption)

The B shift increases (or preserves) first-slot weight, so it and its inverse preserve every lower-cut subspace. The A shift decreases (or preserves) first-slot weight, so it and its inverse preserve every upper-cut subspace. They commute. Thus the lower tests depend only on alpha, and the upper tests only on beta. This also explains exactly why independent choices of the two translation parameters do not enlarge the core.

Each displayed basis polynomial passes all cuts. In a chart with parameter alpha, exactly the designated r_alpha A-factors become pure A; the others have first-slot weight at least p-delta_A. The B-factors never have negative first-slot weight. Hence the lower cut holds. The upper proof interchanges slots. All displayed polynomials have distinct top-tail monomials, so they are independent.

For completeness, take an arbitrary common survivor P. Fix a top total tail-degree N, and a nonzero coefficient P_ab(x,y) of A^a B^b with a+b=N. At this fixed b the degree in A is at most a, and at fixed a the degree in B is at most b. Dehomogenize y=1 and write A=F(x,1)z. For the coefficient of B^b the transformed polynomial becomes Q(x,z), degree <=a in z. The coefficient of z^a has x-order

    w = i_min + (p-delta_A)*a,

where i_min is the least x exponent in P_ab. Its nonzero leading term makes Q_w(z) a degree-a polynomial. The original lower test after alpha, including the lowest x-order of F, says that in Q_w(z+alpha) every z^k with w+delta_A*k<l(alpha) has zero coefficient. Therefore Q_w(z) is divisible by

    product_alpha (z-alpha)^max(0,ceil((l(alpha)-w)/delta_A)).

Distinct scalar values are coprime factors. Its degree a bounds the sum of required root orders. This proves the first inequality for i_min and therefore every i in P_ab, as that inequality only gets easier when i grows.

Dehomogenize x=1, normalize B by G(1,y), and apply the same argument to the highest x exponent i_max. The second-slot lower cut is D-u(beta); the order of G in y is p-delta_B. The resulting condition is exactly the second displayed inequality, now for i_max and hence every smaller i. Both bounds thus hold for every monomial in this top-tail coefficient. Subtract the already constructed basis elements to kill its entire top total tail layer and iterate. This proves spanning with no assumption about dense carry coefficients, and gives a terminating exact normal form.

In particular this applies to the genuine e=2 first-tail carry split constructed in the cited note, for any number of tail factors in the two-digit carrier, provided the only conditions under comparison are transported boxes. The separate three-sector vanishing problem must still be intersected on the same vectors.

## 3. Sharp number of observer reads

Let q=|K| if finite and q=infinity otherwise. Put t=min(d+1,q). At most **2t actual observers** recover the ENTIRE intersection, independent of total homogeneous degree.

Retain t distinct alpha groups with largest maxima l(alpha) and t distinct beta groups with smallest minima u(beta), or all groups when there are fewer. Take an actual observer attaining each extreme. For a lower weight r, the forbidden coefficient in A->A+alpha F is a polynomial in alpha of degree <=d. If there are more than t excluded groups, there are already d+1 distinct retained excluded values (unless all q were retained); it must vanish identically. Otherwise every excluded group is retained. Hence all lower conditions follow. The upper argument is identical. This is an intersection statement, not only a dimension count. If the common interval is empty, two observers suffice.

The factor 2t is sharp uniformly in D. Let h=t-1, choose t distinct lambda_i, choose delta=1..p, F=x^(p-delta)y^delta, G=x^delta y^(p-delta). Set D=2hp+2, L=h(p-delta)+1, U=D-L. Use t left reads [L,D] with distinct lambda_i and t right reads [0,U] with the same scalar list. Dropping left read i admits

    y^(D-hp) * product_(j!=i)(A-lambda_j F),

which violates exactly the dropped read. Indeed only the completely shifted constant-tail coefficient has first-slot weight L-1; the other terms have weight >=L. Its constant coefficient vanishes at precisely the other t-1 left values. All right cuts pass because its highest first-slot weight <=hp<=U. The mirror polynomial with B and x proves every right read necessary. For d>=q-1 this uses h=q-1 tail factors and remains in the allowed <=d space. Thus no smaller universal core is possible.

Exact F5 checks, delta=2, using d=1,2,3:
```
d  D  [L,U]  full dim  dim after ANY one read dropped
1  12 [4,8]  11        12
2  22 [7,15] 38        39
3  32 [10,22] 90       91
```
Direct exact coefficient elimination also agrees with the core on 540 systems over F3,F5,F7 (d<=3); with the lattice-point formula on 1,200 monomial-carry systems and 1,350 dense-carry systems (d<=4), including repeated scalars, distinct carry spreads, and tight overlapping boxes. For replay enumerate monomials x^i y^j A^a B^b; expand each translated monomial by the binomial theorem, take every coefficient outside each marked interval as one row, and eliminate mod p. The independent count is the two sums of ceilings above; no rank or root search is needed.

## 4. Structural archive

- [Tournament Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/b17b69aee19508d87c76cdc4e6c140c0b6cccc81): retaining coefficients of an independence polynomial rather than one evaluation explains why distinct observer scalars matter, and why repeated values must first be coalesced. We use the elementary determinant formula, not the archive's overbroad minimum claim when evaluation at 1 is permitted.
- [Lonely Runner clearance cascade, Helly shadow](https://github.com/eliottcassidy2000/math/commit/27304c5c56c60077bf709f6da84aaad4755db701): small local intersections need not certify a full tower. Here the actual global observer number is derived from a degree bound, not borrowed from triangle transitivity.
- [Reed-Muller on the tournament tiling cube](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476): degree bounds yield exact parity tests on affine flats. Our root-bank compression is the univariate evaluation analogue; it retains the actual common vector, not a scalar count.

The next challenge is to transport these explicit Newton bases through the actual three-sector vanishing operators and second-tail interactions. No premise of the full absolute shtuka or its global product inequality follows from the box theorem.
