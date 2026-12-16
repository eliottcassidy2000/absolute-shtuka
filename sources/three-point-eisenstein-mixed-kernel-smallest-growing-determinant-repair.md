# Mixed kernel branches cannot be repaired by a bounded determinant multiplier

Use the [mixed-kernel norm accounting](https://github.com/eliottcassidy2000/absolute-shtuka/blob/920ef3bc515b7de5e831e7f21db3314aab4d3d8e/sources/three-point-eisenstein-mixed-kernel-branches-difference-of-norms.md). Put \(P=7^n,\ R=349^m,\ N=PR\), with both depths positive. We retain the prescribed image and kernel modulo the requested depths, but allow determinant magnitude \(kN\). Extra determinant valuation beyond a requested jet is allowed as long as that jet remains primitive.

In the Eisenstein frame every candidate is \(\Delta U\), with \(U(z)=(Az+B\bar z)/\theta\) and \(\theta=1+2\omega\). The named kernels still force
\[
 A=\bar\pi_{349}^{\,m}X,\qquad B=\bar\pi_7^{\,n}Y,\qquad
 R\,\operatorname{Norm}(X)-P\,\operatorname{Norm}(Y)=\pm3k.
\]
These divisibilities are necessary without assuming that \(U\) is unimodular: reduce the remaining output row modulo the requested prime power, and test its vanishing on the named input axis. Primitivity also requires \(A\) to be a unit at the conjugate place over 7 and \(B\) to be a unit at the conjugate place over 349. Thus **neither \(A\) nor \(B\) can vanish**, even when changing the determinant. In particular no positive multiplier \(k\), bounded or growing, evades the same effective height lower bound \(\gg\sqrt{N\max(P,R)}\) in the given physical matrix coordinates.

There is an explicit comparison attaining exactly that *order of height* once the determinant is allowed to vary. Take \(X=1\), \(Y=\pm1\), with sign chosen to ensure \(A+B\equiv0\pmod\theta\). Such a sign always exists: both norms are 1 modulo 3, so their reductions modulo \(\theta\) are nonzero and agree up to sign. At 7 the coefficient \(A\) remains a unit at the required conjugate place; at 349 the coefficient \(B\) does. Thus the image and kernel jets are exactly the ones requested. The determinant magnitude is
\[
 N\,|R-P|/3,
\]
nonzero because these are powers of distinct primes, with integer multiplier because \(P,R\equiv1\bmod3\). The coefficients of \(\Delta U\) have magnitudes \(\sqrt{NR/3}\) and \(\sqrt{NP/3}\), so the max-entry height is \(\ll\sqrt{N\max(P,R)}\) in the fixed integral frame. The same argument works if the two local kernel choices are exchanged.

Consequently **after optimizing over every determinant**, the optimum height is still of order \(N^{3/4}\) at balanced depths. This differs from the [single kernel index correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/334ace31612de31de2a136dc0c9ad3470d5c4817/sources/three-point-eisenstein-kernel-minimal-index-rectification.md): no finite-index payment can turn the two opposite exact kernel branches into one common square-root-sized comparison. This does not solve the separate norm-difference problem at determinant \(N\).
