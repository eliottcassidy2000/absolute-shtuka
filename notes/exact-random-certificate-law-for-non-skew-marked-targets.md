# Exact random certificate law for non-skew marked targets

[The affine pencil theorem](./exact-outside-graph-socle-certificate-via-affine-pencil.md) determines the smallest number of deliberately chosen charts. Here we count how many independent random charts suffice, with full vertical offsets retained. These are different questions even for binary charts and equal deterministic certificate size.

Let \(k=\mathbb F_Q\). In the non-skew lower space, pass to the residual target socle \(S\subset X\oplus Y\), where \(X=(P/U_0)[\pi]\), \(Y=(B/C)[\pi]\), and \(U_0\) is the common horizontal tail. The induced family of graph maps is a linear space \(\mathcal F\subset\operatorname{Hom}_k(X,Y)\). Draw \(f_1,\ldots,f_m\) independently and uniformly in \(\mathcal F\). In particular, uniform lifts of the graph parameters give this law when the parameter map onto \(\mathcal F\) is a homomorphism with equal fibers. The residual kernel after \(m\) reads is the subspace
\[
Z_m=\{(x,y)\in S:f_j(x)=y\text{ for all }j\}.
\]
A chart bank certifies the full finite-length target iff \(Z_m=0\), since every nonzero module over the finite-length DVR quotient meets its socle.

## Exact law

For a subspace \(U\le S\) let \(E_U:\mathcal F\longrightarrow\operatorname{Hom}_k(U,Y)\) be \(f\mapsto f\circ\operatorname{pr}_X|_U\), and let \(b_U=\operatorname{pr}_Y|_U\). Put \(p_U=0\) if \(b_U\notin\mathrm{im}(E_U)\), and \(p_U=Q^{-\mathrm{rank}(E_U)}\) otherwise. Then, for every \(m\ge0\),
\[
\Pr(Z_m=0)=\sum_{U\le S}(-1)^{\dim U}Q^{\binom{\dim U}{2}}\,p_U^m .
\]
Use \(0^0=1\). The same data give the full distribution: \(\Pr(Z_m=W)=\sum_{U\ge W}(-1)^{\dim(U/W)}Q^{\binom{\dim(U/W)}{2}}p_U^m\). Indeed \(U\le Z_m\) iff each sampled map lands in the same affine fiber \(E_U^{-1}(b_U)\). That fiber is empty or has the displayed relative size. Invert on the subspace lattice; its Möbius value follows from the finite Gaussian-binomial identity \(\sum_j {n\brack j}_Q Q^{\binom j2}(-1)^j=0\) for \(n>0\).

## Leading asymptotic and an explicit finite bound

Assume the universal mark has already been removed, so no nonzero ray survives every map. If no ray has a nonempty affine fiber, one chart always suffices. Otherwise, over projective rays \(\ell\le S\) with nonempty fiber, let \(r\) be the minimum codimension of the fiber and let \(\kappa\) be the number of **distinct affine fibers** of codimension \(r\). If \(B\) is the count of distinct feasible fibers at all codimensions, then
\[
\left|\Pr(Z_m\ne0)-\kappa Q^{-rm}\right|
\le \Big(B-\kappa+\binom{\kappa}{2}\Big)Q^{-(r+1)m}\qquad(m\ge1).
\]
A surviving nonzero kernel contains a ray. The union of the minimum-codimension events has a first Bonferroni term \(\kappa Q^{-rm}\); two distinct equal-codimension affine spaces intersect only in smaller dimension or not at all. Each remaining event has codimension at least \(r+1\). This yields both error bounds. Multiplicity of rays giving exactly the same affine fiber must be discarded before calculating the constant. In particular passing from a marked target to the list of raw horizontal/vertical dimensions need not even preserve the decay exponent.

**Controls.** Take \(S=X\oplus0\) and \(X=Y=k^2\). Both the diagonal maps and the arbitrary maps admit a one-chart certificate. For diagonal maps success is \((1-Q^{-m})^2\); for arbitrary maps it is \((1-Q^{-2m})(1-Q^{1-2m})\), by independence of the two \(2m\)-component columns. The decay exponents are one and two respectively. For a separate offset test take \(X=k,Y=k^2\), and maps with image in \(ke_1\). A marked graph sending \(1\) to \(0\) has failure probability \(Q^{-m}\); a graph sending \(1\) to \(e_2\) is certified by every first read. The dimensions and all linear templates are identical in these two marked problems.

This quantifies uncertainty only for the specified finite random graph bank. It is not a randomness hypothesis about the released arithmetic construction, and gives no global height control.
