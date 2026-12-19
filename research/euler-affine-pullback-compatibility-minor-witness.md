# A mixed-minor test for affine pullbacks

The [unequal-depth kernel ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/076521e4395997735820174275709c6d07f8d7b3/research/hadamard-mixed-minor-ledger-asymmetric-pullbacks.md) gives the number of homogeneous solutions. A marked nonzero report vector $b$ has an equally short **compatibility test**, even when every row has its own depth.

Let $A$ have $m$ target rows and $n$ source columns over a DVR with uniformizer $\pi$. Require $Ax\equiv b$ to row depths $h_i$. Write $H=\operatorname{diag}(\pi^{h_i})$, and let $\lambda$ be the least valuation of an $m$-minor of $[A\mid H]$. Let $\lambda_b$ be the corresponding value after appending $b$. Then
$$
\text{solvable}\ \Longleftrightarrow\ \lambda_b=\lambda,\qquad
\operatorname{ord}_{\pi}([b])=\lambda-\lambda_b.
$$
In this display the second notation means the smallest nonnegative integer $k$ such that $\pi^k b$ is solvable, not the valuation of a vector. In other words $\lambda-\lambda_b$ is the exact power needed to make an inconsistent report compatible. And when solvable, the number of solutions modulo $\pi^{\max h_i}$ is the homogeneous kernel count.

Indeed let $L=\operatorname{im}[A\mid H]$ and $L'=L+Ob$. Both are full lattices because $H$ has full rank. Smith determinants give $\operatorname{length}(L'/L)=\lambda-\lambda_b$. The quotient is cyclic with generator $[b]$, so its length is exactly the annihilating exponent. This also yields a named witness for inconsistency: a least-valuation minor of the expanded bank that uses the $b$ column, whose determinant valuation is strictly below the original minimum. For a vector report it is the *mixed* minor with $b$, not the ranks of its separate row projections, that reads this obstruction.

More generally, append multiple reports as a group. Colength differences as groups are appended measure the lengths their images contribute jointly. They do not determine how those images intersect without keeping the corresponding subset minors. This is a local DVR compatibility result, not a global comparison or Frobenius descent theorem.
