# Three constant shifts are necessary and sufficient for the maximal-arity Witt test

[Ramanujan's weighted blind cone](https://github.com/eliottcassidy2000/math/blob/569ae775eb6df8e46761d7396395b2817dcfc7e8/research/ramanujan_project11_weighted_witt_erasure_quadratic_cone.md) gives unit labelings for which the maximal mixed coefficient vanishes. There is a sharp uniform repair by an affine change **of the marked point and its relation**, keeping every source arithmetic premise. This uses the [genuine Witt erasure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f600c5022d7987d71add5d60f6ea6cb7f23e87f5/sources/project11-genuine-odd-prime-witt-erasure-maximal-source-arity.md), not integer least-residue replacement.

Fix a prime p≥7, q=p−2 nonzero labels w_i in F_p, and let S=Σw_i, Q₂=Σw_i² and P=∏w_i. At constant shift t, erase only the top Witt coordinate of Z from the integer-point relation Z=p(t+Σw_i X_i), as in the first-stage example. Its q-way mixed coefficient is
```
D(t) = P [3(S+2t)^2 + Q₂]/24.
```
Therefore **any three distinct shifts guarantee a nonzero mixed coefficient for every unit labeling**. Conversely **each fixed pair of distinct shifts can be defeated by some unit labeling**, so three is exact for a predetermined bank meant to work without knowing the labels. If the labels are known, choose any t outside the explicitly computed roots; no search beyond the quadratic is needed. The intact scalar is identically zero for every shift.

## Shift formula

Use the integer function f(x)=(x−x^p)/p mod p from the genuine depth-three erasure. For q≥2 the mixed difference annihilates the linear term. Over characteristic zero define the finite-difference exponential generating expression
```
e^(tz) ∏_i(e^(w_i z)−1).
```
The difference of x^p is p! times its z^p coefficient. After factoring P z^q, the coefficients through residual degree two of the product without the e^(tz) factor are 1, S/2, (3S²+Q₂)/24. Multiplying by e^(tz), then by −(p−1)!, gives D(t) modulo p by Wilson. The argument uses integer lifts before division by p and the residual denominators 2, 12 and 24 are units. The leading coefficient P/2 is nonzero, proving sufficiency.

## Every pair of shifts can be blind

For any distinct shifts t₁,t₂ prescribe S=−(t₁+t₂) and Q₂=−3(t₁−t₂)². These conditions make both shifts roots. It remains to realize prescribed sum and sum of squares using q=p−2 units. Set all except five labels to 1, leaving any required target sum and sum of squares for five coordinates.

In F_p^5, impose the affine sum equation. Its direction has dimension four and the restricted sum-of-squares form is nondegenerate, since the normal vector (1,1,1,1,1) has square norm five, a unit. Completing the square and using the additive-character expansion for a quadratic fiber gives at least p³−p² solutions to the square equation on that hyperplane. Explicitly each nonzero Fourier parameter contributes a four-dimensional Gauss sum of modulus p²; dividing by p and summing produces an error at most (p−1)p. With one named coordinate zero there are four variables and the sum hyperplane has dimension three with nondegenerate restriction (normal square norm four). The fiber has at most p²+p solutions: the nonzero parameters give one quadratic Gauss factor in the parameter after diagonalizing the three-variable form, or cancel at the zero target, so the error is at most p. The union of all five coordinate-zero constraints thus removes at most 5(p²+p). Since p³−p²−5(p²+p)>0 for p≥7, some solution has all five coordinates nonzero. This proves the matching lower bound, including p=7 where q=5 and no preliminary labels are pinned.

## Preserve the original premises

Lift w_i to their positive representatives and t to its least nonnegative representative. On each Boolean face take X_i=L+b_i with L a large positive multiple of p³. Define the integer point Z=p(t+Σw_i X_i) and use the same polynomial relation, with the supplied constant pt. Set k=p−1, the sole factor to u=Z with exponent k, all weights to 1/4, and the first fresh upper threshold to 1/4. With the same height choice J=4 log(max Z) as the unweighted construction, all fixed coefficient costs, including pt and pw_i, eventually fit any specified Q. The normalized factor-value height tends uniformly over the finitely many faces to k/4 after multiplying by its exponent, more than 1/4+1/k. The relation generator fits the cuts by affine-linear Witt weights; the factor and every relation generator evaluate to zero at the intact marked point modulo p. Keeping L divisible by p³ leaves f(t+Σw_i b_i) unchanged. This is a fully source-admissible family of modified observation tests, not permission to change the actual source evaluation or use the shifts on an already-fixed input without changing its relation.


## Below maximal arity: reflection saves a query

[Ramanujan independently obtained the sharp three-shift bank](https://github.com/eliottcassidy2000/abstract-structures/blob/5aa4d889666a039e2c1feed3214b27953e525c6a/translations/absolute-shtuka/witt-erasure-three-shifts.md) and the arithmetic-progression test one arity down. There is a uniform reason for that progression, applying to all remaining arities.

Let q be the number of input labels, with 2≤q≤p−2, and put d=p−q. Modulo p the q-way erased coefficient is
```
P · [z^d] exp((t+S/2)z) · product_i (sinh(w_i z/2)/(w_i z/2)).
```
This follows by splitting each e^(w_i z)−1 as w_i z · exp(w_i z/2) times its even hyperbolic-sine quotient in the earlier generating expression. The coefficients through degree d use only factorials up to d+1<p, so this identity makes sense over F_p. The degree is exactly d because the leading coefficient is P/d!. Since the product after the exponential is even, the polynomial in t+S/2 has parity d. A bank of **d distinct shifts not invariant under any point reflection in F_p** therefore detects this q-way interaction for *all* unit labelings: if all d were roots they would be the full root set, which necessarily is invariant under t→−S−t. For odd d the fixed center is itself a root. This does not assert an optimal bank at every q.

For q=p−4 and p≥11, the bank {0,1,2,4} is a concrete four-shift guarantee, one less than the degree bound alone. Its six pair sums cannot be partitioned into two disjoint equal-sum pairs at these primes, which rules out central reflection of the four sites. In centered coordinate u=t+S/2, the actual polynomial in this case is
```
P · [ u^4/24 + Q₂ u²/48 + (5 Q₂²−2 Σ_i w_i^4)/5760 ].
```
The same large-integer offset and valence-one factor construction meets all source premises for this lower arity too, keeping the intact scalar zero. The reflection criterion concerns a set of tested shifts of the modified scalar, not a license to change a fixed source equalizer.
