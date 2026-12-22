# The first wrapped Frobenius band is a second Euclidean incidence staircase

2026-12-22. Continue [the exact plane no-wrap principal band and balanced threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f06c81dd8f0e0c8e4da5c0459bf28c59efe97e5/research/nemenyi-project03-two-frobenius-plane-balanced-degree-principal-band.md). Resolve its first wrapped case: for P²(F8)∪P²(F32), the sharp balanced product-failure degree is **20**, not 19. The total-degree threshold is 37. The missing degree38 band is still principal, despite the first wrapping collisions. More generally the first nonprincipal degree is governed by the SECOND remainder of the Euclidean algorithm on the Frobenius field exponents, unless the two-coordinate pencil enters sooner.

Let Q=q^a, R=q^b, a not dividing b, s=b mod a, g=gcd(a,b). Suppose s>g (otherwise the preceding theorem already suffices). Set
    r=q^s−1, t=(Q−1) mod r=q^(a mod s)−1>0,
    D=R+r+2, L=R+Q−q^g+1,
    T0=R+Q+1−r, T1=T0+t.
For every d<min(L,T0+r−t), the dimension of simultaneous vanishers on the plane is
    C(d−D+2,2)_+ + C(d−T1+2,2)_+,
where C(k+2,2)_+ means that binomial coefficient for k≥0 and zero for k<0. In particular it is principal through d<min(L,T1), and if T1<L then precisely ONE new independent form beyond the Δ multiples appears at T1. This sharpens the previous balanced lower bound by replacing T with min(L,T1). Scope: early wrapped band, not the whole homogeneous ideal or a proof of Project03 geometric primality.

## 1. Contract the first residue lattice before identifying wrapped addresses
Use the two-sided projective-reduction incidence graph of the pinned proof. For d<L, support sizes one and two cannot contribute cycles, so examine support3. Peel R-vertices of degree one. Write h=d−R−2. Every remaining R-fiber has three lifts y+(R−1)e_i with y a weak composition of h. Its unreduced second address z=y+r e_i has total h+r. First do NOT reduce mod Q−1: use a distinct vertex for each actual z. This raw graph splits into connected components indexed by the three literal residues y mod r. In each, after subtracting remainders and dividing by r, it is the composition incidence graph between consecutive triangular layers. From the previous proof its cycle rank sums to C(h−r+2,2)_+ = C(d−D+2,2)_+.

Only now identify Q address vertices which agree mod Q−1. If h+r<Q−1, none do, which is the old no-wrap band. When h+r≥Q−1, set u=h+r−(Q−1)=d−T0. Since d<L we have u≤r−q^g−1<r. Also h<Q−1, and h+r<2(Q−1). Each identification is exactly a triple of old Q-address vertices
    z_i=w+(Q−1)e_i, i=1,2,3,
where w ranges over all weak compositions of u. Indeed all three actual vertices are present (take y=z_i−r e_i); no other old address has the same residue because total degree is fixed and u<Q−1. Distinct triples have disjoint old vertices.

Implement each identification by adding a fresh star center w and three edges to the z_i, then contracting those three edges. These stars are disjoint trees, so contracting preserves cycle rank. Contract a spanning tree in each connected component of the RAW graph, retaining its old cycle loops. Each new star w now joins the three old residue labels
    w+t e_i (mod r).
Remaining isolated old components do not affect the added cycle count. This is the promised second Euclidean remainder, with no heuristic wrap approximation.

## 2. Second simple band
Suppose u+t<r (the stated degree range). Now those residue labels are literal w+t e_i without wrapping. All three are distinct since t>0. As in the first layer, divide by t after grouping the common vector of coordinate residues mod t. Each component is another triangular composition incidence graph, now starting at total u. The extra cycle rank is therefore exactly C(u−t+2,2)_+.

This proves the dimension formula. In particular at the first wrapping degree T0, u=0 and the newly identified three vertices lie in three DIFFERENT components (because t≠0): the identification connects but creates no new cycle. More generally u<t cannot add a cycle. At u=t, the three elementary source marks are connected in a subdivided triangle, one extra cycle. Since t<r/2, u=t is indeed in the stated simple second band. The structure mirrors the first six-cycle but on the remainder of the old remainder. The next wrapped layer, at u+t≥r, is the appropriate setting for a further Euclidean recursion; no assertion about it is made here.

## 3. Exact balance for F8/F32
q=2,a=3,b=5, r=3,t=1, D=37,L=39,T0=38,T1=39. At d=38, the dimension remains 3, exactly the linear multiples of Δ. Therefore all vanishers of degree≤38 are multiples of the determinant. Its irreducible residual is degree R+q^s−q^(2g)−q^g=30 by the [Borges–Fukasawa classical theorem](https://arxiv.org/abs/1807.11663). Two factors of degrees ≤19 have total≤38 and cannot contain that degree30 factor; so no balanced failure lower than20. The projective-line union polynomial of degree39 splits into 19 and20 linear factors, neither vanishing on the union individually. Thus 20 is exact (distinct from total37 or first determinant's factor split30). 

## 4. Exact checks
Independent incidence-union replay extending to degrees T1−1,T1,T1+1, restricted to below L for comparison to the new second-band law, gives:
|Q/R|D|T0|T1|L|extra cycles at T1−1,T1,T1+1 (when <L)|
|---|---:|---:|---:|---:|---|
|8/32|37|38|39|39|0,–,–|
|16/128|137|138|139|143|0,1,3|
|32/128|133|158|159|159|0,–,–|
|32/256|265|282|285|287|0,1,3|
|32/512|529|530|531|543|0,1,3|
|64/1024|1041|1074|1077|1085|0,1,3|
|27/243|253|263|265|268|0,1,3|

At T1−1 the rank is still exactly the principal dimension; at T1 in all cases in the band the new dimension is exactly one. The formula can be independently replayed using the earlier cycleRank routine restricted to support3 and compare to the sum of the two triangular counts; when T1+1 reaches a further wrap level the observed count is not proof beyond the stated condition. All entries listed here match their applicable predicted band.

## Three archival mechanisms
- [December binomial Roth Euclidean Smith law](https://github.com/eliottcassidy2000/math/commit/2ef16e8bc8e09dfd52c39bbf8576324cff5b3c38) contracts the nonwrapping pivot block before computing the residual shift modulo its previous step. The present calculation is a graph cycle-space analogue: contracting the actual residue components changes the step from r to t exactly.
- [December wrapped Pascal carry overlap](https://github.com/eliottcassidy2000/math/commit/4f6f4e9c4c54f4b864a5aaec0e8c9d160854ceff) separates the nearest unwrapped image from true additional images. Here the three coincident Q-addresses are explicit distinct physical monomials, and the first wrap has no cycle precisely because their raw components differ.
- [June Farey/Sylvester existence climb and recursive obstruction ledger](https://github.com/eliottcassidy2000/math/commit/bfa0ce1c90195f7563df782015fbe726ad223af0) distinguishes recursion on true remainders from an unjustified greedy threshold. The second remainder is literal in this Frobenius problem, while further recursion needs its own proof.

The result concerns finite geometric sampling; the arbitrary-polynomial geometric primality axiom used in original Project03 remains indispensable.
