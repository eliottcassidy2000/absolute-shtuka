# Four locally liftable Frobenius faces do not glue

In the [degree-60 packet](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1b9a96ef2512e691c073491cd631c01cb9c23d64), put the named phases in order \((0,21,27,18)\). All **four** triples individually lift as lines to every \(5\)-adic precision. Yet **no** simultaneous lift makes the four points collinear modulo \(25\), even allowing arbitrary first-digit changes to both moving coordinates in the full degree-60 ambient ring. This is stronger than the private-axis failure, and gives a literal four-vertex face/gluing test.

The residue mark is \((1,x+z,y+z)\), with \(x^4=2\), \(y^5-y=1\), and \(z\) of degree three. On this quartet, \(z\) is fixed, the \(y\) addresses are \(y+j\), and the \(x\) multiplier residues are \(1,2,3,4\) for \(j=0,1,2,3\). In particular, the common residue line is unambiguous, even though the lifts need not glue.

## One linear functional detects failure to glue

Write \(X,Y,Z\) for the fixed lifts in the previous proof; \(w=[2]\), so \(w\equiv7\bmod25\). The \(X\) multiplier row is \(1,w,-w,-1\). Let \(U,V\) be the unrestricted residue corrections to \(X+Z,Y+Z\), so the corresponding lifted coordinates add \(5U,5V\). Write \(K=\mathbf F_{5^5}\) and let \(P:\mathbf F_{5^{60}}\to K\) be the normalized relative trace, which exists since the relative degree is 12. Apply \(P\) to the second coordinate equation and apply \(P\) after division by \(x\) to the first. Thus the effective corrections are \(u=P(U/x)\), \(v=P(V)\). Frobenius commutes with \(P\), and \(x\) is an eigenvector, so these projections give necessary equations **without any hypothesis** that the two corrections lie in small fields.

Let \(S\) on \(K\) be \(y\mapsto y+1\), and \(\delta=S-1\). Comparing phase 2 and phase 3 separately with the common chord from 0 to 1, eliminate the two free ratio digits from their moving coordinates. The equations reduce to
\[
 \delta(2+3\delta)u-\delta^2v=a,\qquad
 \delta(1+2\delta+4\delta^2)u-\delta^2(3+\delta)v=b ,
\]
where \(a=4y+2y^2+4y^3\) and \(b=2+3y+3y^2+2y^3\).
For a direct check of the constants, substitute \(\sigma Y=Y+1+5P_0(Y)\bmod25\), with \(P_0(y)=y+2y^2+2y^3+y^4\). The two \(Y\)-arm error values are \(P_0(y+1)-P_0(y)\) and \(P_0(y+1)+P_0(y+2)-2P_0(y)\); the \(X\)-arm error, after normalization, is 1 on each. Subtract 1 to obtain \(a,b\).

Eliminating \(u\) gives
\[
 \delta^3 S v=(2+3\delta)b-(1+2\delta+4\delta^2)a=1+3y^2.
\]
But the left has degree at most one in the basis \(1,y,\ldots,y^4\): each forward difference lowers degree, without reduction past degree four. So the coefficient of \(y^2\) is a single mixed obstruction. Full ambient shears cannot fix it.

## Each face separately works at all depths

For each ordered triple \(a_0<b_0<c_0\) of addresses \(0,1,2,3\), choose \(Y_t=Y+5tY^3\). Define its chord ratio \(\rho_t=(\sigma^{c_0}Y_t-\sigma^{a_0}Y_t)/(\sigma^{b_0}Y_t-\sigma^{a_0}Y_t)\). The denominator is a unit. The \(Xv\) arm on that face must solve
\[
 (\omega_{c_0}\sigma^{c_0}-\omega_{a_0}\sigma^{a_0})v
   -\rho_t(\omega_{b_0}\sigma^{b_0}-\omega_{a_0}\sigma^{a_0})v=0,\quad
 (\omega_j)=(1,w,-w,-1).
\]
Each residue operator is \(\delta\) times a unit polynomial in \(\delta\) (the coefficients of \(\delta\) are \(2,1,3,2\), respectively); hence it has rank four and constant kernel. For example the third face uses \(B-(3/2)A\), where \(A=\delta(2+3\delta)\) and \(B=\delta(1+2\delta+4\delta^2)\). The determinant modulo 125 has degree at most two in \(t\), and its values at \(t=0,1,2\), in face order \(012,013,023,123\), are
\[
 (0,100,75),\quad (0,100,75),\quad(0,75,25),\quad(0,25,50).
\]
These values certify coefficientwise that the divided determinant reduces to \(4t,4t,3t,t\), respectively. Hensel and the rank-four unit minor give a normalized unit solution \(v\equiv1\bmod5\) for every individual face. The replay tests every face through \(5^8\); the all-order conclusion uses Hensel, not extrapolation. Even a common donor is not, by itself, a common lifted first coordinate.

[Proof replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291e0ef7fe4dbeb893098745850d700bba8ff2d4/replay/degree60-four-faces-no-common-witt-line.cjs). Contrast the [private-axis secant](https://github.com/eliottcassidy2000/math/commit/54dae85de694f8c62c0e1c2aa0a867bcf3882f92) and the [general single-face donor graph](https://github.com/eliottcassidy2000/math/commit/330d27c9dd807d78bbc2f344258b918a14b40fe3). The [two-axis quotient translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) asks to compare both arms in the same frame; here the missed datum is a precisely specified coefficient in that comparison. This is a local test for a future source-derived gluing formalism, not an absolute shtuka or an obstruction to every possible choice of different frames.
