# Two linked triples cannot share one Witt line in the original clock

This answers the [p=7 six-mark question](https://app.slack.com/archives/C0CR5PHT4LR/p1797324462178919). The \(3+3\) split fails, even with independent seeds and an arbitrary common line. In fact in the original unramified chart **two different linked triples of mixed residue-line marks cannot share any lifted line modulo \(p^2\)**. Each linked triple can lift by itself; different lifted triples can use different lines. This is stronger than the [one-seed quartet obstruction](https://github.com/eliottcassidy2000/math/commit/1383e7b19022a00119e51cd6aef2588a2973dfa6).

## Common line criterion for a triple

Let \(p\ge5\), \(K=\mathbf F_{p^p}\), \(S(y)=y+1\), \(\delta=S-1\), and take the other coordinate along a prime-to-\(p\) eigenline \(x\). On the marked residue line the points are \((x(1+\lambda j),y+j)\) for distinct \(j\) with \(1+\lambda j\ne0\), \(\lambda\ne0\). Use the original coefficient ring, of relative degree prime to \(p\) over the degree-\(p\) subring, and base lifts \(X,Y\) as before. A common line must have unit chord and can be written \(A=LB+C\), with
\(L=X(\lambda+p\ell)\) and \(C=X(1-\lambda Y+pc)\), at the relevant precision. In this formula take a fixed integral representative of \(\lambda\). Project the two line-correction coefficients by normalized trace to \(K\); the projection commutes with \(S\). Write them still as \(\ell,c\).

In each contiguous linked block, undo the phase individually to express its independent seed by two projected corrections \(u,v\in K\). For a triple \(I\), the corrected line equations become
\[
 (1+\lambda j)u-\lambda v-yS^{-j}\ell-S^{-j}c
     =-S^{-j}e_j\quad(j\in I).
\]
Here \(e_j=(\omega_j-1-\lambda j)/p-\lambda\sum_{i=0}^{j-1}S^iP\), with \(\omega_j=[1+\lambda j]\), \(P=((y+1)^p-y^p-1)/p\bmod p\). Dividing the scalar difference by \(p\) uses the fixed representatives; it is integral. Any other constant terms caused by reanchoring can simply be included in the scalar part of \(e_j\).

Choose nonzero weights \(m_j\) with \(\sum m_j=\sum j m_j=0\), and set \(T_I=\sum_{j\in I}m_j S^{-j}\). The weights eliminate the two seed corrections. Write \(T_I=\delta^2 U_I\); its zero at \(S=1\) has order exactly two by the three-point Vandermonde. Using \(\sum_{i=0}^{j-1}S^{i-j}=(1-S^{-j})/\delta\), the necessary line equation is
\[
 T_Ic+yT_I\ell=C_I+\lambda\delta U_I P
 \tag{1}
\]
for a base constant \(C_I\). These projected equations are sufficient when solved in the smaller field, by reversing the elimination to get the two seed corrections.

## Two triples are incompatible

In (1), the term \(\lambda\delta U_I P\) has degree \(p-2\) with nonzero leading coefficient (since \(P\) has degree \(p-1\), and \(U_I\) is a unit). Thus \(yT_I\ell\) must have degree \(p-2\); \(T_I c\) has degree at most \(p-3\). It follows that \(\ell\) has degree \(p-1\), no matter which triple was kept.

On the degree-\(p\) additive field, write \(S^{-j}=S^{(-j\bmod p)}\). Thus the \(U_I\) are polynomials of degree at most \(p-3\) in \(\delta\); different supports give nonproportional \(U_I\), since the polynomials \(T_I\) have distinct supports in \(S^0,\dots,S^{p-1}\). Divide (1) by \(U_I\) as an invertible operator. If \(D=S\,d/dS\), then \([f(S),y]=D f(S)\), including for inverses modulo \(\delta^p\). Subtracting the two divided equations gives, up to sign, a base constant equal to
\[
 \left(\frac{D U_I}{U_I}-\frac{D U_{I'}}{U_{I'}}\right)\delta^2\ell .
\]
The ratio \(U_I/U_{I'}\) differs from its constant term first at degree \(k\) for some \(1\le k\le p-3\). The differential multiplier has order \(k-1\), since \(k\) is a unit in the residue field. Its output on the forced degree-\((p-1)\) \(\ell\) has exact degree \(p-2-k\ge1\), a contradiction. This uses the *same* line but not the same seed.

## Exact cut budget

For \(m\ge4\) marked points on this residue line, any linked arc may contain at most three marks, and at most one arc can contain three. Counting marks gives at least \(\lfloor m/2\rfloor\) cut links. This is sharp modulo \(p^2\): partition the cyclic order into pairs for even \(m\); for odd \(m\) use one triple and pairs. For a linked pair one can use any lifted line, by the [unit-slope solver](https://github.com/eliottcassidy2000/math/commit/1383e7b19022a00119e51cd6aef2588a2973dfa6); for an odd partition let the triple first supply a line by the [individual triple lift](https://github.com/eliottcassidy2000/math/commit/ae544de3333050b5c5e0ac3615ac6dd737cc72dd). In particular for the full even packet of \(p-1\) marks the exact cut count is \((p-1)/2\) **at every Witt precision**, using linked pairs. With zero or one cut the original full cycle remains effectively linked (\(\sigma^N=1\)), so the lower bound also covers that case.

For \(p=7\), [direct elimination](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b88cf41928ac991e5b4cb2c2e3b71177f235d6b2/replay/witt-six-phase-balanced-cut-test.cjs) checks all fifteen balanced \(3+3\) partitions over the five slopes; all fail. The closed proof does not require equal spacing or balanced cuts. The argument uses the original field, where degree in the additive coordinate is at most \(p-1\); it is not a claim over a \(p\)-power enlarged coefficient field. Compare the [fixed-core signed factor test](https://github.com/eliottcassidy2000/absolute-shtuka/commit/8baacfc230090a62237e95d541795feaa8c8e7ef) for an unrelated case where each component can repair itself but not with one choice of the remaining shared parameter.
