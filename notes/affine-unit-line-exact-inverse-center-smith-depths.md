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
