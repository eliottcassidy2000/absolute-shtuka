# Exact integral flat jets for the Gaussian integers

This develops a small source-backed test for the project. In the [MIT Lean corpus](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), `Arithmetic/project-02/src/P/M28987.lean`, `w439130.w906888.w780992` asks for an integral polynomial representative of a ring element whose formal Taylor expansion is constant through degrees less than \(m\), in each generating tuple. The distinction from an ordinary diagonal power is real already in \(\mathbb Z[i]\).

Put \(R=\mathbb Z[i]\). For \(m\ge1\), write \(C_m\) for that integral flat-representative set. Let \(I\) be the kernel of multiplication \(R\otimes_{\mathbb Z}R\to R\), and write \(D_m=\{z:1\otimes z-z\otimes1\in I^m\}\). Write \(s_2(n)\) for the number of ones in the binary expansion of n.

**Theorem.**
\[
C_m=\mathbb Z+2^{\,2m-2-s_2(m-1)}\mathbb Z\,i,\qquad
D_m=\mathbb Z+2^{\,m-1}\mathbb Z\,i .
\]
Thus the two agree through \(m=2\), and differ strictly at every \(m\ge3\). In the first separating example, \(4i\) passes the diagonal test through degree two, but **no** integral polynomial representative has a flat Taylor expansion through degree two at \(i\); \(8i\) does. The integral/Taylor quotient inside the ordinary diagonal chart has index \(2^{m-1-s_2(m-1)}\).

## One polynomial suffices to test all generating tuples

If a polynomial \(P(T)\in\mathbb Z[T]\) represents \(z\) and \(P(i+U)\equiv z\pmod {U^m}\), take any generating tuple \(s\) of \(R\). Choose \(A\in\mathbb Z[T_1,\dots,T_r]\) with \(A(s)=i\). Substitute \(U=A(s+X)-i\), which has zero constant term. Then \(P(A(s+X))\) is flat modulo total degree \(m\), proving the all-tuples condition. The converse uses the one-element generating tuple \(s=(i)\).

## The minimum integral denominator

Write \(z=a+bi\). An integral polynomial with the required Taylor jet at \(i\) also has the conjugate constant jet \(a-bi\) at \(-i\). Divide it by the monic \((T^2+1)^m\); its remainder is still integral. Over \(\mathbb Q(i)\) there is exactly one remainder of degree \(<2m\) with the two jets, namely \(a+bi H_m(T/i)\), where \(H_m(\pm1)=\pm1\) and its other first \(m-1\) Taylor coefficients at both endpoints vanish.

Let \(n=m-1\), and put
\[
F_m(u)=\sum_{j=m}^{2m-1}{2m-1\choose j}u^j(1-u)^{2m-1-j}.
\]
It is 0 modulo \(u^m\) and 1 modulo \((1-u)^m\) by the binomial theorem. Thus \(H_m(x)=2F_m((x+1)/2)-1\); all its denominators are powers of two. Differentiating the binomial tail telescopes to
\[
H'_m(x)=C(1-x^2)^n,\qquad C=\frac{(2n+1){2n\choose n}}{2^{2n}}.
\]
The polynomial is odd, since it has even derivative and opposite endpoint values. Its coefficient at \(x^{2j+1}\) is \(C(-1)^j{n\choose j}/(2j+1)\). The factor \(i\) in \(iH_m(T/i)\) cancels these alternating signs. No coefficient has smaller 2-adic valuation than the linear one, since \({n\choose j}\) is integral and \(2j+1\) odd; no coefficient has an odd prime in its denominator by the binomial-tail formula. Legendre's factorial valuation gives \(v_2{2n\choose n}=s_2(n)\). Hence the unique remainder becomes integral exactly when \(2^{2n-s_2(n)}\mid b\). This is both necessity and a constructive sufficiency.

## The ordinary diagonal power

Write \(X=1\otimes i-i\otimes1\). Then \(R\otimes_{\mathbb Z}R=R[X]/(X^2+2iX)\) and \(I=(X)\), with \(1,X\) an \(R\)-basis. Therefore \(I^m=(-2i)^{m-1}RX\) and the diagonal difference of \(a+bi\) is \(bX\). This gives the smaller exponent \(m-1\).

The difference is an explicit source-level test of any proposed arithmetic geometry: the diagonal ideal allows coefficients from the first copy of \(R\) in its relation reductions, whereas the flat Taylor representative requires **one integral polynomial** to give both complex-conjugate jets. Collapsing those two demands forgets a computable binary carry. This is an extension of the released jet construction, not a claimed definition of the absolute shtuka as a whole.

[Exact replay](gaussian_flat_jets.py) checks the unique rational remainder, divisibility cost, and every required Taylor coefficient at the Gaussian point through \(m=64\).
