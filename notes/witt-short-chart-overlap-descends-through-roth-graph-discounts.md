# The short-chart overlap has an exact Roth graph discount rule

[The one-slot p-power overlap](witt-distinct-chart-overlap-at-all-prime-power-depths.md) and [Euler's multislot extension](https://github.com/eliottcassidy2000/math/blob/ae7753279818d2154598f13e26411b9a4f4c74be/research/witt-multislot-truncated-overlap-exact-smith.md) characterize the common functions before using the form. Here is the extra calculation after imposing \(Z=F(X,Y)\), in the balanced ordinary graph filtration. It uses the full prime-power overlap condition, not merely its reduction.

## The overlap condition makes all p-small shifts invisible

Let \(S=\mathbb Z/p^k\). In the short versus depth-two comparison, the common read has the form \(g(A_X^p,A_Y^p)\), where \(g\in S[U,V]\) satisfies the polynomial identity
\[
 g(U+pD,V+pE)=g(U,V).
\]
This is equivalent to the earlier monomial coefficient test: substitute the algebraically independent powered heads for U,V and compare the independent mixed donors D,E. Because this is a polynomial identity over S, every extension ring and any substituted p-small shift also satisfy it.

Let \(F\) be a homogeneous degree-d integral form whose \(f(t)=F(t,1)\) has unit leading coefficient and squarefree reduction at p. For homogeneous \(g\) and any \(r\ge0\), the following equivalence holds **at the given full precision**:
\[
 F(X,Y)^r\mid g(X^p,Y^p)
 \quad\Longleftrightarrow\quad
 F(U,V)^{\lceil r/p\rceil}\mid g(U,V)
 \qquad\text{over }S .
\]

To prove it, pass to a finite unramified splitting ring modulo \(p^k\), with Witt Frobenius \(\sigma\). This extension is faithfully flat, and f has roots \(\alpha_i\) separated by units, permuted by \(\sigma\). In the local coordinate \(t=\alpha_i+u\),
\[
 (\alpha_i+u)^p \equiv \sigma(\alpha_i)+u^p\pmod p.
\]
The p-small-shift invariance of \(g(t,1)\) makes their substitutions **equal modulo \(p^k\)**. Thus the Taylor coefficients below order r of \(g((\alpha_i+u)^p,1)\) vanish exactly when the coefficients below order \(\lceil r/p\rceil\) of \(g(\sigma(\alpha_i)+u,1)\) vanish. The root pairs run through the same set, and the unit differences give the corresponding polynomial divisibility by CRT. Descend by monic division. Homogenization introduces no additional Y factor because \(F(X,0)\) is a unit multiple of \(X^d\), so the equivalence is the same for the homogeneous forms. This argument explicitly uses the p-small-shift invariance; without it the difference of these substitutions is normally nonzero at the next digit.

## Exact joint filtered overlap

In balanced weights the graph image in ordinary grade D of a cutoff consists of homogeneous polynomials divisible by the smallest allowed power of F. Indeed, at fixed grade a monomial with output exponent j contributes a multiple of \(F^j\); as j increases the powers form nested submodules, so summing over all allowed j leaves only the least power. This remains true over \(S\), since it is a statement about spans, not division by a potentially nonunit pivot.

If the short and long cuts require powers a and b respectively in their own grades \(pD\) and D, the common marked polynomial is therefore exactly a p-small-shift-invariant homogeneous g of degree D with
\[
 F^{\max(b,\lceil a/p\rceil)}\mid g .
\]
If a cut allows no monomial at that grade, the overlap is zero instead. This gives a finite criterion combining two **named** graph caps, rather than using the sum of their discounts or a total degree alone. For instance at p=2 mod 4 with \(F=X+Y\), \(g=(U+V)^2\) is invariant and its pullback is exactly \((X+Y)^4\); \(U+V\) is not invariant, while \(2(U+V)\) is and gives \(2(X+Y)^2\).

One can also price pure graph powers in the overlap before any cutoff. For a positive integer j and nonconstant good form F, the minimum order among coefficients of \(F(U+pD,V+pE)^j-F(U,V)^j\) is \(1+v_p(j)\). The binomial expansion gives the lower bound; the linear terms in D,E are \(pj F^{j-1}(F_U D+F_V E)\) and attain it, since f has good separable reduction. Thus the least coefficient toll for the named power \(F^j\) is exactly \(p^{\max(0,k-1-v_p(j))}\). Even a discount supplied by the graph relation can require payment before it is a common finite-depth read.

This answers the graph-relation comparison for the literal short-versus-long overlap and balanced ordinary weight cuts. It does not identify arbitrary higher-Witt filtration spaces or actual terminal witnesses across primes. The hypothesis is a graph factor with unit leading coefficient and squarefree reduction, precisely the local gate used in [the released Roth factorization](../sources/project11-roth-three-carriers-and-prime-field-descent.md).
