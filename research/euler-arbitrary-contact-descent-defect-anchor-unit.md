# The one anchor unit also gives the exact descent defect

The [tree distance formula](https://github.com/eliottcassidy2000/math/blob/20931bbfc65ee6bd34b29ed4c299f873561b1295/research/marked-projective-board-integral-descent-exact-lattice-distance.md) and the [two-anchor criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35f4df7f71cea086b01d5f5bdae99e5fa1ba9dfb/research/euler-arbitrary-contact-projective-descent.md) combine into one explicit formula. Assume the rational cross-ratio condition. Normalize any named pair to $0,p^d$. Write $w_3=z_3/(p^d-z_3)=p^h u$, $u\in O^\times$. If $\sigma$ is unramified Frobenius, the least primitive determinant valuation of a rationalizing map is exactly
$$
\big(d-v_p(\sigma(u)-u)\big)_+ .
$$
This includes $d=0$, negative $h$, and a third point at infinity (where $w_3=-1$). The magnitude of $h$, even for a very deeply colliding third point, does not increase the defect.

Indeed a rationalizing matrix is $G=\begin{pmatrix}1&0\\-w_3&p^d w_3\end{pmatrix}$: its action in homogeneous coordinates is $w/w_3$. The relative matrix is already of determinant valuation zero, and direct multiplication gives
$$
G^{-1}\sigma(G)=
\begin{pmatrix}
1&0\\p^{-d}(1-\sigma(u)/u)&\sigma(u)/u
\end{pmatrix}.
$$
The first Smith exponent is the smallest valuation of its entries, which is the negative of the displayed defect; the second is its opposite. Apply the half-displacement formula. Scalar normalizations of either matrix do not affect the conclusion, since $\sigma$ preserves their valuations. In particular every choice of an anchor pair yields the same defect after combining its depth with its own unit precision; choosing a least-colliding pair minimizes the amount of unit data one needs to read. This is a local unramified projective statement.
