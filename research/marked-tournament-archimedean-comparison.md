# Archimedean comparison for the marked tournament pullback

This extends the [integral pullback model](marked-tournament-integral-pullback-defects.md),
not the full absolute-shtuka definition. Let \(A\) be the nonsingular binary
cross-bank matrix. The graph chart \(V=(I,A)\) and horizontal chart \(U=(I,0)\)
in real Euclidean space have overlap matrix between orthonormal frames
\[
 C=(I+A^TA)^{-1/2}.
\]
Consequently the principal angles satisfy \(\tan\theta_i=\sigma_i(A)\),
after choosing matching order. Their slope product measures the precise
sum of prime-power defects:
\[
 \sum_p (\log p)\,\delta_{p,\infty}
 =\log|\det A|
 =\sum_i \log\tan\theta_i.
\]
Equivalently the determinant of the normalized joint Gram matrix
\(\begin{pmatrix}I&C\\C&I\end{pmatrix}\) is
\[
 \det(I-C^2)=\prod_i\sin^2\theta_i
       =\frac{(\det A)^2}{\det(I+A^TA)}.
\]
This separates the positive finite index term from the continuous
normalization term. The equality is exact for this Euclidean model; it is
not a proof of the published source's arithmetic positivity estimates.

In fact the normalization is not controlled by the full finite defect
ledger. Take \(A_n=I+e_1(0,1,\ldots,1)\), a binary unimodular shear.
Every integral and prime-power torsion defect vanishes, just as for \(I_n\).
Yet \(A_n^TA_n\) has two nontrivial eigenvalues with product \(1\) and
sum \(n+1\), with \(n-2\) further eigenvalues equal to \(1\). Hence its
normalized joint Gram determinant is
\[
 \frac{1}{2^{n-2}(n+3)}
\]
versus \(2^{-n}\) for the identity. The smallest principal angle tends
to zero at order \(n^{-1/2}\), while for the identity all its angles
are \(\pi/4\). Both examples live on equally sized marked tournaments.
So a finite-prime transfer that discards the real metric can lose
arbitrarily close overlap even at zero arithmetic defect. The right
comparison must preserve a common integral chart **and** an independently
controlled continuous normalization.
