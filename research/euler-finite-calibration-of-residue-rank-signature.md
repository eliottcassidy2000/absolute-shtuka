# Finite calibration of a shared-column rank signature

The [complete rank signature](https://github.com/eliottcassidy2000/math/blob/fa979df822a0cffec7c9f067eb470ced1b2fab01/research/residue-quotient-arrangement-complete-rank-signature.md) gives joint lift success for every shared and private bank size. Its converse can be made finite and triangular: with relation dimension bounded by $e$, it is enough to vary public bank size $d$ over $0,\ldots,e$, and each private bank over just $1+\min(e,a_i)$ consecutive sizes. No limit as the private banks grow is needed. The same grid reconstructs the whole signature by finite differences in a polynomial basis.

Write $a_i$ for the marked quotient dimensions and $\rho_i=\min(e,a_i)$. At shared size $d$ choose private sizes $b_i=a_i-d+j_i$ for $0\le j_i\le \rho_i$ if $d\le a_i$, and $b_i=j_i$ otherwise. Let $z_i=q^{-b_i}$. In the joint success polynomial divide out the known common factor
$$
\prod_i\prod_{h=\rho_i}^{a_i-1}(1-q^{h-d}z_i).
$$
At every calibration point this factor is nonzero, since $d+b_i\ge a_i$. The remaining polynomial has degree at most $\rho_i$ in $z_i$: its separated basis in each coordinate is
$$
z_i^r\prod_{h=r}^{\rho_i-1}(1-q^{h-d}z_i),\qquad 0\le r\le \rho_i.
$$
The degree bound uses $\dim\alpha_i(T)\le e$ for every relation subspace $T$. Recover this polynomial by ordinary interpolation on the finite tensor grid. Its coefficients in the displayed basis are recovered by increasing powers of $z_i$, since the basis is triangular with diagonal one.

For each multi-index of projected ranks, divide its coefficient at shared size $d$ by the known nonzero Möbius and $q$ factors. The remaining value is
$$
F_{\boldsymbol r}(d)=\sum_{t=0}^{e}N(t;\boldsymbol r)\prod_{j<t}(q^d-q^j).
$$
Now the evaluation at $d$ annihilates every term with $t>d$. Its diagonal at $t=d$ is nonzero, so forward substitution recovers $N(d;\boldsymbol r)$ exactly. The $d=0$ row is known without querying: $N(0;\boldsymbol 0)=1$ and all other $N(0;\boldsymbol r)=0$. Thus at most $e\prod_i(1+\rho_i)$ exact probabilities are needed. This is a sufficient probe budget, not a lower bound on the number of probes. It recovers the full bulk success law and hence its marginals; it need not recover the underlying arrangement up to isomorphism. No claim is made about Frobenius descent.
