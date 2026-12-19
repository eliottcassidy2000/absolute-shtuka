# Exact joint success with different marked residue quotients

The [shared-frame joint failure law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba34a33e82a26ed3db61e28f8ea7de0d4253b7e8/research/euler-shared-residue-reservoir-two-lift-failure.md) assumes both tests see exactly the same shared quotient. In the following linear model, two differently marked quotients require one additional invariant: the dimension of the intersection of their dual images.

Take $d$ independent uniform columns in a finite-dimensional space $V$ over $\mathbb F_q$. Test whether their images under each surjection $\pi_i:V\to Q_i$, together with $b_i$ independent uniform private columns in $Q_i$, span $Q_i$. All private columns are mutually independent and independent of the reservoir. Write $U_i=\pi_i^*(Q_i^*)$ and $J=U_1\cap U_2$, with $a_i=\dim U_i$ and $c=\dim J$. The ordered pair of success indicators depends only on $(a_1,a_2,c,d,b_1,b_2)$.

Here is an exact formula for simultaneous success. Use $\mu_j=(-1)^j q^{\binom j2}$ and Gaussian coefficients with the usual zero-outside-range convention. Sum over dimensions $j_i$ of two prospective annihilators, dimensions $u_i$ of their intersections with $J$, and their common dimension $h$. The contribution is
$$
\mu_{j_1}\mu_{j_2}q^{-d(j_1+j_2-h)-b_1j_1-b_2j_2}
{c\brack u_1}_q {u_1\brack h}_q {c-u_1\brack u_2-h}_q
q^{(u_1-h)(u_2-h)}
\prod_{i=1}^2\left[
{a_i-c\brack j_i-u_i}_q q^{(c-u_i)(j_i-u_i)}
\right].
$$
Sum only over feasible dimensions (equivalently omit terms with a zero Gaussian coefficient or with $h>\min(u_1,u_2)$).

**Proof.** For each test use the subspace-lattice identity $\mathbf 1_{K=0}=\sum_{A\le K}\mu_{\dim A}$ on its random annihilator $K\le U_i$. A fixed pair $A_1,A_2$ of dimensions $j_i$ and intersection dimension $h$ prescribes $j_1+j_2-h$ independent linear equations on every shared column and $j_i$ on each private column of test $i$. Independence gives the power of $q$ above. To count pairs, first choose $E_1=A_1\cap J$, then the $h$-space $E_1\cap E_2$, then the image of $E_2$ in $J/E_1$. Lifting that image amounts to choosing a graph into $E_1/(E_1\cap E_2)$, giving $q^{(u_1-h)(u_2-h)}$. For each $i$, lift a $(j_i-u_i)$-space of $U_i/J$ by a graph into $J/E_i$, giving the remaining factors. All intersections between the two prospective annihilators live in $J$, so no other incidence invariant enters. Individual success probabilities are the usual uniform full-rank probabilities, giving all four joint outcomes.

At $c=0$ the two tests are independent, even with the same physical columns: the combined projection to $Q_1\oplus Q_2$ is onto. In the one-dimensional case, $c$ is zero or one, and the joint failure is respectively $q^{-(2d+b_1+b_2)}$ or $q^{-(d+b_1+b_2)}$. Thus sharing input columns by itself says nothing about dependence; their dual overlap is decisive. This is an ordinary residue-vector result and does not assert a simultaneous Frobenius-equivariant gluing.
