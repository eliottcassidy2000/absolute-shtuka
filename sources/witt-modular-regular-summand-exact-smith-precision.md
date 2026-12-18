# Exact precision for excluding false regular summands in an integral coefficient lattice

This extends the [integral composition-pairing obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/11475d2bb2d36562094389253feaee49893c2a25/sources/riemann-witt-integral-composition-pairing-and-base-change-obstruction.md). Work over a DVR \(R\) with uniformizer \(\pi\) and residue field \(k\). Fix a finite free commutative \(R\)-algebra \(B\) with augmentation \(B\to R\) and nilpotent kernel, and an \(R\)-free finite \(B\)-module \(M\). A regular copy means \(B\) as a direct \(B\)-summand, or its reduction at a specified precision.

## The minimum precision is a visible Smith cutoff

In chosen \(R\)-bases let \(D:\operatorname{Hom}_R(M,B)\to V\) impose \(B\)-linearity, by stacking \(f(b_i m_j)-b_i f(m_j)\) for a basis of \(B\) and \(M\). Let \(v_i\) be a Smith domain basis, and write the corresponding nonzero elementary factors as \(\pi^{\nu_i}\) up to units; assign \(\nu_i=\infty\) to kernel columns. Let
\[
w_i=\overline{\operatorname{aug}\circ v_i}\in(M/\pi M)^*,\qquad
W_k=\operatorname{span}_k\{w_i:\nu_i\ge k\}\quad(k\ge1).
\]
Write \(W_\infty\) for the span of the kernel-column rows alone. The maximal number of split regular copies of \(M/\pi^k M\) is exactly \(\dim W_k\), and the integral number is \(\dim W_\infty\).

The proof is a direct coordinate check: a Smith coordinate with \(\nu<k\) can solve the congruence only if its coefficient is divisible by \(\pi^{k-\nu}\), so it disappears mod \(\pi\). A coordinate with \(\nu\ge k\) is arbitrary. Thus \(W_k\) is precisely the row space of the residue pairing made from the maps that lift to precision \(k\). This pairing counts regular copies: a rank-\(r\) evaluation minor is a unit in the coefficient algebra, giving a projection and a section for \(B^r\) (or \((B/\pi^k B)^r\)). Conversely, any split copies give identity rows. The determinant is a unit because its augmentation is a unit, and the augmentation ideal is nilpotent.

The exact first stable precision for the count is
\[
k_*=1+\max\{\nu_i<\infty : w_i\notin W_\infty\},
\]
with empty maximum taken as zero. This can be strictly earlier than stabilization of all modular Hom maps. A large Smith valuation only delays certification if its residue evaluation produces a genuinely new pairing row. This cutoff is intrinsic since \(\dim W_k\) counts actual summands at every precision.

## The obstruction can have arbitrarily high precision even in rank four

Let \(B=R[x,y]/(x,y)^2\) and \(M_h=B\oplus Re\) as an \(R\)-module, with \(xe=\pi^h y,\ ye=0\) for \(h\ge1\). The action is faithful. For \(1\le k\le h\) the reduction is a regular copy plus a trivial module and has exactly one regular copy (two would exceed its dimension). For \(k>h\), the \(y\)-coordinate of \(xf(e)=\pi^h y f(1)\) forces \(\operatorname{aug}(f(1))\) to be divisible by \(\pi^{k-h}\). The relation \(y f(e)=0\) forces \(\operatorname{aug}(f(e))=0\) at that precision. Augmentations on the other two basis elements are zero by \(B\)-linearity. Thus the residue pairing vanishes and there are no regular copies. The same argument integrally gives zero. On the identical coefficient algebra, finite direct sums of these examples and regular copies realize every nonincreasing eventually constant sequence of nonnegative integers as the precision-dependent rank, with an appropriate finite module rank. In particular, dimension alone cannot bound the required precision.

A standard difference between the **full map obstruction** and the **visible row obstruction** is worth making explicit. Put \(T=\operatorname{Ext}^1_B(M,B)\). The [long exact Ext sequence](https://stacks.math.columbia.edu/tag/06XP) of \(0\to B\xrightarrow{\pi^k}B\to B/\pi^kB\to0\) identifies the quotient of maps at precision \(k\) by reduced integral maps with \(T[\pi^k]\). Naturality into precision 1 multiplies the connecting class by \(\pi^{k-1}\): the left arrow between the short exact sequences is \(\pi^{k-1}\) and the middle arrow is the identity. Thus the surviving obstruction in precision 1 is \(\pi^{k-1}T[\pi^k]\subseteq T[\pi]\). Applying augmentation to evaluation can kill parts of this obstruction, exactly as in the visible Smith cutoff.

## Independent tensor factors at finite precision

The useful test is not restricted to integral limits. Suppose \(B=B_1\otimes_R B_2\), \(M=M_1\otimes_R M_2\), with the independent factor actions. Over \(R/\pi^k\), compatible maps are the intersection of the kernels from \(D_1\otimes 1\) and \(1\otimes D_2\) on the tensor product of the ambient Hom modules. On reducing that intersection mod \(\pi\), it lies in the intersection of the two reduced kernel subspaces, which is the tensor product of the two liftable mod-\(\pi\) map spaces. Conversely, a tensor of individually liftable maps has a lift satisfying both sets of equations. Hence the reduced map space is exactly that tensor product, and the augmented rows give \(W_k=W_{1,k}\otimes W_{2,k}\), over the residue field. In particular the regular-copy counts **multiply at each precision**, not only after stabilization. If both stable counts are positive, the exact stabilization precision of their tensor is the maximum of the two stabilization precisions. If the stable tensor count is zero, it is the first precision at which one factor's count becomes zero.

For one fixed common \(\mathbb Z\)-lattice the primes that can produce spurious modular maps are among the divisors of nonzero integer Smith factors of its constraint matrix. Concluding an integral direct-summand count still requires the reduced **integral** pairing at the relevant primes, as in the integral result. None of the calculations supplies a common lattice, a comparison across different local algebras, or the required rank for the obfuscated Lean witness.
