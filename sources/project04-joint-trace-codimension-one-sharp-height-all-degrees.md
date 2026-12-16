# Project 04: sharp height of d−1 joint traces in every degree

Extend the [sharp joint trace-height result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6a4fe7d29f73aec785ed4a3d8718697317aab1b/sources/project04-joint-trace-height-sharp-fixed-polar-marks.md) beyond its \(d\ge2r\) range and cubic exceptional case. In a fixed coefficient frame in characteristic zero, for \(s\) prescribed nonzero polar marks and \(d\ge2\), the optimal worst-case coordinate height of \(d-1\) independent integral trace rows sharing the poles is
\[
\Theta_d\!\left(s^{1/(d(d-1))}\right).
\]
Each row can be taken primitive. This is for the fixed polar ledger. It does not make all spurious numerator factors fixed, and it is not a height bound on the coefficient field or its basis.

## Count short-generated hyperplanes in arbitrary dimension

For \(d=2\) this is the [one-row height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94a11f8e1461393aa123ff21eb9bce768db8a665/sources/project04-one-trace-primitive-height-with-local-marks.md). Fix \(d\ge3\), an integer \(H\), a small dimension-dependent constant \(c>0\), and \(R=\lfloor c H^{d-1}\rfloor\). There are \(\gg_d R^d\) distinct primitive normals in \([1,R]^d\); e.g. subtract the union bound for common divisors \(m\ge2\), since \(\sum_{m\ge2}m^{-d}<1\).

Choose \(\alpha\) strictly between \(1/(d-1)\) and \(1/(d-2)\), and set \(\delta=c^\alpha\). Discard normals perpendicular to any nonzero primitive integer \(u\) with \(\|u\|_\infty\le\delta H\). For a fixed \(u\), the integer hyperplane cube bound from the [marked one-trace proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94a11f8e1461393aa123ff21eb9bce768db8a665/sources/project04-one-trace-primitive-height-with-local-marks.md) costs \(O_d(R^{d-1}/\|u\|+R^{d-2})\) candidate normals. Summing over \(u\), the discarded fraction is
\[
O_d\!\left(\delta^{d-1}/c+\delta^d H^{2-d}/c^2\right).
\]
For small enough fixed \(c\) and then large \(H\), this leaves \(\gg_d R^d\) primitive normals.

For a remaining \(a\), the dot map on \([0,H]^d\) has at most \(dRH+1\) values. Some fiber has \(\gg_d 1/c\) lattice points. Its points are pairwise separated by at least \(\delta H\): a smaller difference, made primitive, would contradict the discard test. If its differences spanned at most \(d-2\) dimensions, disjoint balls of radius \(\delta H/2\) in that affine span would bound the fiber size by \(O_d(\delta^{-(d-2)})\). That is smaller than the pigeonhole lower bound because \(\alpha(d-2)<1\), by choosing \(c\) sufficiently small. Thus the fiber has \(d-1\) independent differences, each of height at most \(H\). They span \(a^\perp\); divide each by its own gcd if desired. All retained primitive positive normals give distinct hyperplanes, producing \(\gg_d H^{d(d-1)}\) available short-generated hyperplanes.

The bad rational subspace of each polar mark excludes at most one candidate hyperplane: a proper rational subspace contains a \((d-1)\)-plane only if it equals that plane. Pick \(H\) a sufficiently large multiple of \(s^{1/(d(d-1))}\), and more than \(s\) candidates exist. The chosen \(d-1\) rows in that hyperplane jointly see all polar marks.

## Matching lower bound on actual rational functions

Given any \(d-1\) independent integer rows of height \(H\), their common normal is obtained by signed maximal minors and has a nonzero primitive representative of norm \(O_d(H^{d-1})\). Assign one actual simple ground pole to each primitive normal in that range, with its leading polar vector equal to the integral normal, and pad by repeating directions if desired. There are \(O_d(H^{d(d-1)})\) marks and every candidate bank of that height misses its own normal. This gives the opposite bound on the same fixed-frame quantity.

For example in degree five the four-row exponent is \(1/20\), compared with the sharp two-row exponent \(3/10\) and one-row exponent \(4/5\). The upper proof extends the cubic fiber argument without assuming the fiber is one-dimensional when it fails; the dimension of the largest bad fiber is priced explicitly.
