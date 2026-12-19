# Successive Smith defects of the Frobenius orbit sum can only shrink

The [orbit-sum rank cutoff](https://github.com/eliottcassidy2000/math/blob/dc857e80e6b6790fc99b6458ab8dca963ab287bc/research/marked-projective-descent-all-ranks-exact-orbit-sum-smith-defect.md) bounds how many conjugates are needed in rank $r$. It also gives a stronger one-step estimate for the **whole** optimum vector, using the *positive* elementary divisors of the first enlargement, rather than just its largest divisor.

In the unramified local model let $L$ be the rationalizing lattice, $\sigma$ the semilinear Frobenius, $S_j=L+\sigma L+\cdots+\sigma^jL$, and $Q_j=S_j/S_{j-1}$ for $j\ge1$. There is a semilinear surjection
$$
Q_j\twoheadrightarrow Q_{j+1},\qquad [x]\mapsto [\sigma x].
$$
Indeed $\sigma S_{j-1}\subseteq S_j$, and $S_{j+1}=L+\sigma S_j$ with $L\subseteq S_j$. Thus every sorted Smith vector of a successive enlargement is coordinatewise at most the previous one. In particular its length, exponent and minimal number of generators cannot increase.

Write $\alpha$ for the decreasing exponent vector of $Q_1$, zero padded, and $\beta$ for the optimum vector of $S/L$ from the full orbit sum. If the hull closes in $k$ new observations, then for every $t\ge1$
$$
\sum_{i=1}^t\beta_i\le
\sum_{j=1}^k\sum_{i=1}^t\alpha_i(Q_j)
\le k\sum_{i=1}^t\alpha_i .
$$
For the first inequality choose a submodule of $S/L$ given by its largest $t$ cyclic factors. Intersect it with the hull filtration. Each filtration quotient embeds in $Q_j$ and needs at most $t$ generators, since it is a quotient of a submodule of a $t$-generated torsion module over a DVR. Its length is bounded by the sum of the top $t$ exponents of $Q_j$: the embedding forces the sorted exponents to be no larger coordinatewise. Taking lengths gives the inequality. The second follows from the successive surjections (reduce over the uniformizer filtration to compare Smith exponents).

Thus the minimum determinant depth is at most $k\,\operatorname{length}(Q_1)$, which can be much smaller than multiplying the maximum one-step defect by the ambient rank. The factor $k$ cannot be improved for length alone: in the [Vandermonde residue-line example](https://github.com/eliottcassidy2000/math/blob/dc857e80e6b6790fc99b6458ab8dca963ab287bc/research/marked-projective-descent-all-ranks-exact-orbit-sum-smith-defect.md#at-most-r-successive-conjugates-are-needed-regardless-of-extension-degree), each new independent conjugate adds length one until $k=r-1$, so the determinant bound is attained. The inequalities do not reconstruct the optimum vector from one-step spectra; they are bounds for ordinary unramified local descent.
