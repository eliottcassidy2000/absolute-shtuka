# Integral projective descent with arbitrary marked contact depths

The [equal-contact cluster criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6707ab66ec7c9a4507836be25a60b72132af842a/research/hadamard-marked-single-cluster-projective-descent.md) has an exact extension to arbitrary labeled contact trees over the integers $O$ of a finite unramified extension $K/\mathbb Q_p$. One named unit still suffices in addition to rational cross-ratios, but it is the unit **after removing the valuation** of the third point's coordinate. Its required precision is just the least contact depth, not the deepest collision.

Take at least three distinct sections of $\mathbb P^1(O)$. Choose two named anchors, and let their contact depth be $d$; one may minimize $d$ over all pairs to minimize the extra precision. Normalize them by $\mathrm{PGL}_2(O)$ to $0,p^d$ in the generic affine coordinate $z$. This is possible for $d>0$ by putting both in one finite chart, subtracting the first and dividing by the unit part of their difference. For $d=0$ their primitive column vectors form an integral basis, so the pair can be sent to $0,1$.

Put $w_i=z_i/(p^d-z_i)\in K^\times$ for each remaining point, with $w_i=-1$ at infinity. Then the entire board can be moved into $\mathbb P^1(\mathbb Z_p)$ by an integral projective change **iff**:

1. Every $w_i/w_3$ lies in $\mathbb Q_p$.
2. For $d>0$, the unit $p^{-v_p(w_3)}w_3$ modulo $p^d$ belongs to $(\mathbb Z_p/p^d)^\times$. For $d=0$ there is no extra condition.

The rational ratios are the named cross-ratios with the two anchors and point 3.

**Proof.** If there is an integral descent, the two resulting base anchors still have depth $d$, and a further base integral change can put them at $0,p^d$. It is therefore enough to use their integral stabilizer. A generic projective map fixing the pair is multiplication by some $u\in K^\times$ in the $w$ coordinate, with matrix in $z$ coordinates proportional to
$$
\begin{pmatrix}u&0\\(u-1)/p^d&1\end{pmatrix}.
$$
The stabilizer is exactly $u\in 1+p^dO$ when $d>0$, and $u\in O^\times$ when $d=0$. One way to see necessity in every case is that the lower right entry of a primitive integral invertible representative is a unit: fixing 0 forces its upper right entry to vanish, so both diagonal entries must be units. Sufficiency follows directly from the displayed matrix. Thus integral changes cannot alter the anchor-relative unit jet modulo $p^d$. Conversely, choose a base unit $b$ congruent to the distinguished normalized unit (arbitrary when $d=0$) and use multiplier $u=b/(p^{-v_p(w_3)}w_3)$. It is allowed and sends all $w_i$ into $\mathbb Q_p$ by the ratio condition. An integral projective point with rational generic coordinate lies in $\mathbb P^1(\mathbb Z_p)$: scale its rational homogeneous coordinates to a primitive base pair. This proves both implications.

There is no need to re-normalize separately at every deeper fork. The projective ratios determine those relative markings; the single anchor jet distinguishes the integral orbits inside the generic marked orbit. For instance, if any two named sections already have different reductions, a rational cross-ratio test is enough even if the remaining sections have arbitrarily close collisions. This is an ordinary local unramified descent criterion, not an absolute shtuka or a compatibility law between primes.
