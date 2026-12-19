# Exact defect counts over one base edge in the prime-degree wild tube

The [prime-degree fixed-tube theorem](https://github.com/eliottcassidy2000/math/blob/6e733df161db36086fcd39b54965b271aa301b26/research/prime-degree-wild-projective-descent-break-sharp-tree-defect.md) gives the worst rank-two descent defect $t+\lfloor p/2\rfloor$ in a totally ramified cyclic extension of degree $p$, where $t$ is the lower break. It also gives a finite exact histogram per base edge. Let $q$ be the common residue-field size and count actual vertices, without quotienting by the stabilizer of the edge.

Fix one edge of the base tree. Count stable vertices whose nearest point on the subdivided base tree lies strictly inside that edge. If $z$ marks the distance to the nearest actual base vertex, the polynomial is
$$
\left(\sum_{a=1}^{p-1} z^{\min(a,p-a)}\right)
\left(1+(q-1)\sum_{b=1}^{t}q^{b-1}z^b\right).
$$
Thus there are exactly $(p-1)q^t$ such vertices. For odd $p$ the maximum defect occurs at $2(q-1)q^{t-1}$ of them; for $p=2$ it occurs at $(q-1)q^{t-1}$. The histogram is per edge, not a distribution on all local lattices.

Indeed at the interior vertex $a$ of the subdivision there are two directions in the base subtree, hence $q-1$ off-subtree directions in the $(q+1)$-regular extension tree. At depth $b\ge1$ there are $(q-1)q^{b-1}$ vertices projecting to it, and the fixed-tube theorem keeps exactly the depths $b\le t$. At depth zero there is one vertex. The distance to an actual base vertex is the off-subtree depth plus the smaller distance to the two endpoints of the subdivided edge. All other base vertices are farther away. The base endpoints themselves have no off-subtree branches, since both trees have valency $q+1$ there and the extension is totally ramified. This makes the subdivision edge and branch depth independent under the finite uniform count. Conditional on the chosen edge, the branch depth has CDF $\Pr(B\le b)=q^{b-t}$ for $0\le b\le t$.

This describes pointwise rank-two descent after fixing one generic rational frame, not the norm condition for a prescribed label swap or any cross-prime compatibility.
