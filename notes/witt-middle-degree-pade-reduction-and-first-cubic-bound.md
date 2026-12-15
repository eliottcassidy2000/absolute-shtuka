# Two coupled Padé systems govern the next Witt-frame degree band

The [first border](./witt-four-frame-border-loewner-test-and-fifth-frame-obstruction.md) and [Euler's first cubic obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1797299420326489) use the two original slot walls and marked nonzero Teichmüller shears. In the same finite length-two model, the entire next band \(3p\le W<4p\) reduces to two linked Padé systems. This also gives an exact dimension at \(3p\) for two shears and a stronger range of vanishing when there are more shears. It is not a change to the released ABC proof's three frames.

## Reduction in the full band

Write \(W=3p+s\), \(0\le s<p\), set \(y=1\), and write \(D=a-x^p b\). Let \(\Lambda\subseteq\mathbb F_p^\times\) be the shear slopes, with at least two. The only possible cubic digit terms after the original walls are \(a^2b\,C(x)+ab^2\,C'(x)\), with coefficients of degree \(\le s\). The \(B^3\) coefficient of any shear is \(\lambda^2 C+\lambda C'\) modulo \((x-\lambda)^p\). As the degree is less than \(p\), two slopes kill both coefficients. (Here \(C'\) is a name for the second coefficient, not a derivative.)

The initial quadratic part is \(Ua^2+W_1ab+x^p Vb^2\), with \(\deg U,\deg V\le s\), \(\deg W_1\le p+s\). The \(B^2\) equation on each slope implies \(W_1+\lambda U+V\equiv0\bmod(x-\lambda)^p\). Thus \(W_1+x^p U+V\) is divisible by two coprime powers of degree \(p\), and has degree \(<2p\), so is zero. The quadratic part is exactly \(D(Ua-Vb)\).

Write the rest as \(P a+x^p Q b+x^p J\), with \(\deg P,\deg Q,\deg J\le p+s\). Put \(E=P+Q\), \(T=x^p U-V\), and \(L_\lambda=\sum_{i=1}^{p-1}(x/\lambda)^i/i\). In a shear, modulo \((x-\lambda)^p\),
\[
a=A+\lambda B+\lambda L_\lambda,\qquad b=B,\qquad
D=A+\lambda L_\lambda .
\]
All terms containing \(A\) already have the first-slot weight required. The linear \(B\) and scalar equations are exactly
\[
E+T L_\lambda\equiv0,\qquad
J+P L_\lambda+\lambda U L_\lambda^2\equiv0
\quad\bmod(x-\lambda)^p \qquad (\lambda\in\Lambda).
\]
These conditions are also sufficient. This is an exact two-stage compression: the first Padé pair must have the sparse \(T=x^p U-V\) shape, and its top half \(U\) is a fixed inhomogeneous source for the second. Ignoring that source would not be a valid upper-band decoder.

## Vanishing deeper in the band

For a homogeneous pair \(J+P L_\lambda\equiv0\) with degrees \(\le r\), the polynomial \(x(J'P-JP')-P^2\) is divisible by \((x-\lambda)^{p-1}\) for every marked slope. Its degree is at most \(2r\). As before, it cannot vanish identically for a nonzero pair, since a rational derivative cannot be \(1/x\).

Apply this first to \((T,E)\) (with \(r=p+s\)); if \(|\Lambda|(p-1)>2(p+s)\), then \(T=E=0\). This implies \(U=V=0\), and the second system is homogeneous, so it also vanishes. In particular:
- Three shears give no sections for \(s<(p-3)/2\).
- Four give none for \(s<p-2\).
- At least five, when available, give none in the whole band \(3p\le W<4p\).

These are proved exclusions, not assertions that the first remaining boundary is attained.

## At weight \(3p\), two shears always give exactly two sections

At \(s=0\), \(U,V\) are constants. Differentiating the first congruence forces \(xE'-(\lambda U-V)\) divisible by \((x-\lambda)^{p-1}\) at each of two slopes, and \(\deg(xE')\le p-1\). Therefore \((xE')'\) has two roots of multiplicity \(p-2\) and is zero. Since \(xE'\) has no constant term and degree \(<p\), it is zero. The two distinct \(\lambda\) then give \(U=V=0\), and \(E\) is a polynomial in \(x^p\) of degree at most one, vanishing at the two residues, so \(E=0\).

It remains to count the homogeneous polynomial pairs of degree \(\le p\). Normalize the slopes to \(1,\lambda\), and write \(P=P_0+u x^p,\ J=J_0+v x^p\) with \(\deg P_0,\deg J_0<p\). Matching the remainders of the two equations eliminates \(J_0\). The remaining matrix on \((P_0,u,v)\) is the old \(p\)-row border matrix on \(P_0\), with two extra columns, one of which (the \(v\)-column) is \((1-\lambda)e_0\). If the border matrix was invertible it already has full row rank. If it was singular, it had nullity one and is row-equivalent by the diagonal scaling \(\lambda^i\) to the symmetric matrix in the previous note. Let \(P_*\) be the resulting right kernel vector, with polynomial \(J_*\). At the old border,
\[
x(J_*'P_*-J_*P_*')-P_*^2
=-P_{*,p-1}^{\,2}(x-1)^{p-1}(x-\lambda)^{p-1}.
\]
Evaluating at zero gives \(P_*(0)^2=P_{*,p-1}^{\,2}\ne0\). The old left kernel thus also has nonzero zeroth coordinate, so the new \(v\)-column restores full row rank. There are \(p+2\) unknowns and \(p\) independent equations, exactly two free sections, and \(J_0\) is recovered uniquely. In particular even a slope pair missing the earlier border has precisely two sections one unit higher.
