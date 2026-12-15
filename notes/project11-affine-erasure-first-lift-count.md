# First-lift test for the exceptional affine erasure polynomial

Use the [degree-p affine-family diagnostic](https://github.com/eliottcassidy2000/math/blob/838ec9cac4ffaa76b474031c7d01cde94182a3cd/research/project11-affine-equalizer-witt-erasure-blind-classification.md). Fix p and an integral polynomial F in d affine parameters of total degree ≤p. The result also holds over Z_p. Affine parameters here are allowed to range over their complete lifts, not over an unspecified constrained arithmetic family.

**Sharp full-bank classification.** F vanishes as a function modulo p² if and only if, as a polynomial modulo p²,

    F = p ∑ b_i (t_i^p − t_i),    b_i in F_p.

To see this, universal mod-p blindness first gives either the zero reduced polynomial or the nonzero reduced polynomial L^p−L, with L a homogeneous linear form over F_p, by monomial reduction. In the second case ∇F≡−∇L mod p. At every residue parameter t0 and every v mod p,

    F(t0+p v)/p ≡ F(t0)/p − L(v) mod p.

Thus the p² bank is never blind everywhere. In the first case F=pG in the coefficient ring and the same degree-p reduction applied to G proves the classification. The order of multiplication by p and polynomial reduction matters.

**Exact counts in the nonzero exceptional case.** At each t0 mod p, including every all-unit label point in the original test, exactly one affine hyperplane of lifts mod p² continues to give zero: p^(d−1) out of p^d. All other lifts have valuation exactly one; unit labels stay units. More generally for h≥1 the number of lifts of t0 modulo p^h with F=0 mod p^h is exactly p^((h−1)(d−1)). Each surviving lift has exactly p^(d−1) further lifts because the derivative at the same residue keeps its nonzero value. This identifies the actual marked exceptional direction L, not just a count. It works for every integral coefficient lift of the exceptional polynomial.

At the p=11 fixture in the cited note, the derivative of the reduced exception −2(t^11−t) is 2. Each of its two allowed base parameters admits one blind lift mod 121 and ten lifts with valuation exactly one, regardless of the coefficient lift. A restriction on the allowed parameter digits can force the one blind lift; conversely an allowed affine direction with L(v) nonzero always gives a detecting digit. So this is a test for the proposed integral comparison family, not evidence that the released Project 11 equalizer permits any such shift or reads mod p².
