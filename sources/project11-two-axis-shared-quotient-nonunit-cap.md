# Two local quotients need not fit one short shared quotient

The original [M42316](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M42316.lean#L88-L145) gives divisibility modulo the two axes Y and X+Y in separate comparisons, linked by an involution. It does **not** assert their quotients are the same. This note prices that stronger shared-quotient request in the nonreduced [binomial pivot model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c6b81d4ce841aea2d91db82f4648838bd31851a/sources/project11-m42316-nonunit-binomial-pivot-exact-marked-obstructions.md). It complements the [single-axis short-tail restriction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05dbe87fc2049d0f98cbcde17480b0e3922598e6/sources/project11-m42316-short-quotient-cap-companion-module.md), rather than adding a requirement to the released field proof.

Over R=Z/p^e take h=p^a+y^d with a,d≥1, and seek one Q of capped degree satisfying hQ=F modulo both y^G and (1+y)^H, with G,H≥1. The moduli are comaximal. The second local quotient is unique because h(−1) is a unit. The first exists by the [rail evaluation condition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c6b81d4ce841aea2d91db82f4648838bd31851a/sources/project11-m42316-nonunit-binomial-pivot-exact-marked-obstructions.md).

## The exact common-tail test

Write D=G+H, T=min(d,G), and let Q₀ be one CRT lift of degree <D. On each rail j of length L_j, the kernel of p^a+Z modulo Z^L_j consists precisely of
```
t_j ( Z^(L_j−1) − p^a Z^(L_j−2) + ... + (−p^a)^(L_j−1) ),
t_j in p^max(0,e−aL_j) R .
```
To see this, work back from the top quotient coefficient through the homogeneous equations; the constant equation is p^(aL_j)t_j=0. Multiply this generator by y^j using Z=y^d, and let C_j be its degree-<D CRT lift with value zero modulo (1+y)^H. Then every shared quotient reduced modulo y^G(1+y)^H is uniquely
```
Q = Q₀ + Σ_(j=0)^(T−1) t_j C_j
```
with the displayed ideals, since t_j is the named terminal coefficient of its first-axis rail.

Take the T×T matrix M formed by the coefficients of C_j at degrees D−T through D−1. **M is invertible over R.** Mod p the first-axis generators are the T consecutive top monomials of the length-G jet (in some order). Their CRT lifts, which are simultaneously zero along the second axis, span exactly
```
y^(G−T) (1+y)^H · { polynomials of degree <T }
```
over F_p: divisibility by the two coprime factors and the degree bound give this space, and reduction along the first axis gives all top monomials. The displayed monic multiplier makes the top T coefficients an invertible triangular read. Hence, for a cap D−T−1, solve for the unique vector t=−M^(-1)top_T(Q₀) and test its **named** ideal memberships. There is now no remaining freedom; stricter caps just inspect the remaining coefficients of that same representative. For a looser cap, keep only the corresponding top rows of M and test solvability with the same coordinate ideals. This is an exact finite module test, not a blanket degree bound. Any solution below D must be one of these representatives, so no high-degree multiple of the product can repair a failed lower cap.

## Minimal fixture with the same local existence and different shared caps

Over Z/81, use h=3+y and G=H=2. There is one rail, and t must be a multiple of 9. A kernel lift is
```
C=(1+y)^2(−3+7y)=−3+y+11y²+7y³ .
```
Its first residue is y−3 and its second is zero. For F=h y³, the two local quotients exist with degree ≤1 on their respective axes; nevertheless a common quotient of degree ≤2 is impossible, because the highest coefficient is 1+7t. For F=9h y³ the highest term *can* be removed: t=45 gives Q=27+45y+9y², and no shared quotient of degree one exists since the coefficient of y² is still 9 after the unique highest-term correction. An exhaustive check of the nine permissible t values verifies both fixtures.

A separate observation about a single rail: if only K<L quotient coefficients are allowed, multiplication by p^a+Z produces no term above degree K. The coefficient of Z^K fixes the last admissible quotient coefficient, and backward recursion gives uniqueness. The exact condition is zero in all target degrees >K and F_j(−p^a)=0 in **R**, rather than mod p^min(e,aL). Thus granting the final coefficient changes the modulus in the obstruction, not just a dimension count.

This is the same logical distinction as the [MC3 simultaneous marked-ray test](https://github.com/eliottcassidy2000/math/blob/10068d4f51f199996321bac12e013cf92f985ad8/research/witt-simultaneous-height-budgets-exact-marked-ray-criterion.md): two affordable local objects need not share one bounded witness. Here the concrete coupling is the high-degree CRT read and its named kernel ideals. The [weighted elimination staircase](https://github.com/eliottcassidy2000/translations/commit/c88b31a98d24f18a5fdb5234680259f8a0c1acf6) keeps these cap questions separate from any proposed cross-prime height estimate. No released witness or stage is asserted to satisfy a new shared-quotient condition.
