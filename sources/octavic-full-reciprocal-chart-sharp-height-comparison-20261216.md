# Sharp height comparison on the full octavic reciprocal chart

This extends the [exceptional-address height ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ab0e45563b2b35441ca8d59555a89eb226549ce/sources/octavic-degenerate-exact-nine-address-height-ledger-20261216.md) to **every** nonzero return address W on the original reciprocal chart. It does not bound the generic return-address height itself or reconstruct the full absolute shtuka.

In the pinned original [M38354.lean, lines 12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17), take nonzero X,Y with (X+1)²(Y+1)²=2XY. Put W=(Y+1)²/Y. Then X+X⁻¹=2/W−2 and Y+Y⁻¹=W−2. The source tuple, after one common rescaling, is

    [ W²X² : W²X⁻² : −2Y² : −2Y⁻² ].

Conversely every algebraic W≠0 gives such a chart after choosing the two quadratic roots in a finite extension, so there is no extra restriction for this height comparison. Let h be logarithmic absolute height (normalized by field degree). With T the four-coordinate projective point:

    2 h(W) − log 2 ≤ h(T) ≤ 2 h(W) + log(7+4√3).

Both constants are sharp; W=4 attains the lower bound and W=−1 uniquely attains the upper bound. The unnormalized degree-d version multiplies all terms by d.

## Placewise proof

Write w=|W| and M(Z)=max(|Z|,|Z|⁻¹). At finite places c=|2|≤1, and the exact scaled tuple maximum is max(w²,c): multiply the earlier ledger's max(1,c/w²) by w². Relative to the local term max(1,w)² for twice the height of W, the ratio lies in [c,1]. Thus odd places give no distortion; each dyadic place gives the full lower factor c exactly when w²≤c.

At an archimedean place the maximum is A=max(w² M(X)²,2 M(Y)²). The lower ratio is at least one: if w≥1 use the first term, and if w≤1 the second is at least two. For the upper ratio, for t≥2 put F(t)=(t+√(t²−4))/2. The identity from the earlier ledger gives
`M(X)=F((2+|2−4W|)/(2w))`, `M(Y)=F((w+|W−4|)/2)`.
For a fixed modulus w, *both* are maximized at W=−w, by the same triangle inequality. The resulting two candidates for the square root of the archimedean ratio are

    (w+1+√(1+2w))/max(1,w),
    √2·F(w+2)/max(1,w).

Both increase strictly up to w=1 and decrease strictly afterwards: in the first expression above one, divide to get F(2+2/w); in the second, F(w+2)/w=(1+2/w+√(1+4/w))/2. At one their squares are 7+4√3 and 7+3√5, respectively. This proves the archimedean upper factor with equality only at W=−1. Summing the weighted logs and using the product formula for 2 proves the global inequalities.

## Equality and the role of the marks

The lower equality can also be read exactly from the address. At every dyadic place v₂(W) must be at least 1/2, with v₂(2)=1. At every archimedean embedding W must be positive real, with value between √2 and (1+2^(1/4))/(1−1/√2), inclusive. Indeed the first archimedean term has ratio one only when M(X)=1 and W≥1; the X trace then forces W real and positive. For W≤4 the Y maximum is one and the requirement is W≥√2. For W≥4, the condition F(W−2)≤W/√2 is equivalent to (1−1/√2)W²−2W−√2≤0, giving the stated upper endpoint. The rational addresses 2, 4 and 6 all attain the lower bound.

The two reciprocal flips only permute the four marked coordinates, and the similarity to a finite marked comparison square is exact at the level of the common height envelope. The new point is that the envelope controls the entire chart up to sharp additive constants, not just the exceptional torsion addresses. No bound on h(W) is obtained from this comparison.
