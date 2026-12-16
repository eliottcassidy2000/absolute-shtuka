# Sharp global height distortion of the reciprocal octavic chart

This extends the [exact exceptional-address ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ab0e45563b2b35441ca8d59555a89eb226549ce/sources/octavic-degenerate-exact-nine-address-height-ledger-20261216.md) to **every** nonzero algebraic return address W, not just the exceptional list. Define X,Y by X+X⁻¹=2/W−2 and Y+Y⁻¹=W−2. For the simultaneous projective tuple P=[X²:X⁻²:−2Y²/W²:−2Y⁻²/W²], with usual absolute logarithmic heights,

    2h(W) − log 2 ≤ h(P) ≤ 2h(W) + 2 log(2+√3).

Both offsets are sharp: W=4 on the lower side and W=−1 on the upper. This is a height comparison for the indicated tuple, not a bound on h(W), an alternative proof of the generic theorem, or a construction of an absolute shtuka.

Multiply the coordinates by W². With w=|W| and M(Z)=max(|Z|,|Z|⁻¹), the local maximum becomes L=max(w² M(X)², |2| M(Y)²). Divide this by max(1,w²), the local contribution of 2h(W).

**Finite places.** The exact ledger gives L=max(w²,c), c=|2|≤1. Thus the local ratio is between c and 1. The weighted global sum of the logarithms of c at finite places is −log 2. Where W=4, c occurs at every dyadic place and 1 at each odd place.

**Archimedean places.** The ratio is at least 1, from L≥max(w²,2). To maximize at fixed w, both reciprocal maxima are achieved at W=−w: the ellipse formulas are

    M(X)+1/M(X) = (1+|1−2W|)/w,
    M(Y)+1/M(Y) = (w+|W−4|)/2.

Both right-hand sides are maximized there and the left side is increasing for M≥1. At W=−w the positive square roots of the two terms in L are

    w M(X) = w+1+√(1+2w),
    √2 M(Y) = (w+2+√(w²+4w))/√2.

On 0<w≤1 both increase. On w≥1 divide them by w: the first is (1+1/w)+√((1+1/w)²−1), the second is [1+2/w+√(1+4/w)]/√2. Both decrease. Therefore the normalized archimedean maximum is at w=1. There the two squared terms are 7+4√3 and 7+3√5, and 4√3>3√5. At W=−1 the archimedean bound is reached and all finite ratios equal one. At W=4 both reciprocal maxima are one at infinity, and the archimedean ratio is one.

The extra content compared with the finite exceptional enumeration is a *coercive direction*: a height estimate on this four-term tuple implies h(W)≤[h(P)+log 2]/2 uniformly over number fields. Taking the maximum after giving both reciprocal pairs the same scale is essential.
