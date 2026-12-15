# One integral squarefree-prime frame for the Roth form carry

The [Roth graph's first carry](../sources/project11-roth-first-witt-carry-exact-inseparable-lane.md) is \(C_{F,p}=(F(X^p,Y^p)-F(X,Y)^p)/p\). These p-dependent polynomials are not unrelated: they are the single-prime faces of a standard big-Witt ghost construction. What follows gives one common polynomial frame and an explicit normalized coefficient-height bound. It is not a gluing of the full terminal witness spaces. For context on Witt geometry with commuting Frobenius lifts, see [Borger, The basic geometry of Witt vectors, I](https://maths-people.anu.edu.au/~borger/classes/copenhagen-2016/references/BGWV1.pdf) and [Buium–Simanca, Arithmetic Laplacians](https://arxiv.org/abs/0805.0256) for the multi-prime derivative setting.

## Keep the named faces in one ring

In \(R=\mathbb Z[X,Y]\) take \(\phi_n F=F(X^n,Y^n)\), fixing coefficients. For squarefree n define \(b_1=F\) and
\[
 n b_n=\phi_nF-\sum_{\substack{d\mid n\\d<n}}d\,b_d^{n/d}.
\]
This is exactly the squarefree part of the standard big-Witt ghost coordinate relation. It is integral directly: reduce modulo a prime \(\ell\mid n\), drop terms with \(\ell\mid d\), and use the lower ghost relation for \(n/\ell\) followed by the modulo-\(\ell\) Frobenius. The numerator is then zero modulo every \(\ell\mid n\), hence divisible by n. If F is homogeneous of degree a, each \(b_n\) is homogeneous of degree na. For a single prime, \(b_p=C_{F,p}\) with the original marked axes unchanged.

For distinct p,q the common \(b_{pq}\) may be read in either order. For example with \(\delta_p(A)=(\phi_pA-A^p)/p\),
\[
 b_{pq}=\delta_p b_q+
 \frac{(F^p+p b_p)^q-F^{pq}-p b_p^q}{pq}.
\]
The correction is integral by reducing the numerator modulo p and modulo q. Exchange p and q for the other route. At three or more distinct primes all orders use the same ghost \(\phi_n F\) and the same faces indexed by proper divisors. This is a concrete compatibility for the marked graph carry, not an identification of the release's three-stage arithmetic comparison with big Witt vectors.

## The large product degree does not add normalized coefficient height

Write \(L=\|F\|_1\), the sum of absolute values of the integer coefficients, and assume \(L\ge2\). For squarefree \(n>1\) the following bounds hold in the original monomial frame:
\[
 \|b_n\|_1\le
 \begin{cases}
 2L^n/n & n\ \text{odd},\\
 3L^n/n & n\ \text{even}.
 \end{cases}
\]
In fact uniformly as squarefree \(n\to\infty\),
\[
 \|n b_n+F^n\|_1=O(L^n/n);
\]
for F with nonnegative coefficients this yields \(\|b_n\|_1=(L^n/n)(1+O(1/n))\).

Here is a direct majorant proof. Put \(a_d=\|b_d\|_1/L^d\). For an odd prime \(\ell\), pair the pure monomial terms of \(F^\ell\) with \(\phi_\ell F\): for any integer c, \(|c-c^\ell|=|c|^\ell-|c|\); the remaining mixed terms have total norm at most \(L^\ell-\sum |c|^\ell\). Thus \(a_\ell\le1/\ell\). At 2 the analogous triangle bound gives \(a_2\le(L^2+L)/(2L^2)\le3/4\). Use
\[
 n a_n \le 1+L^{1-n}+\sum_{1<d<n,\ d\mid n}d\, a_d^{n/d}.
\]

* For odd squarefree composite n≥15 each proper quotient is at least 3. Prime divisors contribute at most \(\sum_{d\ge3,\ d\ {\rm odd}}d^{-2}\le 1/9+1/6\). Composite divisors contribute at most \(8\sum_{d\ge15}d^{-2}\le8/14\) by induction. With \(L^{1-n}\le2^{-14}\) this is strictly below the budget 2.
* At n=6 the two terms cost at most \(2(3/4)^3+3(1/3)^2\), which fits 3. For even squarefree composite n≥10 the contribution of d=2 is at most \(2(3/4)^5<0.475\). The odd divisor \(d=n/2\) costs at most \(\max(1/5,4/15)\); other odd divisors have quotient at least 6, and sum to less than 0.007 (bound prime terms by \(d^{-5}\) for odd \(d\ge3\), composites by \(64d^{-5}\) for \(d\ge15\)). The term d=6, if present, has quotient at least 5, so contributes at most \(6(1/2)^5\). Remaining even divisors are \(d=2j\) with odd \(j\ge5\), so their contributions are at most \((27/4)\sum_{j\ge5,\ j\ {\rm odd}}j^{-2}\le0.945\). Together with \(L^{1-n}\), these fit the remaining budget 2.

For the refinement apply the recurrence to \(n b_n+F^n\). The ghost \(\phi_nF\) costs \(L^{1-n}\) after dividing the norm by \(L^n\). The divisor with quotient 2 costs at most \(18/n\). For quotients \(3\le q=n/d\le\sqrt n\), use \(d\,a_d^q\le3(3/\sqrt n)^{q-1}\), summing to \(O(1/n)\). Beyond \(\sqrt n\), all proper \(d>1\) have \(a_d\le3/4\), giving at most \(n^2(3/4)^{\sqrt n}\). The nonnegative case follows by the reverse triangle inequality. The case \(L=1\) consists of a signed monomial: beyond the possible negative-monomial coordinate at 2 the squarefree higher coordinates vanish.

Consequently the same named squarefree register at a pair of integers of size M costs at most \(a\log\max(1,M)+\log L+O(1/n)\) in log size **per product degree**, with no extra splitting field. Unnormalized height still grows with n. Most importantly, the carry in the released terminal rows is a ratio extracted using a source witness whose admissibility and integral height vary with p. The common big-Witt lift here covers the numerator graph datum \(C_{F,p}\), not that whole witness and not a completed absolute shtuka. The next comparison is to ask which other marked row data are functorial under these same integral ghost transitions.
