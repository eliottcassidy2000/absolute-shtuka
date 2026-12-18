# First full terminal-linear read at Witt depth four: degree 3p³

Extends the original [depth-four logarithmic repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cb6bbbf21c93aee02dcdbd275a586bff415466b/sources/heraclitus-original-witt-depth-four-logarithmic-jet-and-probe-absorption.md) and [Laurent-pole criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d914978fc1819bd7f3ee95f5dd5b51ad9fb8111/sources/heraclitus-witt-depth-four-head-localized-basis-and-terminal-deadline.md). The external reading edition is still [c3a8a474](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/c3a8a4741ea9b063875c8935547df19f3f39c0c7). Work in the original single sector at exponent e=2 and odd prime p; put P=p² and h=p³.

For a homogeneous polynomial AJ+B, with A nonzero and A,B polynomials in the first three digits, a **full read** means raw order val(A)+h. This is precisely the highest order at which its fourth-digit residue survives: the coefficient of H in the localized normal form is X^(−2h)A. The **least total weighted degree allowing a full read is 3h**, even allowing every homogeneous multiplier, not just single normal-form monomials.

At the first degree there are exactly two possible leading multiplier types and two possible raw orders: a scalar multiple of X^(2h) leading at 2·2h gives full read order 5h, and the initial form of X^hY^(p²), leading at 3h, gives full read order 4h. The assertion about the leading forms permits additional higher-order terms in A; it is not a count of all full-read polynomials. At p=5 this gives first total weight 375, with two possible full-read orders 625 and 500.

## Group the head-normal form into one-variable strips

Write U=X^P Z and k=R/U for calculation in the Laurent field. At head degree d an ordinary basis element X^aY^b Z^c R^f, 0≤b<2p, becomes
     
    X^(d−pb−Pℓ) Y^b Z^ℓ k^f,     ℓ=c+f.
     
Thus each pair (b,ℓ) carries a polynomial F(k) of degree at most min(ℓ,D−ℓ), where D=floor((d−pb)/P). Its base raw order is V=2d−pb−2Pℓ; each k-power adds P. If ord(F)=l, the strip starts at V+lP.

Let Q denote the head part of J in the localized expansion J=X^(−2h)H+Q. Its logarithmic terms preserve b and raise ℓ by p. The other part is (1/2)X^(−2h)Y^(p²)R^p. In a strip, let q=(p−1)/2 for b<p and q=(p+1)/2 for b≥p. By Y^(2p)=4U(1−k), the middle term sends (b,ℓ) to (b+p mod 2p, ℓ+p+q), carries polynomial k^p(1−k)^q F(k) up to a nonzero scalar, and has base raw order V−h. The only competing log input has b'=b+p mod 2p and ℓ'=ℓ+q; its own base order is V−h. No other middle input lands in this same strip.

Choose a strip whose initial order equals val(A)=V+lP. If d<2h, every input polynomial has degree at most p−1. The competing log input must therefore vanish identically: otherwise its valuation is less than V, contrary to this choice of leading strip. The negative X-powers in its middle output consequently cannot cancel against another input.

## The obstruction before degree 3h

The largest safe k-exponent in that middle output is D−ℓ−p+q, obtained by requiring the converted X exponent be nonnegative. After removing the leading k^(p+l), the safe degree bound is

    b_* = D−ℓ−2p+q−l.

Set T(k)=(1−k)^q F(k)/k^l. To get a full read, every term in T of degree <p but >b_* must vanish: each would be a negative X-power strictly below val(A)+h. As T(0)≠0, this forces b_*≥0 and hence ℓ≤D−2p+q−l. In particular b_*<q when d<2h. Over characteristic p,
     
    F(k)/k^l ≡ [T]_(≤b_*) (1−k)^(p−q) mod k^p.
     
Both sides have degree <p, because b_*+p−q=D−ℓ−p−l≤p−1. The right-hand side is nonzero and has degree at least p−q. On the other hand the left-hand side has degree at most ℓ−l≤D−2p+q−2l. For b<p this is at most q−1, strictly below p−q. For b≥p we have D≤2p−2 (since pb≥p²), and the bound is at most q−2<p−q. Both contradict the required equality of polynomials.

## First-degree leading forms and explicit attainment

At d=2h, strips with 0<b<p or p<b<2p still obey the strict bounds just given and cannot lead. A b=0 leading strip has no competing log input (that input uses b'=p and degree cap p−1). It has D=2p and q=(p−1)/2. The right-hand side above has degree <p whenever ℓ+l>0; as before b_*≥0 implies ℓ≤q−l<p−q+l, a contradiction. The only remaining case ℓ=l=0 is the leading monomial X^(2h), attained by the preceding H.

For b=p, the competing log strip can only be nonzero if its polynomial degree cap is p and its vanishing order is at least p+l. That would require b'=0 and ℓ'=p, with l=0, and the competing polynomial a multiple of k^p. It would then itself be a leading b=0 strip with ℓ>0, just excluded. Therefore the same polynomial argument applies. Here D=2p−1 and q=(p+1)/2. Equality can hold only at ℓ=q−1, l=0, b_*=0, and F a scalar multiple of (1−k)^(q−1). This is exactly the normal expansion of X^hY^(p²), up to a unit, by Y^(2p)=4U(1−k).

For direct attainment take A=X^hY^(p²). The middle product in AQ is

    (1/2)X^(−h)Y^(2p²)R^p = 2 Z^p R^p − 2 X^(−h)R^(2p).

Every logarithmic term of AQ is polynomial, since h−jP≥0 for j<p. Cancel the polynomial head terms with B. The only negative term left has order 4h, and the X^(−2h)AH term also has order 4h with a fresh fourth-digit residue. They cannot cancel by the Laurent basis. This realizes the second leading type at the asserted degree and raw order.

The calculation uses the original local vanishing test [M01690](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37), its [sector change](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37), and the previously proved probe absorption. It does not exclude nonlinear terminal dependence or solve the simultaneous three-sector slot-box problem. It is not a Lean build or a reconstruction of the global definition.
