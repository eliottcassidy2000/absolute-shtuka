# Parallel intercepts repair two triples, but longer clocks need not glue three

This answers the [one relative intercept digit question](https://app.slack.com/archives/C0CR5PHT4LR/p1797324806367119) and the [projected slope question](https://app.slack.com/archives/C0CR5PHT4LR/p1797324806018519). Use the [linked mixed triples model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/59f88955da770852eb5c7089f23f6e9da39aae96), \(p\ge5\), modulo \(p^2\). For each distinct marked triple \(I\), let \(T_I=\sum m_j S^{-j}=\delta^2 U_I\), (\(\delta=S-1\)), where the three weights eliminate the independent seed. Put \(f_I=D U_I/U_I\), \(D=S\,d/dS\). In the common line frame the projected equation, after division by \(U_I\), is
\[
 \delta^2 c_I+y\delta^2\ell-f_I\,\delta^2\ell=d_I+\lambda\delta P.
 \tag{1}
\]
Here \(P=((y+1)^p-y^p-1)/p\bmod p\), \(\lambda\ne0\) is the residue slope in normalized eigenline units, and \(d_I=C_I/U_I(1)\) is the normalized scalar carry. Formula (1) follows from \(U_I^{-1} y U_I=y-f_I\). Products of operators in this note act on the argument to their right; the \(y\) outside an operator is field multiplication.

## Original clock: one scalar-shaped intercept difference suffices

In the original degree-\(p\) coordinate, a single triple gives exactly the same allowable slope locus for every choice of labels: the coefficient of \(y^{p-1}\) in \(\ell\) must be \(-\lambda/2\). Indeed the coefficient of \(y^{p-2}\) in \(y\delta^2\ell\) is twice that leading coefficient, whereas the corresponding coefficient of \(\lambda\delta P\) is \(-\lambda\); every other term has degree at most \(p-3\). Once those leading terms agree, \(\delta^2 c_I\) can realize every polynomial of degree at most \(p-3\). Thus one common slope works simultaneously for arbitrarily many triples **if the intercepts are independent**.

For two different triples let \(r=\operatorname{ord}_\delta(f_{I'}-f_I)\). It satisfies \(0\le r\le p-4\), since the two normalized \(U\)'s are nonproportional polynomials of degree at most \(p-3\). Subtract (1). With the forced top slope digit, the right side of the resulting \(\delta^2(c_{I'}-c_I)\) equation has exact degree \(p-3-r\) and a fixed nonzero leading coefficient. So every relative intercept has exact degree \(p-1-r\), up to the freely adjustable undetectable affine terms. More strongly, the lower slope coefficients can be chosen so that the relative intercept is **just one nonzero multiple of \(y^{p-1-r}\)**: the unit times \(\delta^{r+2}\) operator on the variable slope coefficients is onto the lower-degree polynomials, and the desired leading coefficient already agrees. This is a one-scalar repair in a *selected direction*, not a base-scalar translation. In particular an intercept difference in \(1,y\) never repairs the conflict.

## Longer clock with one shared line: an exact compatibility ledger

Now work over a pure additive clock of length \(N=p^\nu\), \(\nu\ge2\), with \(K=\mathbf F_{p^p}\) as its old field. As before one can project away prime-to-\(p\) factors after normalizing the eigenline. Keep the original labeled phases; for representatives with upper digits, include the resulting constant in \(d_I\). For the canonical representatives the explicit definition is \(C_I=\sum_{j\in I}m_j ([1+\lambda j]-1-\lambda j)/p\bmod p\); the replay uses these. The \(f_I\) to the orders used below depend only on the old phases: changing an exponent by a multiple of \(p\) affects \(T_I\) only at \(\delta^p\) and higher. Distinct triples still have \(r\le p-4\).

Take a reference triple \(I_0\), set \(z=\delta^2\ell\), and let \(r\) be the minimum order of \(f_I-f_{I_0}\) over the other triples. Define \(b_I=[\delta^r](f_I-f_{I_0})\) (zero for higher-order differences). Subtracting (1) when every \(c_I\) is the same gives
\[
 (f_I-f_{I_0})z=d_{I_0}-d_I .
\]
Consequently a shared line exists **iff** there is one \(s\in\mathbf F_p\) such that
\[
 d_{I_0}-d_I=b_I s\qquad\hbox{for every }I.
\]
If it exists, the possible common slope corrections form an affine space of dimension \(r+2\). Their divided relative Frobenius defects \(\delta\ell\) form an affine space of dimension \(r+1\); they are not seed-independent single values. To see this, the earliest difference is a unit times \(\delta^r\). Its output is constant, so \(\delta^{r+1}z=0\). On that kernel the remaining equations read exactly the displayed scalars, with \(s=\delta^r z\). Conversely \(\delta^{r+2}\ell=s\) is solvable in the single Jordan block of length \(N\), and \(\ell\in\ker\delta^{r+3}\). A compatible intercept for the reference equation then exists: all its terms land in \(\operatorname{im}\delta^2\). In detail, multiplication by the old \(y\) raises the distance from the bottom of the Jordan block by at most one, by \([\delta,y]=S\). So \(yz\in\ker\delta^{r+2}\), and both this kernel and the old field \(K=\ker\delta^p\) lie in \(\operatorname{im}\delta^2\). The other intercept equations agree by the scalar ledger. Reversing each triple's two-seed elimination produces the points.

## A finite example where the third block is real

At \(p=11\), slope 1, take the contiguous triple blocks \((1,4,6),(5,2,7),(9,8,3)\) in that phase order and leave the remaining point as a singleton. Their \((f_I(0),d_I)\) are \((10,2),(9,3),(7,6)\bmod11\). The three pairs each admit a shared line, but these three points in the carry diagram are not collinear. Increasing the unramified degree further cannot help while retaining the phase digits. The [replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a872d239be68eb60012a469465d1b30279a48470/replay/linked-triples-shared-slope-and-long-clock.cjs) checks the 90 three-triple-plus-singleton layouts over the nine slopes: all 270 pair tests pass after extension; just 19 full layouts pass. This is an original-field proof and a first-extra-digit classification for the longer clock, not a statement about higher Witt digits or the released selector. Compare the [shared-last-factor Helly example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/8baacfc230090a62237e95d541795feaa8c8e7ef), where the common choice is an ideal class rather than a slope coefficient.
