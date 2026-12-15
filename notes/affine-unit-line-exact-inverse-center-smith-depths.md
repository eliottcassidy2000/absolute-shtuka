# An affine line of unit centers has an exact inverse Smith staircase

The [principal-unit norm register](./principal-unit-norm-exact-linear-register-and-attenuated-shear.md) reduces high-precision perturbations at marked unit centers \(x\) to the trace probes with coefficients \(x^{-1}\). The entire unit ball forces a uniform depth floor; what does a single marked affine line force? Here the answer includes an extra factorial penalty not present for repeated multiplication by one slope.

Let \(R=\mathbb Z_p\), let \(O\) be its unramified extension of degree \(d\), and let \(\beta\in O\) generate the residue extension. Fix \(t\ge1\) and the marked line \(x_a=1+ap^t\beta\) for \(a\in\mathbb Z_p\). The span of the inverse centers in \(O\) is a full \(R\)-lattice with Smith exponents
\[
             tj+v_p(j!)\qquad(0\le j<d).
\]
Moreover \(a=0,1,\ldots,d-1\) already give an \(R\)-basis of that inverse lattice.

Put \(u=p^t\beta\) and \(g(a)=(1+au)^{-1}\). Its forward differences satisfy
\[
      \Delta^j g(0)=\frac{(-1)^j j!u^j}{\prod_{i=0}^j(1+iu)}.
\]
The identity follows by induction, taking differences at a general index and combining the two fractions. Multiplication by the ambient unit \(P=\prod_{i=0}^{d-1}(1+iu)\) sends the \(j\)-th difference, for \(j<d\), to
\[
       (-1)^j j!p^{tj}\,\beta^j\prod_{i=j+1}^{d-1}(1+i p^t\beta).
\]
After removing the displayed scalar in each column, the vectors form a triangular integral basis in the ambient power basis \(1,\beta,\dots,\beta^{d-1}\), with diagonal \(1\) (absorb signs). Hence the lattice from the first \(d\) differences has exactly the displayed ordered exponents and contains \(p^{t(d-1)+v_p((d-1)!)}O\). The corresponding first \(d\) inverse centers span the same lattice by a unipotent integral difference transform. For \(j\ge d\), every higher forward difference belongs to that deepest ambient ideal. For nonnegative integer \(a\), finite Newton interpolation expresses \(g(a)\) in the same lattice; continuity, density of nonnegative integers in \(\mathbb Z_p\), and closedness of the finite-index lattice extend this to all \(a\). There is no assumption that the residue of the center labels is distinct.

## What the line detects

For arbitrary ambient perturbations \(\delta\in p^hO\) with \(2h\ge n\) and \(n>h\), compare \(N(x_a+\delta)\) and \(N(x_a)\) modulo \(p^n\). The ratio is \(1+\operatorname{Tr}(\delta x_a^{-1})\) modulo \(p^n\). The trace pairing is perfect, so the exact minimal linear register for all these norm responses, on \(\delta/p^h\), has lane lengths
\[
             (n-h-tj-v_p(j!))_+\qquad(0\le j<d).
\]
This is a register for ambient shifts around the line, not for perturbations required themselves to stay in the line. By comparison the marked repeated-slope algebra has no factorial in its exponents. For \(p=2,d=3,t=1,n=6,h=3\), the inverse-center exponents are \(0,1,3\) and the norm experiment uses lengths \(3,2,0\), totaling exactly five bits. Keeping the uncorrected power staircase instead would give \(3,2,1\).

The calculation joins two earlier mechanisms without equating their budgets: [Newton normalization with Smith stages](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), and the [filtered rank formula for marked affine grids](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2122a49611f3529cfea57dca9870229a231927e/notes/heraclitus-mixed-precision-witt-shear-grid-filtered-rank-20261215.md). Here inversion turns the linear grid into a nonlinear probe set, but the forward differences recover its exact integral span. The [marked degree cutoffs](https://github.com/eliottcassidy2000/translations/blob/4b11fa1baf5634f6a1ddf3ee62ac821738af3cb5/absolute-shtuka/witt-digit-cutoff-and-sierpinski-phase-certificates.md) suggest retaining the first visible depth in each lane, not just the final rank. This is a fixed-layout test for an étale model, not an assertion that the actual Lean box contains the line or that its norm is étale.


## Arbitrary marked subsets: replace the factorial by the actual occupancy

Let \(S\subseteq\mathbb Z_p\) be nonempty and \(r=\min(d,|S|)\), taking \(r=d\) for infinite \(S\). Choose \(a_0,\ldots,a_{r-1}\) successively in \(S\), at stage \(j\) minimizing
\[
             \nu_j=v_p\left(\prod_{i<j}(a_j-a_i)\right)
\]
among unused points, with \(\nu_0=0\). Each minimum exists since finite valuations are nonnegative integers; \(\nu_j\) is nondecreasing by the preceding minimum and the extra nonnegative factor. The exact inverse-center Smith exponents are \(tj+\nu_j\), \(0\le j<r\), and only these \(r\) marked centers are needed. Missing ambient lanes have infinite exponent.

For a proof, the divided-difference coefficient at \(a_0,\dots,a_j\) of \(g(a)\) is
\[
 D_j=\frac{(-u)^j}{\prod_{i=0}^j(1+a_i u)}.
\]
The induction subtracts adjacent divided differences and divides their difference by the difference of endpoints; alternatively expand the finite Newton identity below after multiplying by its denominator. The Newton evaluations of the first \(r\) samples express their inverse centers in the vectors \(p^{\nu_j}D_j\). The coefficient at column \(k\), row \(j\le k\), is \(p^{-\nu_j}\prod_{i<j}(a_k-a_i)\), integral by the selection minimum and a unit on the diagonal. The two spans coincide by triangular inversion. Multiplication by the ambient unit \(\prod_{i<r}(1+a_i u)\) changes those vectors to \((-1)^jp^{tj+\nu_j}\beta^j\prod_{j<i<r}(1+a_i p^t\beta)\). As before the normalized vectors extend to an integral power basis, which proves the asserted exponents. If \(|S|=r\) there are no further centers. Otherwise \(r=d\), and for an unused \(a\) the residual in the finite Newton identity is
\[
 g(a)-\sum_{j<d}D_j\prod_{i<j}(a-a_i)=
 \frac{(-u)^d\prod_{i<d}(a-a_i)}{(1+au)\prod_{i<d}(1+a_i u)}.
\]
It has valuation at least \(td+\nu_{d-1}\), by the last minimum, so it lies in the deepest ambient ideal already included in the span. All normalized Newton coefficients of \(a\) are integral as well. This proves the claim for the whole marked subset, without using any address outside it.

Consecutive addresses recover \(v_p(j!)\) because their length-\(j\) products are \(j!\) times a binomial coefficient and the next consecutive address attains equality. For an entire arithmetic progression \(a_0+p^k\mathbb Z_p\) the formula becomes \((t+k)j+v_p(j!)\). For \(S=\{0,1,2^k\}\) and \(d\ge3\) over \(\mathbb Z_2\), the depths are \(0,t,2t+k\), so the last named lane can move arbitrarily far without changing the number of addresses. This refines the [consecutive-address source slice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70c0338bcf49f24c0dbe5390212bd1ff120367b0/notes/project11-consecutive-address-slice-exact-witt-evaluation-rank.md): the result here is the inverse-center lattice for any marked subset, not the ordinary Witt-weight evaluation rank. It does not infer occupancy of the internal witness grid from availability of outer rational input addresses.
