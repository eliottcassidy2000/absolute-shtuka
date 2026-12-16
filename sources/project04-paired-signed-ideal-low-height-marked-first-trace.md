# Project 04: a low-height second trace with the first coordinate kept fixed

Combine the [primitive numerator obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8454cefdcc39b000a27dade0e2b92bd3b51a149e/sources/project04-finite-field-signed-ideal-primitive-obstruction.md) with the [primitive weight height bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94a11f8e1461393aa123ff21eb9bce768db8a665/sources/project04-one-trace-primitive-height-with-local-marks.md). The ground field has characteristic zero. Let \(P=(P_1,\ldots,P_d)\) be the polynomial coefficient vector after removing the actual signed scalar gcd/lcm factor. Use the original marked basis, choose a coordinate with \(P_1\ne0\), and keep its read \(e_1\) fixed. Let \(s\) be the number of distinct irreducibles dividing \(P_1\).

**Claim.** For \(d\ge3,s\ge1\), one other primitive integer weight
\[
w=(0,w_2,\ldots,w_d),\qquad \|w\|_\infty\ll_d s^{(d-2)/(d-1)},
\]
certifies the entire signed ideal together with \(e_1\). This exponent is sharp in the worst case when the first read is fixed to \(e_1\). For \(d=2\) the second coordinate read itself works, and if \(P_1\) is constant the first read suffices.

For each \(f\mid P_1\), its residue vector lies in the last \(d-1\) coordinates and is nonzero by primitivity. Apply the height theorem to those \(d-1\) dimensional bad hyperplanes. For \(f\nmid P_1\), the first read already certifies the minimal valuation. For every other \(f\) the chosen second read makes the valuation of the primitive vector zero modulo \(f\). Thus their gcd/lcm, or the corresponding pair of signed valuations of the original rational functions, is exactly the full ideal. No re-selection of the first coordinate or of its support is used.

For the lower bound use the hyperplane-cover obstruction in dimension \(d-1\), with integer normals \(v_f\) in the last \(d-1\) coordinates, and assign them distinct linear factors \(f\in k[T_1]\). Put \(P_1=\prod_f f\) and prescribe \((P_2,\ldots,P_d)\equiv v_f\bmod f\) by CRT. Since every \(v_f\ne0\), the full vector is primitive and no auxiliary factors need to be removed. All candidate second weights below the covering height fail at some factor actually dividing \(P_1\). Allowing \(w_1\ne0\) does not change this lower bound, as \(P_1\bmod f=0\) at every such factor.

On the last \(d-1\) coordinates one can also prescribe primitive projective lines at finitely many prime powers, scaling the height bound by their product as in the one-trace result. This covers local marks for the second trace **in the fixed quotient by the first**, not arbitrary desired hyperplanes in the original basis. For degree three the second-read coefficient size is of order \(\sqrt{s}\), versus \(s^{2/3}\) for compressing all poles into one read in the full space.

## Faulty reads and the signed valuation

The [fixed linear-code criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d32c7032271ca2c6c8c38d1593f47254db3f4ff6/sources/project04-denominator-trace-two-fixed-menu-budgets.md) does not change when the target is the signed ideal instead of its denominator alone. At \(f\) divide the coefficient vector by the common minimal valuation, now allowed to be positive, zero or negative; its residue is nonzero. If the probe matrix has minimum linear-code distance at least \(2t+h+1\), the \((t+1)\)-st **smallest** reported valuation is exactly that minimum, treating an identically zero report as valuation \(+\infty\). Honest traces never report below it, and enough honest traces attain it. The same single-pole indistinguishability witness gives the converse, or one may compare a constant vector \(u\) with \(fu\) instead (their content differs, with no denominators). Hence recovery of both signs does not incur a second fault budget in a fixed bank, even though a single *fault-free adaptive* trace can fail for numerator reasons.

These are exact coefficient-coordinate statements for the marked input. They neither bound the actual numerator degree, nor the basis height, nor identify a Frobenius comparison.
