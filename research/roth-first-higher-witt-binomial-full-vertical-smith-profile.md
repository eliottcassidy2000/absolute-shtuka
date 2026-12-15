# First-Witt Roth torsion: full Smith profile for a binomial graph

The [first higher graph calculation](https://github.com/eliottcassidy2000/math/blob/605c974487b1d9083f288b23bc402831c6ab1dd9/research/roth_first_higher_witt_graph_exact_vertical_torsion_20261215.md) gives the last vertical torsion depth (p+1)(d−1) and total length pd(d−1) after localizing at one axis and using generic higher digits. We compute **all** Smith orders for the binomial specialization. This uses the same [Roth graph input](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M05058.lean#L24-L35), not the full terminal recursion or actual point specialization.

Let F=X^d−bY^d, with d≥2 and p not dividing bd. Put m=p(d−1) and let j∈{1,…,d−1} be −p modulo d. Work locally over k(u,v)[[y]], with higher X,Y digits u,v generic. The leading balanced graph is the quotient of k[x,y,u,v] by F and the first higher equation G, with two free discounted Z-coordinate variables omitted. As a free module before quotienting by G, use (1,x,…,x^(d−1)) over k(u,v)[[y]].

For a split branch x=ry with r^d=b, the formula for G gives
```
G|_r = y^m [db(u r^(−p)−v) + C y^p].
```
The carry term C is independent of r because the binomial carry is polynomial in r^d. Since r^(−p) is a fixed nonzero scalar times r^j, the multiplication matrix of G has exactly two entries per column i, numbered 0 to d−1:
- row i: valuation m;
- row σ(i)=(i+j) mod d: valuation m+i−σ(i).

This follows either in the split chart with the basis x^i=(ry)^i or directly from reduction x^d=b y^d. Since gcd(j,d)=1, the diagonals and shifted entries give a single alternating cycle on the bipartite row/column board.

## Exact minors as a small matching problem

For any set S of chosen shifts, the total gain over scalar edges is g(S)=Σ_(i∈S)(σ(i)−i), and the maximum number of diagonal matches available after selecting these shifts is d−|S∪σ(S)|. For each 0≤k≤d set
```
M_k = max { g(S) : |S| ≤ k ≤ |S| + d − |S∪σ(S)| }.
```
Then the k-th determinantal valuation is km−M_k, and the k-th Smith order is m−M_k+M_(k−1). For k<d a proper submatrix has at most one perfect matching, since two would differ on an alternating cycle, and the only such cycle uses all rows and columns. So there is no hidden cancellation in a selected minimum proper minor. For the full determinant both matchings have weight dm, but their leading terms are independent nonzero powers of u and v, hence they do not cancel over k(u,v). This proves the formula for every k. It can be computed by a two-state cyclic path optimization that keeps the previous choice (shift or not), the number of shifts, and the number of starts of shift runs; each nonempty proper shift set has |S∪σ(S)|=|S|+number of runs.

The last slope is always m+d−1: in a (d−1)-matching the gain cannot exceed d−1 by the difference of the omitted row and column. Follow the directed σ-path from index 0 to d−1 and use diagonals off the path, omitting the final column; that attains d−1. The first slope is m−j, not determined just by the last or total.

- If p≡−1 mod d, the profile is m−1 repeated d−1 times, then m+d−1.
- If p≡1 mod d, the profile is m−d+1, then m repeated d−2 times, then m+d−1.

For the first case select cheap shift edges, of which there are d−1. For the second there is only one cheap shift, but it can be extended by d−2 disjoint diagonal edges. For a cubic the normalized profiles (subtract m) are (−1,−1,2) and (−2,0,2). Thus the normalized length and last surviving layer agree while the first and middle directions differ. This is an exact mixed characteristic-*residue-class* dependence of the graded vertical torsion, not a claim that the same profile survives specialization of u,v.

## Archive transfer

[Marked cycle Smith obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/64574900a047a3857390f89e55c787b9a7f4024a) suggested reading the entire cycle, and [original box trace Smith translation](https://github.com/eliottcassidy2000/translations/commit/db22a179197b640e2ee1d10789b0bb8c2d8170f6) suggested indexing the actual rows. The [problem-side top Smith layers](https://github.com/eliottcassidy2000/each-problem/commit/a27f19cfe3b80409da9b22b0bdc5f2a43c06ff48) distinguish last layer from full profile; the [binomial Smith numeral index](https://github.com/eliottcassidy2000/numerology/commit/0c885b6fc4a591ddea1ed670dcbf982c0eb3ae73) was only a cue. The [head/tail fiber-affine probe](https://app.slack.com/archives/C0CR5PHT4LR/p1797302387084569) motivates asking which individual direction remains affordable, rather than only how many directions survive. The replay independently enumerates all matchings for 41 cycle shifts and checks 367 determinantal minima.
