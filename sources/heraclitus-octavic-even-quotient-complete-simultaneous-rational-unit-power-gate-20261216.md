# Complete simultaneous dyadic power gate for rational even octavic quotients

Write \(W+2/W=\beta\), with \(\beta\in\mathbf Q\cap 2\mathbf Z_2\), and take the **named minimal marked completion** \(F\) of the [even rational field calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c03c7b58e6c7599944f76f15be59fb1f2caeb32f/sources/gauss-octavic-even-rational-dyadic-splitting-units.md). We ask whether one common \(\lambda\in F^\times\) and four rational \(2\)-adic unit coefficients put the four octavic coordinates into the same projective \(2^s\)-power chart. The coefficient units can be chosen in \(\mathbf Q\) in the positive cases. This is a local restriction of the power-coordinate setup in [original P.M06116:13–23](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23), applied to the actual tuple [P.M38354:12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17) and its [generic descent](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L216-L241). The original problem allows nonrational coefficient units and field extensions, which are not excluded here.

**The complete answer in this named completion is:**

| even \(\beta\) | largest simultaneous power of two |
|---|---:|
| \(\beta\equiv2\pmod4\) | \(1\) (even simultaneous squares fail) |
| \(\beta\equiv4\pmod8\) | \(2\) |
| \(\beta\equiv0\pmod8\), including \(0\) | \(4\) |

The middle obstruction independently matches [Euler's cross-pair fourth-power veto](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6916271fbf0949111bb62cf7d7568f86ebaec9fe/sources/octavic-even-return-cross-pair-fourth-power-veto.md). The first exclusion and the last sharp positive result complete the other residue classes. Odd factors of the exponent make no additional local restriction because the ratios and allowable coefficients have residue one and odd powers act invertibly on principal units.

## Separate three ratios, not two

Write \(A=2/W\), so \(A+W=\beta, AW=2\), and use \(X+X^{-1}=A-2\), \(Y+Y^{-1}=W-2\). On dividing the source tuple by its second coordinate one gets
\[
(X^4,1,K,K/Y^4),\qquad
K=-\frac{2}{W^2}(XY)^2=(1-\beta/W)(XY)^2 .
\]
Projective membership is exactly that \(X^4,Y^4,K\) lie in the subgroup \(\mathbf Z_2^\times(F^\times)^{2^s}\). There is no extra compatibility when the three tests all pass, since one can choose each normalized coordinate coefficient by multiplying or dividing the three rational units. The [marked within-pair theorem](https://github.com/eliottcassidy2000/math/blob/25c0a1b8b13f4f1fe85ebd271b00245086e7b250/research/octavic-even-address-sharp-rational-pair-power-depth.md) gives their thresholds; the missing one is \(K\). Inverting a reciprocal lift changes \(K\) by a within-pair ratio, so the simultaneous test is independent of this convention.

If \(\beta\equiv2\pmod4\), \(F/\mathbf Q_2\) is dihedral of degree eight. Its three quadratic subfields have squareclasses \(\beta^2-8,\ 9-2\beta,\ (\beta^2-8)(9-2\beta)\). Indeed the ramified \(W\)-field and unramified field of the product radical are distinct, and a dihedral group of order eight has exactly three index-two subgroups. Each class has even dyadic valuation: \(v_2(\beta^2-8)=2\), and \(9-2\beta\) is a unit. If \(K/r\) were square for a rational unit \(r\), then \(-2/r\) would also be square in \(F\). This has odd dyadic valuation in \(\mathbf Q_2\) and would generate another quadratic subfield, impossible. Both within-pair fourth powers are automatic in this residue class, so the obstruction is genuinely across the two pairs.

## The cross gate on the cyclotomic branch

Suppose \(\beta\equiv0\pmod4\), so \(F=\mathbf Q_2(\zeta_8)\), and normalize \(v(2)=4\). Choose the reciprocal signs so that \(S=XY\) has trace
\[
S+S^{-1}=q=3-\beta\pm\sqrt{9-2\beta}\ \in 4\mathbf Z_2 .
\]
This identity follows by multiplying the trace equations and the two marked radical differences: the trace of the product is \(((A-2)(W-2)+2uv)/2\), with \(uv=\pm\sqrt{9-2\beta}\). The other trace has valuation exactly one, and their product is \(\beta(\beta-4)\). If neither factor vanishes, \(v_2(q)=v_2(\beta)+v_2(\beta-4)-1\). At \(\beta=0\) or 4 choose \(q=0\).

For \(\beta\ne0\) put \(k=v_2(\beta)-1\ge1\), and take \(Q=-K\). Since \(S^2+1=qS\),
\[
K+1=\beta/W+qS(1-\beta/W),\qquad
v(K+1)=4k+2.
\]
In fact the second summand has valuation at least \(4k+8\) (or vanishes). Rational unit differences from \(-1\) have 4-divisible valuation, so the best possible contact of \(K/r\) with 1 is \(4k+2\). This is already the middle-row fourth-power obstruction when \(k=1\), because fourth powers up to rational sign have depth at least 10. More generally the **chosen** cross representative has exact depth \(k\) in the rational-unit-adjusted power test:

- **Veto at \(2^{k+1}\).** An arbitrary principal root can be adjusted into \(U_3\) by an eighth root of unity, since these exhaust \(U_1/U_3\). Its \(2^{k+1}\)-st power is changed by at most a rational sign because \(k+1\ge2\). Starting in \(U_3\), the first square has depth at least 6, then each square adds 4. The resulting depth is at least \(4k+6\), too high.
- **Attainment at \(2^k\).** For \(k=1\), \(K=(\sqrt{-2}\,XY/W)^2\) is already square. For \(k\ge2\) write \(\pi=\zeta_8-1\). The two digits of \((Q-1)/2^k\) through \(\pi^3\) are \(\pi^2+\pi^3\), since the leading summand is \(-(\beta/2^{k+1})A\); the other summand vanishes at this precision, and \(A\equiv\zeta_8-\zeta_8^{-1}\bmod\pi^4\) by the even-address calculation in the within-pair theorem. These are exactly the two digits of \(((1+\pi^3)^{2^k}-1)/2^k\): terms of degrees one and two contribute \(\pi^3+\pi^6/2\) modulo \(\pi^4\), higher terms vanish. After removing that \(2^k\)-power the ratio lies in \(U_{4k+4}\). Multiplying by \(1\) or \(1+2^{k+1}\) clears the one remaining digit and leaves \(U_{4k+5}\), which consists of \(2^k\)-powers from \(U_5\) by the stable square map. All rational corrections used here are signed rational integers or their inverses.
- If \(\beta=0\), choose \(q=0\), so \(K=-1\) and the cross test is unrestricted.

Finally, \(\beta\equiv4\bmod8\) has \(k=1\) and within-pair power depth at least three (unrestricted at \(\beta=4\)); \(\beta\equiv0\bmod8\) has within-pair power depth exactly two and cross depth at least two. This gives the table including \(\beta=0\). In particular the family attaining the valuation bound with arbitrary algebraic-unit coefficients cannot serve unchanged as a sharpness example with rational unit ratios for large dyadic power: at \(\beta=12,20\), the two within-pair tests can be made deeper, but the complete chart stops at squares.

These are exact local statements for the given marked completion and rational ratios. They make no field-extension exclusion, no global rational-coefficient realization, and no claim to recover the missing absolute-shtuka definition.
