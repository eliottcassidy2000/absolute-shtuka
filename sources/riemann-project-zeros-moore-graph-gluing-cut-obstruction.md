# Opposite-sign filtration gluing: the Moore comparison is stricter than every cycle test

Start with [Heraclitus's three-line obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/baa95328a4c641565856ae8bcff8c132e9195df8/sources/heraclitus-project-zeros-pairwise-filtration-law-gluing-obstruction.md). Keep each marginal sign fair, and demand opposite signs along marked edges of a graph G. Put e(G)=inf of the largest equal-sign probability on any edge, over all joint couplings. This is a comparison of extra gluing data, not a statement that the original Lean proof requires it.

Every sign assignment gives a cut. Thus e(G)≥1−MaxCut(G)/|E|. If G is edge-transitive, average one largest cut over its automorphisms and mix with its complement to obtain equality.

| Marked comparison graph | Sharp joint error, or conditional lower bound |
|---|---:|
| 5-cycle | 1/5 |
| Petersen | 1/5 |
| Hoffman–Singleton | 2/7 |
| A degree-57 diameter-two Moore graph, if it exists | at least 531/1235 |

In particular **even all cycle tests together as separate marginal restrictions are not sufficient**. Give every edge failure probability 1/5 and fair marginals. On any one even cycle start with an alternating cut; on any one odd cycle of length at least five start with the average of all single-defect cuts. Mix with all-equal signs, with a fair joint complement, to reach precisely 1/5. All cycles of the Hoffman–Singleton graph pass this test separately. They cannot be glued jointly at that budget.

## A parity refinement of the spectral cut bound

Write A for the adjacency matrix and J for the all-ones matrix. Diameter two and girth five give A²+A=(d−1)I+J. For d=r²−r+1, the spectrum on the zero-sum space has just r−1 and −r, so M=A+rI is positive semidefinite, has eigenvalue λ=d+r on constants, and satisfies
`M²=(2r−1)M+J`.
Let x∈{±1}ⁿ, S=Σx, T=xᵀMx=λn−4cut(x), n=d²+1. The constant part gives T≥λS²/n.

When r is even, every coordinate of Mx is odd. Hence n≤||Mx||²=(2r−1)T+S². Combining it with S²≤nT/λ gives
`T ≥ n/(2r−1+n/λ) = n/λ`,
since λ²=(2r−1)λ+n. Equality requires |S|=n/λ and Mx=sgn(S)·1: all residual coordinates have absolute value one and the sum already saturates their aligned bound. For d=57 this gives T≥50, so MaxCut≤52,800. Equality would force an equitable 1,650/1,600 split, with cross-degrees 32/33, rather than a balanced sign eigenvector. The failure rate lower bound is (92,625−52,800)/92,625=531/1235. No existence of this graph or of such a partition is assumed.

For d=3, the same argument bounds cuts at 12; in the Petersen representation on disjoint pairs of a 5-set, the four pairs containing a fixed element form an independent side and attain 12. For d=7, positivity T≥0 bounds at 125, attained by splitting the [five pentagons and five pentagrams in the Robertson construction](https://link.springer.com/content/pdf/10.1023/A%3A1025136524481.pdf) into their two sides. Each vertex has five cross-neighbors and two on its side.

## Self-contained edge-transitivity check for the degree-seven example

Label a point (a,b) by 5a+b and a line (m,c) by 25+5m+c, with residues modulo 5. Internal point edges have fixed a and b-difference ±1. Internal line edges have fixed m and c-difference ±2. Cross-edges satisfy b=ma+c. Affine transformations (a,b)↦(a+s,b+ta+u), with the induced maps on lines, act transitively on each of the three types (edges are unordered). The following explicit permutations send the cross-edge (0,25) into the other two types. They can be checked just by applying the three stated adjacency rules to 175 edges:
```
[0,4,29,27,25,31,33,16,42,13,41,43,6,47,23,36,38,21,32,8,46,48,11,37,18,1,3,26,2,28,30,49,24,12,20,35,44,14,7,10,40,39,19,22,15,45,34,9,17,5]
[25,0,40,42,5,17,36,39,37,18,7,31,33,3,48,12,41,23,47,49,29,26,21,32,14,27,1,22,2,46,10,4,11,44,34,15,35,19,16,38,20,30,43,24,6,28,45,8,13,9]
```

This extends the graph dictionary for the [same-prime shared defect space](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7c1e37d9bdcb0419fda8587e80d07c59595eb65c/sources/project-zeros-associator-midpoint-repairs-and-invariant-subspaces.md). The graph constraint asks for a global probability law with prescribed pair responses; a spectral or parity obstruction here is not a global comparison of actual arithmetic realizations.
