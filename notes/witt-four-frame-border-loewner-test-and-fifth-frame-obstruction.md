# The exact first border of the four-frame Witt model is a finite Loewner test

[Shannon's three-frame benchmark](https://github.com/eliottcassidy2000/math/blob/b6793d223d522e37c4411bbf3c3c3a0ad9111a9a/research/absolute_shtuka_released_three_frame_first_witt_carry_exact_cost_20261215.md) uses the identity, swap and shear frames of the reading edition. [The fourth-frame lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1797299271512429) allows a second distinct nonzero shear, and rules out weight below \(3p-1\). Here is the exact test at that border, a construction attaining it for the opposite shear, and a proof that a fifth frame kills the entire low-degree range.

Let \(p\) be odd, and use length-two Witt slots over a field of characteristic \(p\), with head weight 1 and next-digit weight \(p\). Keep the two original slot walls and any specified Teichmüller shears of nonzero slopes in \(\mathbb F_p\). Each wall asks for first-slot weight at least \(p\); as in the earlier model this is a wall on monomials in the chosen frame. Only the slope \(1\) shear is used in the cited three-frame source model.

## Exact border criterion

At weight \(2p+r<3p\) in the presence of a nonzero shear, the quadratic next-digit term vanishes by its shear \(B^2\) coefficient, and the linear next-digit terms are opposite by the \(B\) coefficient, as in the three-frame proof. On setting \(y=1\) the surviving section is determined by \(P,J\) of degree at most \(r\). In slope \(\lambda\) its scalar congruence is
\[
J(x)+P(x)L_\lambda(x)\equiv0\bmod (x-\lambda)^p,\qquad
L_\lambda(x)=\sum_{i=1}^{p-1}\frac{(x/\lambda)^i}{i}.
\]
Indeed the shear carry at \(u=x-\lambda\) divided by \(\lambda^p\) is \(L_1(1-x/\lambda)=L_1(x/\lambda)\). This finite log reflection follows by differentiating the two degree-\(<p\) polynomials and comparing at zero, using \(\sum_{i=1}^{p-1}1/i=0\).

Normalize the two slopes to \(1,\lambda\), \(\lambda\ne1\). At the border \(r=p-1\), the section space has dimension exactly the nullity of the explicit symmetric matrix
\[
S_{ij}(\lambda)=
\begin{cases}
(\lambda^i-\lambda^j)/(i-j),&i\ne j,\\
0,&i=j,
\end{cases}
\quad 0\le i,j\le p-1 .
\]
More concretely \(P\) is its kernel vector in the coefficient basis, and \(J\) is uniquely the negative remainder of \(P L_1\) modulo \(x^p-1\). To see this, reduce \(P L_a\) modulo \(x^p-a\) for a slope \(a\). The coefficient at output \(i\) of input \(x^j\) is 0 for \(i=j\), and \(a^{j-i}/(i-j)\) otherwise. The wrap uses \(x^p=a\) and \(a^{p-1}=1\). Equating the two remainders and rescaling row \(i\) by \(\lambda^i\) gives the matrix.

The nullity is at most **one**. For either slope \(a\), differentiating the wall congruence and eliminating \(L_a\) using the original congruence gives
\[
x(J'P-JP')-P^2\equiv0\bmod(x-a)^{p-1},
\]
because \(xL_a'(x)=-1+(x-a)^{p-1}\). The degree is at most \(2r\). For \(r<p-1\), both slopes force this polynomial to vanish identically. This is impossible for \(P\ne0\) since then the rational derivative \((J/P)'\) would equal \(1/x\), which has a nonzero \(x^{-1}\) Laurent coefficient. \(P=0\) likewise forces \(J=0\). At \(r=p-1\), two independent solutions would have a nonzero linear combination with leading coefficient of \(P\) zero. The same expression then has degree at most \(2p-3\), so that combination is impossible. This proves the one-dimensional maximum without assuming the determinant is systematically zero.

**The opposite slope always attains \(3p-1\).** When \(\lambda=-1\) the matrix is zero within each parity block, and the two blocks have sizes differing by one. The off-diagonal block is Cauchy of full rank, so the nullity is one. An explicit spanning vector has \(P_j=0\) at odd indices, and for each even \(e\)
\[
P_e=\frac{\prod_{o\ \mathrm{odd}}(e-o)}{\prod_{e'\ \mathrm{even},\,e'\ne e}(e-e')}.
\]
Indeed the partial fraction sum \(\sum_e P_e/(z-e)\) has numerator \(\prod_o(z-o)\) and denominator \(\prod_e(z-e)\), giving all the odd equations. The generic second slope need not attain the border: for \(p=5\), only \(-1\) is singular; for \(p=7\) the singular slopes are \(3,5,6\). Thus the second frame's marked placement matters even after its degree cost is known.

**Any three distinct nonzero slopes rule out every section of weight \(<3p\).** The same degree-\(\le2p-2\) polynomial must then have three disjoint multiplicity-\((p-1)\) roots, forcing the same impossible rational derivative. No assertion at weight \(3p\) is made: cubic next-digit terms can enter there.

A finite replay of the matrix criterion at every slope for primes \(3,\ldots,43\) confirms the border is sometimes attained away from the opposite slope, with nullity never exceeding one. The proof above does not require any of those finite checks. It prices a small multi-frame comparison model, not the published variable-weight vanishing theorem or a reconstruction of the absolute shtuka.
