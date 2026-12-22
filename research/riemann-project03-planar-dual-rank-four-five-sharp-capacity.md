# Sharp planar dual continuous capacities at rank four and five

**Proved** for weighted planar graphs on r+1 vertices with total nonnegative edge weight B, counting spanning trees with weighted product. In the [Euclid planar-dual construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3d56f03dade82b53a53f17a2014a0b7c4041a2/research/euclid-project03-tetrahedral-planar-dual-exact-prime-and-root-minimum.md), these are sharp continuous determinant envelopes, not arithmetic realization certificates.

* r=4: max tau=3B^4/256, uniquely the triangular bipyramid, with base weights B/12 and all six spokes B/8.
* r=5: max tau=B^5/648, uniquely the octahedron with all twelve weights B/12. Its only maximal triangulation competitor has tau<=9B^5/6250, a strict gap.

Parallel weights can be merged; loops do not enter tau. Complete a simple planar graph on 5 or 6 vertices to a maximal planar graph using weight-zero added edges. Since there is a connected positive-weight subgraph in every nonzero case, a reduced Laplacian is positive definite. log det is strictly concave in the weights: its second directional derivative is -tr((L^-1/2 H L^-1/2)^2), and the reduced Laplacian map is injective on simple-edge weights. Thus averaging automorphism orbits cannot reduce tau, and strictly improves any noninvariant optimum.

## Four

The unique 5-vertex triangulation is K5 minus an edge (nine edges). The two apices are nonadjacent. On the three base edges take weight x, six spokes weight y. Nonzero Laplacian spectrum is 3y, (3x+2y) twice, 5y. Hence tau=3y^2(3x+2y)^2=3[y(B-4y)]^2, since B=3x+6y. On 0<=y<=B/6 the unique maximum is y=B/8, x=B/12. It is strictly smaller than the complete-graph envelope B^4/80.

## Five

A six-vertex planar triangulation has 12 edges and average degree four. If all degrees >=4, every one is four, so its complement is a perfect matching: octahedron. Otherwise a degree-three vertex can be deleted, leaving a 5-vertex triangulation. All six triangular faces of K5-e are equivalent, so inserting a vertex into any yields the same stacked triangulation, K2 join P4. These exhaust all possibilities without relying on a graph census.

Octahedron edge transitivity yields equal weights. Its unweighted nonzero eigenvalues are 4 (mult 3), 6 (mult 2). Matrix-tree gives 384(B/12)^5=B^5/648.

For K2 join P4 use hub-edge weight a; weights b from hubs to path endpoints and c to path interior vertices; path outside edges d and middle edge e. Symmetry permits exactly these five variables, with cost a+4b+4c+2d+e=B.

Set S=a+b+c, D=(2b+d)(2c+d+2e)-d^2, T=4bc+2d(b+c). Hub antisymmetry has eigenvalue 2S. Path reflection-odd block has determinant D. On the three pair-constant directions, the nonzero eigenvalue product is 3T (quotient is the three-vertex weighted triangle with edges 2b,2c,d). Thus tau=SDT.

Normalize B=1. At (a,b,c,d,e)=(1/30,1/10,1/15,1/10,1/10), S=1/5, D=3/25, T=3/50. Direct derivatives give grad log(tau)=(5,20,20,10,5), exactly five times the cost vector. By strict concavity this unique stationary point is the global maximum, including boundary. tau=9/6250 < 1/648. Scaling recovers general B. Therefore the octahedron is the unique extremal graph and weighting up to relabeling.

## What this prices

At rank five, depth two needs B >= (648 p^2)^(1/5), compared with the disjoint bound B >= 5 p^(2/5); overlapping planar geometry improves the continuous budget by factor 5/648^(1/5) ≈ 1.37. The extreme determinant itself is 384 l^5 at equal integer weight l, so it cannot equal p^2 for p>3. Rank four equality likewise has integral weights x=2l,y=3l, determinant 3(24l)^4/256=3888 l^4, not a pure p-power for p>3. A p-primary channel need not require determinant exactly p^E if other primes are allowed, but these symmetric equalities do not realize a nontrivial p-primary channel at any p>3 unless p divides the common scale, which then creates multiple channels. Thus the arithmetic minimum must break this geometric equality, consonant with Cauchy's rank-seven involution obstruction. No arithmetic realization or complete/global shtuka asserted.

## Three archive transfers

- [S265 converse-dyadic electrical network](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md) maps actual tournament paths to a common Laplacian and keeps spectral and counting equalities separate. Here strict concavity of the Laplacian determinant makes orbit averaging a genuine extremal method.
- [S190 shared-ring four-color patch audit](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/session190_constructive_links_20261104/paper_patch/session190-papers-audit/PATCH_AND_SOURCE_AUDIT.md) uses exact named patch boundaries; the octahedron is explicitly a counterexample to confusing separate interiors with separate rings. Here deleting a degree-three vertex keeps the triangulated face, exhausts the alternative instead of counting abstract edge numbers.
- [THM2969 first-gap resultant norm core](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/01-canon/theorems/THM-2969-first-gap-wall-stripped-resultant-norm-core-atlas.md) distinguishes real positivity and modular prime control. Here geometric extremality alone gives no admissible p-primary Smith channel.
