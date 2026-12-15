# What the Ulam height law remembers: contrast covariance, not a common mode

**Scope.** A consequence of the marked Gaussian translation identity in [CP-108, §§2 and 4](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex), conditional on that identity. This is an inverse theorem at the numerical height layer, not an existence theorem for its axioms.

## Exact height observation

Use the same labelled columns, base flags and shifts as CP-108. For a centered Gaussian shift vector $G$ of covariance $\Sigma$, write $J_G$ for the height after adjoining the shift blocks, and $J$ for the base height. The source identifies each cut rank after adjoining the blocks with the expected base cut rank at the shifted arguments. Integrating gives $J_G(\beta)=\mathbb E J(\beta+G)$. In fact the positive tail is bounded by the sum of shifted column upper tails, and the negative deficit by the sum of shifted lower tails on a column basis. Their integrals are bounded by sums of first absolute score moments plus sums of $|\beta_i+G_i|$. This justifies Fubini, including when the Gaussian is singular.

Let $P=I-\mathbf1\mathbf1^T/m$ on the real space of column labels. The common-shift law $J(\beta+c\mathbf1)=J(\beta)+rc$ follows by moving the reference step (here $r$ is the column rank). Therefore pathwise
$
J(\beta+G)=J(\beta+PG)+r\overline G.
$
Since the mean of $G$ is zero, every such height depends only on $P\Sigma P$. **No independence between the common coordinate and the other coordinates is required.** This is stronger than invariance on adding an independent common block.

Conversely, one rank-one test family recovers the entire observable covariance. Use columns $v_i=1$ and zero base flags. The base height is $\max_i\beta_i$ because its rank is the indicator of $b\le\max_i\beta_i$. Keep two shifts zero and send the others to $-L$, then let $L\to\infty$. Dominated convergence follows by bounding the max between $\max(G_i,G_j)$ and $\max_k G_k$. The result, also obtainable directly from the two-column test, is
$
h_{ij}=\mathbb E\max(G_i,G_j)
      =\tfrac12\mathbb E|G_i-G_j|
      =\sqrt{D_{ij}/(2\pi)},\qquad
D_{ij}=\operatorname{Var}(G_i-G_j).
$
Thus $D_{ij}=2\pi h_{ij}^2$, including $h_{ij}=0$. The diagonal of $D$ is zero and double centering gives $P\Sigma P=-PDP/2$. Hence equal values of all labelled heights (even just this rank-one family's translated values) are **equivalent** to equal contrast covariance.

## What additional marked cuts buy

In the zero-base experiment a one-column cut at any one fixed positive threshold $a$ reads $\mathbb P(G_i\ge a)$. It determines $\Sigma_{ii}$ by strict monotonicity in standard deviation, with zero tail corresponding to zero variance. Pair heights and those $m$ marginal reads give the complete covariance:
$
\Sigma_{ij}=(\Sigma_{ii}+\Sigma_{jj}-D_{ij})/2.
$
All $m$ are necessary **within this menu** of individual variance reads supplemented by any number of heights: the kernel of double centering on symmetric matrices consists exactly of $\mathbf1 u^T+u\mathbf1^T$. Indeed $PAP=0$ says the block on $\mathbf1^\perp$ vanishes. A perturbation of this form changes diagonal $i$ by $2u_i$. If any marginal $j$ is omitted, take $u$ supported on $j$, and perturb a positive definite covariance by a sufficiently small nonzero multiple. All heights and all collected marginals stay fixed. Such positive definite matrices are genuinely attainable in the CP-108 numerical tests: a real square root supplies coefficients of independent signed single-digit paths on disjoint uniform binary blocks after normalization by $\sqrt{\log 2}$.

An explicit non-independent alias uses $G=(Z,0)$ and $G'=(2Z,Z)$ for a standard normal $Z$. Their matrices are respectively `[[1,0],[0,0]]` and `[[4,2],[2,1]]`. The difference coordinate is literally the same random variable. The second-column rank at a positive threshold is zero in the first and nonzero in the second, despite equality of every integrated height for fixed marked base data.

## Source registration and typed archive links

* [Released M17294](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M17294.lean): `w104239` is the sum of column images; `w445076` integrates its shifted rank minus the negative-side reference. The observation quotient above is about this height, using CP-108's Gaussian translation theorem, not a new Lean verification.
* [Marked transport atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-transport) distinguishes quotient and sidecar. Here the labels are column addresses, the quotient is explicitly $P\Sigma P$, and the omitted $m$-coordinate information is supplied by marked cuts, not by a better height fit.
* [Released M32461](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M32461.lean) compares actual subobjects, not merely scalar height readings. The [finite-lattice calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ac8bcd3c1f5fc97a900daf2a715b228628d0040/notes/finite-lattice-adelic-degree-and-intersection-obstruction.md) is a distinct issue: residue specialization can lose an intersection even when generic dimensions look right. Neither that defect nor transport to the Frobenius twist is determined by the contrast theorem.
* [Frobenius projected-packet translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) provides a similarly typed workflow: a projected invariant needs an extra test for lift compatibility. The marginal cuts here recover a numerical Gaussian law, **not** such a lift or a global shtuka.

Next source test: identify explicitly which marked one-column test survives a proposed comparison at each prime, before treating a matching height formula as identification of the filtered realization.
