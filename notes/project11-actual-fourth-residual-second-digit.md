# The actual fourth-face defect stops being a shifted norm-one quadratic

The [first residual digit](https://github.com/eliottcassidy2000/math/commit/42801a59d78f2c0887bf2db32ad2012841cf5980) is exactly a shifted quadratic. The [weighted-trace decoder](https://github.com/eliottcassidy2000/math/commit/2e9ecc354b1179392b0dfacdeb5559ae226ce71a) treats its supplied shifted-polynomial lift, without assuming that is the actual residual. In the normalized degree-60 shared donor chart the two differ at the next digit.

Keep \(Y^5-Y-1=0\) as the fixed degree-five basis generator and the actual Frobenius \(\sigma\). In the [Hensel donor chart](https://github.com/eliottcassidy2000/math/commit/330d27c9dd807d78bbc2f344258b918a14b40fe3) use \(Y'=Y+5(aY^2+tY^3+bY^4)\), with \(t\) its unique correcting digit series, and the first arm \(Xv\) normalized by constant coefficient 1 in \(v\). Translation and relative base scaling in the donor are already fixed. For address \(j=2,3\) define \(\rho_j=(\sigma^jY'-Y')/(\sigma Y'-Y')\), and set
\[
 L_j v=\omega_j\sigma^jv-v-\rho_j(w\sigma v-v),\qquad
 (\omega_2,\omega_3)=(-w,-1).
\]
The repaired face satisfies \(L_2v=0\). The **actual divided defect** is \(E=L_3v/5\).

## Exact finite result in that fixed basis

There are 125 distinct polynomials \(E\bmod25\). Only five have vanishing cubic and quartic coefficients. Even those five are **not** unit scalar multiples of \((Y+c)^2-1\) in the fixed \(Y\) basis: after making them monic, the discriminant is \(14\bmod25\), not \(4\). The norms of all 125 are \(1,6,11,16,21\) (all are 1 only after reduction mod 5). For instance at \(a=b=0\) the actual answer is
\[
 E=10+17Y+11Y^2+10Y^3+5Y^4 \pmod {25}.
\]
This does not rule out changing the coordinate \(Y\) itself; it rules out continuing the same shifted-quadratic parametrization while the frame is held fixed.

The 125 residuals have exactly three independent base-5 digits: \(a_0,b_0,b_1\), the first digit of \(a\) and the first two of \(b\). The first digit of the linear coefficient is \(2(b_0+1)\). Once \(b_0\) is read, the cubic coefficient divided by 5 is an affine bijection in \(a_0\) with slope 1, independent of \(b_1\). Once both are known, the second linear digit is an affine bijection in \(b_1\) with slope 2. Thus the linear and cubic coefficients suffice as two fixed modulo-25 scalar reads. At least two such scalar reads or three base-field reads are necessary by cardinality. These coefficients may be taken as weighted traces against the dual basis because the unramified trace form is unimodular. The only two-coordinate unweighted coefficient banks that distinguish all 125 are \((0,1)\) and \((1,3)\), counting from the constant coefficient.

## Reproducible finite proof

Enumerate \(a,b\bmod25\). For each, solve \(t\bmod25\) by testing its five candidates lifting \(2b^2\bmod5\), using the normalized rank-four linear system at precision \(5^4\). At each trial, pivot only on units, set the constant coefficient of \(v\) to 1, and check the remaining row. Exactly one trial works, as also follows from the simple root in the all-depth donor graph. The next unknown donor digits cannot affect the answer: \(Y'\) and the solved \(v\) are needed modulo \(125\), and computing the third-address equation then dividing by 5 reads \(E\bmod25\). The replay checks all 625 donor pairs, the digit decoder, all coefficient-pair banks, and the normalized discriminants. Frobenius is computed by lifting the polynomial root, not by replacing it with the formal translation \(Y\mapsto Y+1\).

See the [standalone replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fbfce773c3233f48a6f62531d9164a7d375e071/replay/degree60-actual-fourth-residual-second-digit.cjs). This is a marked residual from one reconstructed chart, not a claim about the exact formal pivots in the released Lean or the full ambient family of lifts.
