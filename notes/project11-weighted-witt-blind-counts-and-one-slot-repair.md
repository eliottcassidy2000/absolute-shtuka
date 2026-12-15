# Weighted Witt erasures: exact blind counts and a one-slot repair

Start with the [weighted coordinate-erasure formulas](https://github.com/eliottcassidy2000/math/blob/569ae775eb6df8e46761d7396395b2817dcfc7e8/research/ramanujan_project11_weighted_witt_erasure_quadratic_cone.md). For unit labels \(a_i\in\mathbb F_p^\times\), let \(S=\sum a_i,\ Q=\sum a_i^2\). At arities \(q=p-2,p-3\), the full mixed difference is blind exactly on \(Q+3S^2=0\) and on \(S(Q+S^2)=0\), respectively. This note counts the blind labelings for all \(p\ge7\) and gives a bounded source-admissible change that leaves the intact relation zero. Like the [marked comparison atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), it distinguishes loss of one named test from the actual object.

## Exact counts on the unit torus

Let \(Z(j,r,\Delta)\) count zeros of a quadratic form on \(\mathbb F_p^j\) with rank \(r\) and determinant \(\Delta\) on its nonsingular part, up to a square. For \(r=0\) it is \(p^j\). Otherwise,
\[
 Z(j,r,\Delta)=p^{j-1}+
 \begin{cases}
  0 & r\text{ odd},\\
  (p-1)\chi((-1)^{r/2}\Delta)\,p^{j-r/2-1} & r\text{ even},
 \end{cases}
\]
where \(\chi\) is the quadratic character. For completeness, diagonalize the nonsingular part and average the additive characters of the form over the scalar additive frequencies. A nonzero frequency \(u\) contributes \(p^{j-r}\chi(u)^r\chi(\Delta)G^r\) before dividing by \(p\), where \(G\) is the quadratic Gauss sum and \(G^2=\chi(-1)p\). The odd-frequency sum vanishes for odd \(r\), and is \(p-1\) for even \(r\).

The exact blind count is \(\sum_{j=0}^{q}(-1)^{q-j}\binom qj C_j\) by inclusion-exclusion over coordinates set to zero. Put \(C_0=1\). For the maximal arity \(q=p-2\) and \(j\ge1\), use:
\[
 C_j=\begin{cases}
 Z(j,j,1+3j) & 1+3j\ne0\pmod p,\\
 Z(j,j-1,-3) & 1+3j=0\pmod p .
 \end{cases}
\]
Indeed the matrix is \(I+3\,\mathbf1\mathbf1^{\mathsf T}\), and at the singular dimension its leading \((j-1)\)-minor has determinant \(-3\).

For \(q=p-3\), the union of the hyperplane and the other quadric gives
\[
 C_j=p^{j-1}+Z(j,j,1+j)-Z(j-1,j-1,j),\qquad j\ge1.
\]
To compute the intersection, substitute \(a_j=-\sum_{i<j}a_i\) on the hyperplane, obtaining \(I+\mathbf1\mathbf1^{\mathsf T}\) in dimension \(j-1\) with determinant \(j\). All listed nonsingular determinants in the cubic count are units in the given range.

In particular the blind fractions approach \(1/p\) and \(2/p-1/p^2\), respectively, with absolute error at most
\[
                3p\,\big((1+\sqrt p)/(p-1)\big)^q .
\]
For this bound, retain the baseline \(p^{j-1}\), respectively \(2p^{j-1}-p^{j-2}\), in the alternating binomial sum and bound the remaining terms by \(3p\,p^{j/2}\) (also covering \(j=0\)). Thus the two components of the cubic set both contribute to leading order.

Independent convolution of the packets \((a,a^2)\), \(1\le a<p\), matches the formula for both arities at the seven primes 7, 11, 13, 17, 19, 23, and 29. For example, at \(p=7\) the counts are 1,320 and 366; at \(p=11\) they are 91,180,320 and 17,425,270.

## One coordinate can repair every blind bank

Freeze all but one coordinate \(x\). On unit labels the maximal-arity blind test becomes \(4x^2+6s x+3s^2+c=0\), where \(s,c\) are the sum and square sum of the frozen labels. It has at most two roots. At the smaller arity the test is \((x+s)(2x^2+2s x+s^2+c)=0\), with at most three roots. Any coordinate of a blind bank can therefore be repaired by replacing it with a unit. Three predetermined distinct unit candidates suffice to guarantee a successful repair for the maximal arity, and four for the smaller arity (these are sufficient panels, not assertions of their optimality).

This really is allowed in the source fixture: take all labels in \([1,p-1]\), choose the same sufficiently large multiple \(L\) of \(p^3\) for this finite range, set \(X_i=L+a_ib_i\) on each Boolean face, and recompute \(Z=p\sum_iX_i\) after changing the label. The strict height margins hold uniformly over bounded label changes by the original fixture, and the intact relation still evaluates to zero. Only the modified scalar from erasing the named third Witt digit changes. No step infers a higher-depth membership transport from that scalar.
