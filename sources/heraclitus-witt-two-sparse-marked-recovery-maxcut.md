# Two-sparse marked integral recovery: unit columns are cuts, coefficient 3 allows hardness

The [supplied-bank sparsity result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96d593eae5a64a3ba6bd052a3ffc3b6ab4a840df/sources/weil-witt-supplied-bank-sparsity-threshold-distinct-columns.md) finds a sharp boundary between two and three ones per column for **full-rank** integral recovery. A different boundary occurs for a **single named primitive coordinate** if coefficients need not be units. Ask whether a fixed target e_0 belongs to the integral column span after every deletion of at most f named columns. Recombination is allowed. This asks to reproduce one named top image, not to find an arbitrary rank-one split somewhere in the image.

* If every column has at most two nonzeros and they are ±1, the exact minimum deletion to lose e_0 is a rooted graph min-cut.
* With at most two nonzeros per column and entries in {0,1,2,3}, this marked-containment verification is **coNP-complete**. The supplied bank initially spans the full lattice, and after any allowed deletion the only possible obstruction is modulo 3, with no extra prime-power issue.

## The marked unit case

Make the grounded graph of the two-sparse theorem. In the surviving graph, a path from vertex 0 to ground expresses e_0 as an integral combination: work backwards from a surviving singleton, cancelling the unwanted endpoint at each edge using unit coefficients. If no path exists, the indicator of the component of vertex 0 annihilates the surviving columns modulo 2, but not e_0. Thus failure is exactly disconnection of the marked vertex, not disconnection anywhere in the graph. The smallest deletion is the cut between vertex 0 and ground.

## Reduction for positive two-sparse columns

Use the [simple Max-Cut decision problem](https://doi.org/10.1016/0304-3975(76)90059-1). Let the graph have n vertices and m edges, ask for a cut of size at least K, and assume 0≤K≤m. Use n+1 output coordinates with coordinate 0 reserved for the target. Set L=m+1 and f=nL+m−K. The supplied bank is:
```
nL+m+1 separate copies of 3e_i, for every i=0,…,n;
L copies of each e_i+e_0 and e_i+2e_0, for i=1,…,n;
one e_i+e_j for every graph edge ij.
```
The construction is polynomial in the graph size and duplicates are separate physical names. Before deletion the bank spans the whole lattice: the two columns for any variable have difference e_0, then their single combination gives e_i. After any nL+m deletions every 3e_i is still present. Hence the remaining integral lattice contains 3Z^(n+1), and membership of e_0 is exactly membership in its mod-3 span. There is no higher-power obstruction and no other bad prime.

If e_0 is lost, a linear functional x over F_3 annihilates the surviving columns and has x_0≠0. Rescale it to x_0=1. Every column on which it is nonzero must have been erased, and erasing precisely those columns suffices. For each variable label x_i∈{±1} the two groups of L checks cost exactly L erasures, while x_i=0 costs 2L. Since L>m, any zero label already exceeds f. Thus all variables are signs, and each edge contributes one erased column exactly when its endpoints have the same sign. The minimum destructive deletion size is therefore **nL+m−MaxCut(G)**. To justify the formula without the threshold premise, the best all-sign assignment costs at most nL+m, strictly smaller than any zero-label assignment. This proves the reduction. The complement has an NP certificate consisting of the erased names, using [polynomial-time Smith form](https://epubs.siam.org/doi/10.1137/0208040) for integral membership in the general supplied-bank problem, or just Gaussian elimination modulo 3 in the exhibited subclass.

The matrix is a legitimate square-zero top operator on a common model lane: send a basis of input names to these columns in the separate output summand and kill that output summand. This is a marked-span problem, not a claim that the unmarked supplied-bank threshold at three ones changes. A functional with x_0=0 might obstruct unmarked full-rank recovery sooner. The [original Lean operator realization](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L108) does not establish any of these hypothetical common integral bank presentations.
