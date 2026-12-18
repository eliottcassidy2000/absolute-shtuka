# Moore comparison graphs for the pairwise Project Zeros gluing problem

The [pinned pairwise-filtration obstruction](./heraclitus-project-zeros-pairwise-filtration-law-gluing-obstruction.md) makes each selected pair of distinct rational lines have opposite fair signs. For a graph of requested comparisons, repairing them by one joint law with the same single-sign marginals amounts to choosing a random cut; each edge's total-variation error is its probability of being uncut. Below the graph geometry gives bounds **independent of edge-transitivity**. This is about a proposed extra gluing step, not a statement that Project Zeros assumes such a joint law.

If a degree-57 diameter-two Moore graph exists, its 3,250 line comparisons arranged with that graph have optimal uniform error ε satisfying
```
531/1235 = 0.4299595… ≤ ε ≤ arccos(8/57)/π = 0.4551769… .
```
The ordinary spectral cut bound allows 52,812.5 cut edges. An integer parity argument lowers the upper bound to **52,800**; equality would require parts of sizes 1,650 and 1,600, with every vertex crossing to respectively 32 and 33 neighbors. A balanced cut can have at most 52,758 cut edges. The existence of the graph and of the equality partition are both left open.

## The odd residual at every vertex

For a diameter-two Moore graph, [Hoffman–Singleton](https://people.orie.cornell.edu/dpw/orie6334/HoffmanS60.pdf#page=1), the adjacency identity A²=(k−1)I−A+J follows because an adjacent pair has zero common neighbors and a nonadjacent pair has one. For k=57, the eigenvalues are 57,7,−8, with the constant space the 57-eigenspace. Put M=A+8I. Then M²=15M+J. For a sign vector x let m=Σx_i, S=xᵀMx and r_i=x_i(Mx)_i. Each r_i is an odd integer (57 neighbors and an even diagonal), so
```
3250 ≤ Σ r_i² = 15S + m².
```
At the same time, M is positive semidefinite and its constant-sector contribution is 65m²/3250=m²/50. Hence m²≤50S and S≥3250/65=50. The cut size is (3250·65−S)/4, yielding 52,800. For m=0 the first inequality gives S≥3250/15, so the integer cut size is at most 52,758. Dividing the maximum cut by the 92,625 comparisons bounds average coverage for **every** joint law, and some edge has coverage at most this average.

Equality at S=50 requires m=±50 and every r_i=±1. With m=50, Σ x_i r_i=65m=3250 forces r_i=x_i at every site, hence Mx=1. Reading local degrees in this equation gives exactly the 32/33 cross degrees above; conversely such a cut attains 52,800. Attaining the displayed lower bound on uniform error additionally requires a mixture of such cuts covering every edge equally.

The same integer calculation explains why the Petersen check closes. Its corresponding M=A+2I satisfies M²=3M+J on ten vertices and still has odd r_i. The constant component gives m²≤2S and parity gives 10≤3S+m², hence S≥2 and the cut size is at most 12. In the Kneser model, the four pairs containing a fixed symbol are an independent set and cut all 12 incident edges. Permute the five symbols and complement signs fairly: each edge has error exactly 1/5. The even minimum-eigenvalue shift is essential to this parity argument; it is not being applied to degree 7 with least eigenvalue −3.

## A single explicit gluing law with uniform error

Use the orthogonal projection P onto the −8 eigenspace. It is a linear combination of I,A,J: specifically P=(7I−A+50J/3250)/15. Consequently diagonal entries are positive and constant, and adjacent off-diagonal entries are constant. The diagonal of AP=−8P gives P_ij/P_ii=−8/57 on every edge.

Project a standard real Gaussian vector by P and take the sign coordinatewise. Every marginal is fair. On each edge, the correlation of the underlying two Gaussians is −8/57, so the angle between their coefficient vectors is arccos(−8/57). Rotational symmetry of the two-dimensional Gaussian gives disagreement probability equal to that angle divided by π. Thus all edge errors are arccos(8/57)/π. This provides an actual joint distribution, not merely positive semidefiniteness of the desired pair covariance.
