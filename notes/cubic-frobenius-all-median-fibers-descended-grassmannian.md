# The entire cubic Frobenius median fiber is a descended subspace lattice

The [cubic rank-median theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bf1d31d5f75f2c1d2ef686f43c2fb6ffbb55f7/notes/cubic-frobenius-rank-repair-triangle.md) determines the least and greatest nearest repairs from the three pair meets and joins. In finite-dimensional linear charts the space **between** these extremes is not an arbitrary interval of equally good choices. The actual minimizers form a smaller exact lattice.

Let A,B,C be three subspaces of a finite-dimensional K-space, with the dimension rank metric. Write
```
L=(A∩B)+(B∩C)+(C∩A),
U=(A+B)∩(B+C)∩(C+A).
```
Then U/L has even dimension 2δ. The total-distance minimizers are exactly the pullbacks of D⊕D in an explicit coordinate split U/L=E⊕E, dim_K E=δ. Thus possible ranks are exactly dim L, dim L+2,…,dim U. In particular a rank exactly halfway between dim L and dim U is impossible when δ is odd.

For a Frobenius orbit A→B→C→A in a cubic extension K/k of finite fields, the **descended** minimizers are canonically an abstract copy of the subspace lattice of k^δ (coordinates require a chart choice). The number of descended minimizers of rank dim L+2i is the Gaussian binomial [δ choose i]_|k|. If δ=1 there are exactly the two extremes, no intervening repair, even though their ranks differ by two. This is a finite linear statement inside the same-prime interface, not a general extension of the fixed-locus theorem to a non-linear completion or to cross-prime comparison.

## The triangle normal form

For each P=A,B,C, let P'=(P∩U+L)/L. The three subspaces P' are pairwise complementary. For A',B', their sum is U/L because U lies on the rank-metric geodesic between A and B, so U=(U∩A)+(U∩B). For trivial intersection, lift two equal quotient representatives a∈A∩U, b∈B∩U. Write a−b=l_AB+l_AC+l_BC with the subscripts indicating their pair-meets. Then a−l_AB−l_AC=b+l_BC belongs to A∩B⊂L, so a was already in L. This proof repeats cyclically. The dimensions of all three P' are therefore equal, and each is δ.

Take the first two as axes. Since C' complements both, it is the graph of an invertible map between the axes. Use that map to identify the two copies of E so that C' is the diagonal. A candidate W minimizes iff it is on all three geodesics. It then lies between L and U, and the three split equalities descend to W/L (its intersections with P' are the images of W∩P). The first split gives W/L=D₁⊕D₂. Splitting against the diagonal and the first axis forces D₂⊂D₁; splitting against the diagonal and the second forces D₁⊂D₂. Conversely D⊕D is split along every pair. This proves the full classification, not just an extremal construction.

The defect rank also has an exact inclusion-exclusion expression. Put r_P=dim P, t_PQ=dim(P∩Q), v=dim(A+B+C), and u=dim(A∩B∩C). Then
```
δ = r_A+r_B+r_C−t_AB−t_BC−t_CA−v+u.
```
Indeed the three pair meets have total span of rank ∑t−2u: the sum of the first two meets sharing A lies inside A, so its intersection with the remaining meet is exactly the common triple meet. Duality gives dim U=2∑r−∑t−2v. The rank gap is twice the displayed defect.

## Descent of the whole fiber

In the split axes/diagonal coordinates, the induced semilinear Frobenius has to map first axis to second, second to diagonal, and diagonal to first. Thus for one semilinear bijection τ of E it is
```
F(x,y) = (−τ(y), τ(x)−τ(y)).
```
The constant two-by-two matrix on the right has order three in every characteristic and commutes with τ. Since F³=1, τ³=1. A repair D⊕D is therefore fixed exactly when τ(D)=D. By ordinary finite Galois descent for this semilinear action, E^τ is a k-vector space of dimension δ and invariant K-subspaces correspond to its k-subspaces. The rank spacing and counts follow. The construction still applies in characteristic three, where the displayed order-three matrix is unipotent; no division by three is needed.

For the [pair-rank alias over F₈](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bf1d31d5f75f2c1d2ef686f43c2fb6ffbb55f7/notes/cubic-frobenius-rank-repair-triangle.md), the line orbit lying in a plane has δ=1, while the three independent lines have δ=0. The same pair prices therefore conceal not only the greatest repair but the entire nontrivial space of repair choices. Direct sums of t copies give δ=t; counting the possible repairs now requires the genuinely joint datum.
