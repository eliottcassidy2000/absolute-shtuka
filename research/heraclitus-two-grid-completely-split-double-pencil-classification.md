# Completely split two-grid plane vanishers: exact double-pencil classification

2026-12-22. Extend [Gauss's Euclidean Hilbert–Burch ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/435b18c0c53a8987f31ebd0291e61c8fc9e97928/research/gauss-project03-two-grid-global-euclidean-hilbert-burch-ladder.md), the wrapped F27/F243 degree265/266 question, and the corrected geometric linear-factor atlas. Here the factors are all geometric lines in P²; we do NOT assume they are defined over either finite field. The theorem prices that exact sector, not arbitrary polynomial factorization.

**Result:** the smallest degree of a completely split nonzero homogeneous vanisher on PG(2,27)∪PG(2,243) is **268**. Up to scalar there are exactly **13** such degree-268 products: the union of two full pencils with their common center a point of PG(2,3). Thus no product of linear factors can realize the remaining 133+133 balanced possibility; it must contain a genuinely nonlinear factor. This by itself does not exclude that possibility.

## 1. General statement with one explicit external hypothesis

Let A=q^a<B=q^b be nonnested finite field sizes and K=q^gcd(a,b) the intersection field size. Work over their common algebraic closure. Put L=B+A−K+1. Assume every line cover of PG(2,B) with at most L **B-rational** lines contains a complete pencil, and that 2(A−K)<B. Then the minimum size of a cover of both grids by arbitrary geometric lines is exactly L; every size-L cover is the union of two full pencils centered at the same PG(2,K) point. Consequently there are K²+K+1 products up to scalar, all squarefree.

The hypothesis holds for F27/F243 by duality and [Blokhuis–Lovász–Storme–Szőnyi, On multiple blocking sets in Galois planes, Theorem 1.1(1), Adv. Geom. 7 (2007), 39–53](https://pure.tue.nl/ws/portalfiles/portal/122066758/_Advances_in_Geometry_On_multiple_blocking_sets_in_Galois_planes.pdf). Their lower bound for a nontrivial blocking set at B=p^h, odd h, under the stated t=1 inequality, forces a line whenever the size is below B+1+c_p B^(2/3), c_p=2^(-1/3) for p=2,3 and 1 otherwise. At B=243, A−K=24 is below (243²/2)^(1/3)>30, and 48<243; both required strict inequalities hold. Hence duality forces a pencil in every rational cover of size at most 268. This checks the external hypotheses rather than treating the rational line-cover threshold as automatic.

## 2. A geometric cover cannot hide a missing pencil line in off-field factors

Take a cover using d≤L distinct geometric lines. Repeated factors could be discarded, so distinctness loses no minimum. Let t be the number not B-rational. Such a line contains at most one B-point; two different B-points would determine a B-rational line. There are d−t rational lines, whose union has at most 1+(d−t)B points because each new line meets the previous union. Therefore
    B²+B+1 ≤ 1+(d−t)B+t,
so t(B−1)≤B(d−B−1), hence t≤A−K (use d≤L and A−K<B−1).
Replace each non-B-rational line by a B-line through its sole covered B-point, or any B-line if none. The resulting cover has at most d B-lines. By hypothesis it includes a complete pencil with center C∈PG(2,B). At least B+1−t of these pencil lines occur in the original cover. Thus at most d−(B+1−t)≤2(A−K) original lines lie outside that pencil. If a pencil ray through C were missing, covering its B points other than C requires at least B off-pencil lines, as each other line meets the ray at most once and the other pencil rays meet only at C. This contradicts 2(A−K)<B. The original geometric cover itself contains the full B-pencil.

## 3. Force a shared center by the intersection field

A point of PG(2,A) has a coordinate K-span of dimension 1,2,or3, independent of scaling by an A-field unit. The A- and B-fields are linearly disjoint over their intersection K (finite field degrees over K are coprime). Thus the K-coordinate rank of that point equals its coordinate rank over B. Rank3 points lie on no B-rational line; rank2 points lie on exactly one B-rational line, already K-rational (the one-dimensional relation space over K extends to B); rank1 points are precisely the K-points.

If the full B-pencil center C is not K-rational, it lies on at most one K-line: two K-lines intersect at a K-point. The pencil then covers at most K²+K+1 K-points and at most A−K additional rank2 A-points on that one line. Its full A-grid coverage is therefore at most K²+A+1. The remaining at most A−K arbitrary geometric lines cover at most (A−K)(A+1) A-points. These bounds total less than A²+A+1 by exactly (K−1)(A−K)>0. Contradiction. Thus C lies in PG(2,K).

Now among the A-points the B-pencil covers exactly the K+1 common pencil rays through C, which contain 1+(K+1)A points. The A(A−K) points left must be covered by at most A−K extra geometric lines. Any line through C other than the already used rays covers at most A of these remaining points; an A-rational line not through C meets the K+1 rays at distinct A-points and therefore covers at most A−K remaining points. A non-A-rational line contains at most one A-point. Consequently every extra line must be A-rational through C and contribute A new points, and there are exactly A−K such distinct rays available. This is the claimed unique form at each center, and gives the constructive upper bound L.

## 4. Numerical F27/F243 invoice

B=243,A=27,K=3. The 244-ray large pencil through a shared center covers 109 of the 757 small-grid points. The remaining 648 are covered at rate27 per small ray, exactly 24 further lines. Thus degree268, exactly13 choices of center. A nonshared center covers at most37 small points and the 24 arbitrary other lines add at most672, short by48. At most24 non-B-rational lines could be hidden in an arbitrary candidate with d≤268; replacing them cannot fake a missing large-grid ray because 48<243.
This certifies physical line factorization only. The lower squared degree candidates from the Euclidean Hilbert series may involve nonlinear components, and the balanced threshold remains 133 or134.

## Three separately checked archive mechanisms
- [Five-direction affine incidence rank from joint subfield](https://github.com/eliottcassidy2000/math/commit/521c5dc42cffd0131a004efa633b5c224778d96e): the actual common field is an incidence invariant; here linear disjointness classifies whether a small-grid point lies on zero, one, or many large-grid lines.
- [Eight-plane projective/equivariant small resolutions](https://github.com/eliottcassidy2000/math/commit/c31bf7f7bdde1d22999fa606e4ca1ca2b5b5d9ee): local plane choices and globally projective configurations do not coincide merely because counts match. Here replacement of an off-field line is only a relaxation, and the missing-ray argument transfers back to actual lines.
- [Prime-power saturated coset line covers and last-line obstruction](https://github.com/eliottcassidy2000/math/commit/bdfbddf7630119007bb899f1b3ca2320eb92ac4d): the actual last uncovered sites give a stricter constraint than a cheap aggregate cover. Here the hidden pencil center determines the exact deficit of the small-grid cover.

Scope: a geometric fully split polynomial classification, not a proof of arbitrary balancing, global descent, or the absolute-shtuka geometric primality axiom.
