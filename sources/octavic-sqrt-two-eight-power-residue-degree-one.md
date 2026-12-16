# The sqrt(2) example already fails the eighth-power test in residue degree one

Use the [balanced principal-unit calculation](https://github.com/eliottcassidy2000/math/blob/22bc1c77360f96fa14bda40038e729f7c5efd011/research/octavic-balanced-dyadic-principal-unit-gate.md) with W=√2 and X+X^(-1)=W−2. In a dyadic field K containing this chart with e=4 and residue field F2, there is no rational unit r with X^4/r an eighth power. This applies in particular to the degree-four field Q2(W,X): the return equation makes v(X−1)=e/4, and the field has degree at most four, so e=4 and the residue degree is one.

Write U_i=1+𝔪^i. Three squarings take U_2 into U_12: the valuations are at least 4,8,12 by v(z(2+z))≥min(2v(z),e+v(z)). Since X−1 is a uniformizer and the residue field is F2, U_1/U_2 is represented by 1 and X. Every unit is principal, so every eighth power is congruent to 1 or X^8 modulo 𝔪^12. Consequently X^4/r an eighth power would force X^4 or X^(-4) to agree with r modulo 𝔪^12. The earlier exact calculation gives max over rational units r of v(X^4−r)=11 (from v(X^4+5)=11 and the rational valuations being multiples of four). Inversion gives the same maximum for X^(-4). Both residue branches are excluded.

The argument uses the actual first unit digit, not just its valuation. In larger unramified extensions there are more representatives for U_1/U_2, so this proof does not decide their eighth-power test, nor does it exclude ramified coefficient ratios.

## Odd unramified degree: the same two branches suffice

In fact the exclusion holds in any e=4 field with *odd* residue degree f. Remove the Teichmüller part of the root, since the target is a principal unit and eighth powers are injective on the odd-order residue group. Put π=X−1. The principal-unit calculation gives π⁴/2 ≡1 in the residue field (both have valuation four). For z=1+aπ modulo 𝔪², two squarings give z⁴=1+a⁴π⁴ modulo 𝔪⁵ and the third gives

    (z⁸−1)/π⁸ ≡ a⁸+a⁴.

If z⁸=X⁴/r for rational r, then z⁸ is 1 modulo 𝔪⁸. Also the displayed digit must lie in F₂: X⁴+5 has valuation 11, so after division by π⁸ its contribution is zero, while (−5−r)/π⁸ comes from a rational number of valuation at least 8, and 4/π⁸ has residue 1. The absolute trace of a⁸+a⁴ is zero. When f is odd, its only possible value in F₂ is therefore zero, forcing a=0 or 1. The original two-representative argument now applies even in the larger field. For even f the only additional candidate first digits are the two primitive elements of F₄: if a⁸+a⁴=1, then (a⁴)²+a⁴+1=0, and conversely. This is an exact reduction to four first digits, not a sufficiency claim.
