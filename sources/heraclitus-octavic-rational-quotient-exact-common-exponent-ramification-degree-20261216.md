# Exact ramification-degree cost of the full octavic valuation gate at rational dyadic units

For rational \(\beta\in(-2\sqrt2,2\sqrt2)\) with \(v_2(\beta)=0\), put
\[
W+2/W=\beta,\qquad U^2=1-2W,\qquad V^2=1-4/W,\quad L=\mathbf Q(W,U,V).
\]
The [marked degree-eight calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb45753062127f62cc9bd1647a1afe2dea0014ab/sources/octavic-rational-dyadic-unit-marked-lift-degree-eight.md) proves \([L:\mathbf Q]=8\) and \(e=f=2\) at both dyadic places. The proof below determines exactly how much more extension the original **common-exponent valuation necessity** costs. It does not produce a common-exponent equation or an absolute shtuka.

The actual tuple, up to permutation and multiplication by one scalar, is
\[
T=(2X^4Y^2,\ 2Y^2,\ -Y^4(X+1)^4,\ -(X+1)^4),
\quad W=2X/(X+1)^2=(Y+1)^2/Y.
\]
Indeed \(U=(1-X)/(1+X)\) and \(V=(Y-1)/(Y+1)\), so \(L=\mathbf Q(W,X,Y)\). This is the generic descent in [original M02276:216–241](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L216-L241). The call [M02276:294–305](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L294-L305) applies [M06116:13–23](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23): at each place outside the coefficient support, every tuple valuation minus the minimum tuple valuation is divisible by the same exponent \(N\). This is the [full four-coordinate test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cf09d4e3e664cf47c9ee606dae8684203b95d97/sources/heraclitus-octavic-common-exponent-return-address-radical-20261216.md), not just an order-eight veto.

## Compute the whole register in any extension field

All valuations below are additive and normalized to integral value group in the ambient field \(F\supset L\); set \(e=v(2)\) at a dyadic place.

- **Odd dyadic sheet, \(v(W)=0\).** One has \(v(X)=0\) and \(v(X+1)=e/2\), since \(v(X)\ne0\) in the defining formula would give \(v(W)=e+|v(X)|>e\). Also \(v(Y)=v(Y+1)=0\), by the \(Y\)-formula and the ultrametric inequality. The gap vector is \((0,0,e,e)\).
- **Even dyadic sheet, \(v(W)=e\).** The same formulas give \(v(X)=v(X+1)=v(Y)=0\) and \(v(Y+1)=e/2\). The gap vector is \((e,e,0,0)\). Both sheets exist over \(\mathbf Q_2\) by Hensel on \(T^2-\beta T+2\); exactly one root is odd. Thus the full test at either prime is *exactly* \(N\mid e\).
- **Odd integral prime of \(\beta\).** Away from 2, \(W\) must be a unit, since at nonzero valuation precisely one of \(W,2/W\) has a pole, with no cancellation. The two formulas give \(v(X)=v(Y)=v(X+1)=0\), so the gap register vanishes. This applies even at integral primes where a marked quadratic ramifies.
- **Odd denominator prime \(p\) of \(\beta\), \(a=-v_p(\beta)>0\).** Its two \(W\)-sheets over \(\mathbf Q_p\) have valuations \(a,-a\). To see splitting, substitute \(W=\beta z\); \(z^2-z+2/\beta^2\) has two simple residue roots, and the product of the \(W\)-roots is 2. On either sheet one marking is a square by Hensel (it is \(1\bmod p\)), while the other radicand has order \(-a\). The coefficient field is thus ramified of index \(e_0=2\) if \(a\) is odd, and unramified or trivial with \(e_0=1\) if \(a\) is even. In \(F\) the relevant gap is \(4a\,e(F/\mathbf Q_p)\), with just one nonzero coordinate: for \(v(W)>0\) use \(v(X)=\pm a\,e(F/\mathbf Q_p)\); for \(v(W)<0\) use \(v(Y)=\pm a\,e(F/\mathbf Q_p)\). Substitution in the other two coordinates cancels the common scale. Thus the test is exactly \(N\mid4a\,e(F/\mathbf Q_p)\).

Here \(e(F/\mathbf Q_p)\) always means the local ramification index of the chosen place, not a global degree.

## Optimal degree, not only a lower bound

Require the test at all places above each selected rational prime (the coefficient support is allowed to omit only some primes above a rational prime, but the degree claim below explicitly requires all). For the dyadic restriction put \(k_2=N/\gcd(N,2)\); for an odd denominator prime put \(k_p=N/\gcd(N,4a e_0)\); for an odd integral prime put \(k_p=1\). Let \(k\) be the least common multiple of the selected \(k_p\), with empty lcm 1. The **smallest possible ambient degree for this valuation test alone is \(8k\)**.

Necessity: for each selected place of \(L\) every relative local ramification index in \(F/L\) is divisible by its \(k_p\). Summing those indices times their residue degrees over the places above any single selected place gives \([F:L]\), so \(k\mid[F:L]\). Sufficiency: if \(k>1\), pick \(c\in\mathcal O_L\) with valuation one at the finitely many places with \(k_p>1\), by CRT modulo their squares. The polynomial \(Z^k-c\) is Eisenstein over each such local field; adjoining one root gives a degree-\(k\) global extension with total local ramification \(k\) at each. It realizes all required gaps. If \(k=1\), take \(F=L\).

For example, \(\beta=-1\) or \(-1+2/q\), \(q\) positive odd, are exactly the rational dyadic-unit extremal address and its approximants considered earlier. If 2 is uncharged, the minimal ambient degree for the gate is \(8N/\gcd(N,2)\), since each odd \(k_p\) divides \(k_2\). In particular the octic marked lift by itself is insufficient for every original common exponent \(N\ge7\). If 2 is charged but \(q=p^a\) is a fully uncharged odd prime power, the other exact cost is \(8N/\gcd(N,4a e_0)\).

The degree here is for the valuation necessity, not for all original coefficient conditions: unit Kummer classes, coefficient heights and support, and the global four-term theorem remain separate. The reading edition was unchanged at revision [32597ff](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/32597ffc52a93cf85719d9b621f626332f01f21e); the declaration references above are the original archive, not a modified Lean build.
