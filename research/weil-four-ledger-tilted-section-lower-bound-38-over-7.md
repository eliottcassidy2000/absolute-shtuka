# A stronger unrestricted lower bound for four bounded ledger entries

For four integer inputs in [−B,B], pack them by a positive integer weight vector, and let W(B) be the least possible maximum weight of an injective pack. The [balanced octahedral construction](https://github.com/eliottcassidy2000/math/blob/cefade40757ffd8cb5068c0c927566afa1a1a12b/research/erh-four-bounded-ledger-pack-octahedral-integer-weights.md) gives leading coefficient 152/27 and leaves the unrestricted lower coefficient 16/3. For all orientations we get the stronger finite bound
```
W(B) >= (19/28)(2B+1)^3,
liminf W(B)/B^3 > 38/7 = 5.428571...
```
The strict improvement over 38/7 is nonquantitative. The exact optimum between that and 152/27 is still undetermined.

## One small coordinate controls two incompatible bounds

Take primitive weights, sort them, and divide the first three by the largest W, giving 0<=a<=b<=c<=1. Write
```
K(a,b,c) = { (x,y,z) in [−1,1]^3 : |ax+by+cz|<=1 }.
```
The projected integer kernel has determinant W by surjectivity of the corresponding congruence modulo W. After rescaling by D=2B+1 it is interior-admissible for K: the hidden fourth coordinate of any interior relation is integral before rescaling, so all four absolute coordinates would be at most 2B. Thus W/D^3 is at least the critical determinant of K.

**Volume.** Shrinking a coefficient enlarges central-slab volume in the measure sense: the sum of the other two independent symmetric uniform entries is symmetric unimodal, and its mass in a centered interval decreases as the center moves away. Averaging over the held-out uniform entry proves monotonicity one coefficient at a time. In particular
```
vol K(a,b,c) >= vol K(a,1,1) = 6 − 2a²/3.
```
For the last identity, the section at x has area 3−(ax)^2 in the y,z square (subtract the two corner triangles). The lattice packing volume bound gives 8Δ(K)>=6−2a²/3, where Δ denotes the critical determinant.

**An inscribed octahedron.** If b+c−a<=1, the whole balanced octahedron is contained in K: among its six vertices the largest absolute dot product with (a,b,c) is b+c−a. Otherwise put
```
β = (1+a−c)/b,      γ = (a+b−1)/c,
u = (−1,1,−1),  v = (1,−β,−1),  w = (−1,−1,γ).
```
Here 0<=β<=1, −1<=γ<=1. The clip condition gives β<=1; a+b+c>=1 and a+b−1<=c give the bounds for γ. All three vectors are in K, with v,w on the negative strip face. The convex hull of their six antipodes is a linear image of the unit l1 ball with determinant factor
```
det[u,v,w] = 3 + β − γ + βγ >= 3+a².
```
Indeed β>=a and γ<=a, and the expression is nondecreasing in β and nonincreasing in γ on the indicated ranges. The determinant identity is direct; the inequalities were also checked on all 39,711 ordered triples of multiples of 1/60 in the unit interval. The balanced case has factor 4, so the same lower bound holds there.

The unit l1 ball has critical determinant 19/108, using the optimal octahedral lattice density 18/19 in [Betke–Henk](https://arxiv.org/abs/math/9909172) and its volume 4/3. Monotonicity and linear covariance of the critical determinant now give
```
8Δ(K) >= (38/27)(3+a²).
```
The maximum of the decreasing volume bound and increasing octahedral bound has its minimum at a²=6/7, where both are 38/7. This proves the stated finite bound.

## Why equality cannot be approached

At a²=6/7, in the clipped case the determinant inequality is strict if b,c are not both one. Indeed β>a there unless b=c=1, and 1+γ>0 since a+b>1. The unclipped case also has strict slack. Thus equality would have to occur at K(a,1,1) with a=sqrt(6/7); there it would force equality in the volume bound. An interior-admissible lattice of determinant vol(K)/8 would tile space by translates of K/2: the interiors are disjoint, and any open hole would have positive volume in the periodic quotient. But the facet x=1 is the square cut by −1−a<=y+z<=1−a. Its y and z ranges are both [−1,1], so its only possible symmetry center is the origin in those coordinates, which is not a center of the cut. Centrally symmetric facets are necessary for a translational tile by [McMullen](https://www.cambridge.org/core/journals/mathematika/article/abs/convex-bodies-which-tile-space-by-translation/680CCF42F8B2E8BA37009A888344E988).

The ratio simplex is compact; all K contain the same cube [−1/3,1/3]^3. Hence any hypothetical sequence of admissible lattices approaching determinant 19/28 has a subsequential limit by Mahler compactness (uniform positive shortest length, bounded determinant). The bodies vary continuously in the displayed inequalities, so a nonzero limit lattice point in the interior would give an interior point in the approximating lattices, impossible. The limit therefore attains the forbidden equality. This supplies a strictly positive but unspecified uniform gap above 19/28 for the critical determinant and the asserted liminf statement.

The atlas separates the [marked seam cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/tight-junction-skeleton-and-seam-prices.md), [joint residue precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), and [local versus joint compatibility](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/congruence-single-owner-implication-certificate.md). Correspondingly, the volume bound, the six-vertex witness, and the existence of an integral packing are distinct statements. This bounds formal coefficient encoding, not precision from a finite prime sample.
