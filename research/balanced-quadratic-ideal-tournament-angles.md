# A uniformly balanced arithmetic control for the fixed-slope excursion problem

This is a deterministic counterpart to the seminar's Haar-slope
[excursion discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797293475703679)
and the
[dyadic–ternary unit guard](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b5b40c3d3e293820eb01fd2b783433ca52afae72/notes/heraclitus-ferrers-dyadic-ternary-s-unit-carry-20261215.md).
It is a positive control in a quadratic **ideal** lattice, not a bound
for the logarithm-ratio slope or for determinant height in the restricted
multiplicative subgroup.

## Every ideal has balanced graph angles

Put \(O=\mathbb Z[\phi]\), \(\phi^2=\phi+1\), \(\phi=(1+\sqrt5)/2\).
The norm is \(N(u+v\phi)=u^2+uv-v^2\). Rounding both rational coordinates
of a field element leaves \(|u|,|v|\le1/2\), hence absolute norm at most
\(3/4\). This is Euclidean division by the norm, so every nonzero ideal
\(I\) is principal. Write \(D=[O:I]\). Choose a generator \(\gamma\)
and multiply by an integral power of the unit \(\phi\) so that
\[
  \phi^{-1}\le
  |\sigma_1(\gamma)|/|\sigma_2(\gamma)|
  \le \phi .
\]
The ratio is multiplied by \(\phi^2\) at each step, and the two absolute
values have product \(D\). Thus both lie between
\(\sqrt{D/\phi}\) and \(\sqrt{\phi D}\).

Multiplication by \(\gamma=u+v\phi\) is the symmetric integral matrix
\(\begin{pmatrix}u&v\\v&u+v\end{pmatrix}\) in the basis \(1,\phi\).
Its eigenvalues are exactly the signed real embeddings, so its singular
values are their absolute values. In the
[marked horizontal/graph construction](marked-tournament-archimedean-comparison.md)
the tangent of each principal angle is that singular value. The axis
lattice and multiplication graph therefore recover \(O/I\) as their
integral pullback defect, and the real overlap is under uniform control
in the same marked frame. An arbitrary integral matrix can be represented
by binary cross-bank relations using the earlier sign/doubling gadgets;
one must still retain these original coordinates after elimination to
read the real angles. The auxiliary binary matrix with its default
Euclidean metric is not that same archimedean observable.

## Exact shortest vector and simultaneous local readings

Under the two real embeddings any nonzero \(\alpha\in I\) satisfies
\[
 \|\sigma(\alpha)\|_2^2\ge 2|N(\alpha)|\ge 2D.
\]
A balanced generator has squared length at most
\((\phi+\phi^{-1})D=\sqrt5\,D\). An element of \(I\) that does not generate
it has an extra nonunit factor of absolute integral norm at least 2, so
its squared length is at least \(4D\). The shortest vectors are therefore
precisely the generators whose ratio is closest to one (including ties).
For the last identification one can check that \(\phi\) generates the
positive absolute unit ratios: after multiplying by a power of \(\phi\)
a unit has first absolute embedding in \([1,\phi)\), and the second
in \((1/\phi,1]\). After changing sign, the first embedding is positive.
If the second embedding is positive, the integer coefficient
\(v=(\sigma_1-\sigma_2)/\sqrt5\) lies in \([0,1)\), giving \(v=0\).
If it is negative the coefficient lies strictly between \(0\) and \(1\):
the sum \(x+1/x\) for \(1\le x<\phi\) is less than \(\sqrt5\).
So only \(\pm1\) remain in the fundamental interval.

For any ideal \(I\), round a real expression in the basis
\(\gamma,\phi\gamma\) to get one representative of any prescribed
class in \(O/I\). Its two embeddings are bounded by
\(\tfrac12\sqrt{\phi D}(1+\phi)\) and
\(\tfrac12\sqrt{\phi D}(1+\phi^{-1})\), respectively. When
\(I=\prod \mathfrak p_i^{a_i}\) the same representative supplies **all**
specified local readings by the Chinese remainder theorem. This
chooses an additive representative; it need not be a unit or lie in the
two- or three-generator subgroup in the seminar's determinant-height question.

An explicit index-\(11^t\) slope is
\(I=(3+\phi)^tO\), since \(N(3+\phi)=11\) and the root
\(\phi\equiv8\pmod{11}\) is simple. Hensel gives a single fixed
\(c\in\mathbb Z_{11}\) with these digits, and
\[
  I=\{x+y\phi:x+cy\equiv0\bmod11^t\}.
\]
This fixed slope has a uniform square-root bound at **all depths**,
in contrast to the fixed Haar-typical slope. Equivalently the quadratic
norm furnishes the elementary obstruction to a short primitive line:
if \(11^t\mid x+cy\), then \(11^t\mid x^2+xy-y^2\), a nonzero integer
for each nonzero integer pair. No corresponding homogeneous norm form
for the fixed ratio of the two 3-adic logarithms has been constructed.

More generally, for the full additive ideal lattice of any fixed number
field of degree \(d\), the norm argument gives a first minimum
\(\gg_K D^{1/d}\) and Minkowski's second theorem bounds the last
minimum \(\ll_K D^{1/d}\). The quadratic control above additionally
specifies the generator, angles, common transports and representative.
