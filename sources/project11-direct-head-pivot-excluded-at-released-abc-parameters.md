# The explicit direct-head pivot range misses every released abc parameter row

The [prime-independent head pivot test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/311ea7c9fdd4a975fdebd4ab3b3a33aaaf57c3fb/sources/project11-prime-independent-head-pivot-and-two-forced-axis-factors.md) is exact for **direct certificate-space membership** of a lifted binary form, before multiplication by a bounded weight packet. This note substitutes the actual released parameter row. Neither of its two substantive degree inequalities can hold there, for any \(j\ge2\).

Use [M09223, parameter definitions and estimate row](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M09223.lean#L26-L48). Rename its scale by \(T_0\) and its logarithmic index by \(H\):
\[
 H=4j-\lfloor j/11\rfloor-2,\quad m=2^H,\quad
 r=600j,\quad T_0=40(m+1)^2,\quad
 D=(20H+50)T_0,\quad N=2D+77T_0 .
\]
The admissibility threshold in the direct-head test is
\[
 u=\max\left(0,\left\lceil D-\frac D r-
             \left(1+\frac{m+1}{r}\right)(4m+3)\right\rceil\right).
\]
Direct membership forces the three factors \(X^u,Y^u,(X+Y)^u\), hence \(3u\le N\) and \(2u\le N-D\). These are necessary regardless of the later homogeneous degree cap \(\kappa\).

For \(j\ge2\) we have \(H\ge6,\ r\ge1200,\ D\ge170T_0\) and
\[
 \left(1+\frac{m+1}{r}\right)(4m+3)
 \le(m+2)\,4(m+1)\le 8(m+1)^2=T_0/5.
\]
Therefore \(u\ge(1199/1200)D-T_0/5\), so
\[
 3u-N\ge (399/400)D-(388/5)T_0>0,
 \qquad
 2u-(N-D)\ge(599/600)D-(387/5)T_0>0.
\]
For \(j=2\), the exact \(u\) is 28,705,786, and the respective degree deficits are 15,644,358 and 15,668,572. These comparisons use no estimates as \(p\) varies.

**Boundary.** Even the two separately forced axis factors \(X^uY^u\) by themselves exceed the direct individual-axis degree allowance \(N-D\); simply repairing the third head test at the same allowance would not be enough. This does not contradict the released existence theorem: the actual hypothesis [M41697.w838412](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41697.lean#L35-L53) places the lift in \(C\cdot W_\delta\), not directly in \(C\). A multiplier changes the degree accounting, and positive Witt coordinates matter in that product. The [three-frame donor-weight obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c826de33225798d206ffc0f427aaefda46344864/sources/project11-m66244-auxiliary-donor-weight-three-frame-obstruction.md) independently prices positive-digit weight in the upstream auxiliary polynomial \(P\). The two obstructions concern different objects and cannot be added. The remaining finite test is to find a common integral family in the **product space** at the released parameters, not to continue searching for the direct-membership pivot there.

**Concurrent stronger projection.** [The follow-up three-frame calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/51dccf6cee7f90aaf3864dc644ceaecff35127b5/sources/project11-three-framed-projections-force-all-axis-factors.md) shows all three factors, not just the first two, are also necessary in the full product space if the head projection is done *after each frame is applied*. Thus \(\delta\ge3u\) for every admitted pivot, and at the released rows every admitted pivot has degree \(>N\). This strengthens the same parameter exclusion without arguing that the full product-space membership fails.

For using the two named quotient reads after this reduction, write \(h=[XY(X+Y)]^u R\), and set \(t=Y/X\) in one arm or \(t=-(X+Y)/X\) in the other. In both coordinates the compulsory part becomes \([t(1+t)]^u\). Thus the retained quotient solves the division of \([t(1+t)]^{2\kappa+1-u}\) by the branch expression for \(R\), with modulus \(t^{3\kappa+2-u}\). The two arms have the same shortened target; the residual factor is the *only* upstream coefficient packet left to choose. At \(\deg R=0\), normalizing its scalar to \(1\) makes both arms the same explicit binomial packet, with no uniform-height problem for those coefficients. The unproved question is whether the product space admits that degree at the selected primes. The full \(t\)-adic and coefficientwise descent bounds are different constraints.
