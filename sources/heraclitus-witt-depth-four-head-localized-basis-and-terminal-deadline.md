# Depth-four Witt basis after head localization, with a sharp terminal deadline

18 December 2026. The external [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md#how-the-certificate-enters) is unchanged. This extends the [original depth-four logarithmic repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cb6bbbf21c93aee02dcdbd275a586bff415466b/sources/heraclitus-original-witt-depth-four-logarithmic-jet-and-probe-absorption.md) in the original one-sector e=2 calculation, with odd p. Put h=p³. No joint chart or original slot cap is assumed.

## Exact basis after inverting the collapsing head

Use the original four coordinates X,Y,Z,J and the previous named polynomials R,H, with weighted degrees (1,p,p²,h,2p²,3h). Invert X. A no-cancellation basis is

    X^a Y^b Z^c R^f H^g,  a∈Z, 0≤b<2p, c,f,g≥0,

tensored with ordinary spectator monomials. The raw order of this monomial is 2a+pb+3p²f+5hg; the order of a finite sum is the minimum among its nonzero coefficients.

Indeed the relation defining H is linear in J with invertible leading coefficient X^(2h), and the defining relation for R is monic in Y after division by a unit. These two eliminations give the algebraic basis. In the residue, R supplies a fresh u' and H a fresh u'', while head residue exponents are b+2pc and a+pb+p²c. They determine b,c,a in that order even with a negative; the free named residues for R and H and the independent spectators then prevent cancellations. Probe absorption from the preceding source pass makes this valid for the full one-sector local filtration, not only the center with the probe set to zero. Inverting X is essential to this basis claim.

## Terminal-linear polynomials: exact decision rule without inverting the final answer

Write H=X^(2h)J−P with P a polynomial in X,Y,Z. For any nonzero head multiplier A in K[X,Y,Z], expand L=A X^(−2h)P in the **depth-three** basis with a∈Z and b<2p. Let ν_- be the smallest raw order of a term in this normal form with negative X exponent (infinity if none). Then the exact maximum over all polynomial B in the original head coordinates is

    max_B val(AJ+B) = min(val(A)+h, ν_-).

This is a finite criterion, not a claim that localization preserves the original slot caps. The H part of AJ+B in the localized basis is X^(−2h)A H, of order val(A)+h. No polynomial in head coordinates cancels it. The polynomial head subring is **exactly** the span of terms with nonnegative X exponent in its depth-three normal form: the Y-reduction is monic and never divides by X, and every such monomial lies in the original subring. Thus subtracting the nonnegative part of L is optimal; the negative part precisely prices failure to reach the terminal read. If A is homogeneous, this optimal B is homogeneous at the same total weight as AJ.

## Closed formula for each named head monomial

Take A=X^a Y^b Z^c R^f in the original normal form, with a≥0. Let k=(p−1)/2 and K=k+[b≥p]. Put v=2a+pb+3p²f. Then the optimal raw order is

    v+h, if a≥2h;
    v+p² max(0, floor(a/p²)−2p+K+1), if a<2h.

In particular no monomial multiplier in the original normal form reveals the fourth residue at its full order unless it contains X^(2h). At p=5 with A=X^a, exponents a=199,200,225,249,250 give exact best raw orders 398,425,500,548,625. The jump from the last incomplete layer is real.

To verify the formula, use the canonical normal form Y^(2p)=4(X^(p²)Z−R) in the head part of J:

    X^(−2h)P = −αZ^p + (1/2)X^(−2h)Y^(p²)R^p
                   − Σ_(j=1)^(p−1) (1/j)X^(−jp²)Z^(p−j)R^j.

After multiplication by A, the middle term requires reducing Y^(p²+b). Its reduced Y exponent is b+p modulo 2p. The binomial expansion has j=0,…,K, all with nonzero coefficients, X exponents a−2h+(K−j)p² and raw orders v+jp². The two kinds of terms have different reduced Y exponents, b versus b+p mod 2p, so cannot cancel each other. If the middle term first fails at j=0 it already pins the maximum to v. Otherwise a≥(2p−K)p², which is strictly greater than (p−1)p², and every logarithmic term has nonnegative X exponent. The first remaining negative exponent in the middle expansion is at j=floor(a/p²)−2p+K+1, or none when a≥2h. As K<p, all failing middle terms occur before the independent H read. This proves sharpness.

## Source distinction

This calculation follows [the original w530030 definition](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37), its [sector map](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37), and the [original Witt derivative power identity](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L94-L104). Under that identity the last terminal operator reads A from every terminal-linear AJ+B, independent of whether the center valuation sees its fourth digit. Thus a derivative-based read and a valuation-preserving read have demonstrably different budgets. The closed formula is for normalized monomial multipliers; combinations are governed by the exact Laurent-pole test, not by taking the maximum of their separate deadlines. This is an exact one-sector extension, not a fresh Lean build or an absolute-shtuka definition.
