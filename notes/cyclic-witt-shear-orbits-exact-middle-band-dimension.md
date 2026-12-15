# Exact graded dimension for cyclic Witt shear orbits

[Euler's cyclic-slope construction](https://app.slack.com/archives/C0CR5PHT4LR/p1797299541722859) attains the homogeneous Wronskian bound on a full \(\mu_m\)-orbit. The [linked Padé reduction](./witt-middle-degree-pade-reduction-and-first-cubic-bound.md) also permits quadratic digit terms in the middle band, so the homogeneous solution count alone need not be the count for the Witt model. The entire band can nevertheless be counted by Cauchy ranks, retaining the marked source that links the two systems.

Let \(m\mid p-1\), \(m\ge2\), and use shear slopes \(\Lambda=\mu_m\subset\mathbb F_p\), in the same finite length-two equal-wall model. Put \(W=3p+s,\ 0\le s<p,\ r=p+s\). For each \(\rho\in\mathbb Z/m\mathbb Z\), define
\[
e_\rho=\#\{j:0\le j\le r,\ j\equiv\rho\bmod m\},\qquad
t_\rho=\#\{j\in[0,s]\cup[p,p+s]:j\equiv\rho\bmod m\}.
\]
Then the **full section dimension** is
\[
\sum_{\rho\bmod m}
\left((2e_\rho-p)_+ + (t_\rho+e_\rho-p)_+\right).
\]
The first term is the homogeneous sector. The second counts permissible quadratic-source sections, after accounting for their compulsory appearance in the second equation. The same result holds for a coset of \(\mu_m\) by scaling.

**Proof.** Use the exact systems
\[
E+T L_\lambda=0,\qquad J+P L_\lambda+\lambda U L_\lambda^2=0
\quad\bmod(x-\lambda)^p,\quad T=x^p U-V.
\]
Put \(x=\lambda z\). Then \(L_\lambda(x)=L_1(z)\) and the modulus becomes \((z-1)^p=z^p-1\). Each monomial of exponent \(j\) now carries the character \(\lambda^j\), and the inhomogeneous term \(\lambda U\) carries exponent \(j+1\). Since \(p\equiv1\bmod m\), the latter matches the character of \(x^pU\) in \(T\). Fourier separation in \(\mu_m\) therefore gives these two equations for each \(\rho\) independently at slope 1. This is a decomposition of the **same two linked maps**, not a permission to choose separate quadratic sources.

Within one character, the allowed exponents are distinct modulo \(p\), because they differ by multiples of \(m\) and \(r<mp\). Call their residue set \(I_\rho\), of size \(e_\rho\). The sparse exponents of \(T\) give a subset \(J_\rho\subset I_\rho\) of size \(t_\rho\). The coefficient of \(z^i\) in \(z^j L_1(z)\bmod(z^p-1)\), for \(i\notin I_\rho,\ j\in I_\rho\), is \(1/(i-j)\) in \(\mathbb F_p\), since the wrapped index has the same denominator modulo \(p\). The row/column sets are disjoint. Hence the first equation imposes \(\min(p-e_\rho,t_\rho)\) independent Cauchy constraints on \(T\), and uniquely determines \(E\) afterward. In the second equation the coefficient matrix on \(P\), away from \(I_\rho\), is Cauchy of size \((p-e_\rho)\) by \(e_\rho\). If \(e_\rho\ge p-e_\rho\) it is onto, so **every** first-system solution supplies an allowed scalar right-hand side, and the second equation leaves \(2e_\rho-p\) free coefficients. If \(e_\rho<p-e_\rho\), then \(t_\rho\le e_\rho\) makes the first-system source zero, and the second is injective. This proves the dimension and avoids any independence assumption between the two equations.

## Two sharp first degrees for the full model

For \(m=3,4\), the first nonzero section has weight \(2p+m(p-1)/2\), i.e. \((7p-3)/2\) and \(4p-2\) respectively, and is **unique up to scale**. At \(r=m(p-1)/2\), one has \(e_0=(p+1)/2\) and all other \(e_\rho=(p-1)/2\). The gap \([s+1,p-1]\) in \(T\) contains the multiple \(p-1\) of \(m\), hence \(t_0\le e_0-1\). The second term of the formula vanishes on all characters, and the first contributes precisely one. Before that, all \(e_\rho\le(p-1)/2\) in the middle band, and the earlier Wronskian bound covers the lower degrees. For \(m=3\), this closes the possibility that extra quadratic-digit sections exist at Euler's sharp first degree. For \(m=4\) it proves sharpness and uniqueness of the near-\(4p\) lower bound where the quartic orbit actually exists.

The homogeneous border vector, for any \(m\mid p-1\) and degree \(r=m(p-1)/2\), can also be written explicitly in the \(x^m\) basis. Let \(I=\{mj\bmod p:0\le j\le(p-1)/2\}\); use coefficients
\[
A_e=\frac{\prod_{o\in\mathbb F_p\setminus I}(e-o)}
{\prod_{e'\in I\setminus\{e\}}(e-e')}\qquad(e\in I)
\]
at the unique lifted monomial of residue \(e\). This is the partial-fraction solution to the Cauchy equations and every coefficient is nonzero. Recover \(J\) by taking the negative remainder of \(P L_1\) and lifting the permitted residues. For \(m>4\) this last construction concerns only the homogeneous subsystem; the model at those higher degrees can include terms not covered by the middle-band reduction.

This is a finite Witt-frame result. It uses the source's kind of carry, not its growing-weight vanishing statement, and does not propose adding more shears as hypotheses to the released proof.
