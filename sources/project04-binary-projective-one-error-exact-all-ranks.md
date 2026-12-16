# Exact one-error budget for uncalibrated binary signs

In contrast to [cyclic sheet correction](project04-cyclic-projective-phase-erasure-and-error-sharp.md) and [erasing terms from one numerator](project04-erasure-resistant-character-numerator.md), read distinct individual characters of a multiquadratic cover, allow one incorrect reading, and leave the common nonzero scalar unknown. The rational base point is known and the chosen sections are nonzero there. In the product-of-hyperelliptic-curves model all sign characters are available at degree 3.

For sign rank r≥3 let n₀ be the least n with n+1≤2^(n−r−1), and put h=n₀−r−1. **The exact number of reads is n₀ except when n₀=2^h−2 or 2^h−3, when it is n₀+1.** Thus ranks 8 and 9 require respectively 14 and 15 reads, one above sphere packing. Ranks 1 and 2 are impossible with distinct labels.

After dividing out known base values, sheets are vectors ((−1)^(a·lᵢ)) for labels lᵢ in F₂^r. Any common scalar yielding even one agreement is ±1. Thus correction is exactly minimum distance ≥3 for the code {(a·lᵢ+b)ᵢ}. It has dimension r+1, contains the all-ones vector, and has no weight-two dual word (distinct labels). Conversely any such code gives a label bank by putting the all-ones word first in a generator basis. Non-sign errors do not weaken the minimum-distance criterion.

A parity-check matrix of rank h needs distinct nonzero columns in F₂^h for distance ≥3. Their XOR must be zero so the all-ones word belongs to the code. Require every nonzero functional to take value 1 on at least three columns, ensuring check rank h and no weight-two dual word. The size bound n≤2^h−1 is sphere packing. Omitting one or two vectors from the nonzero set cannot leave XOR zero, proving the two exceptions.

## All the upper bounds

Put N=2^(h−1), so N≤n₀≤2N−1. For h≥4:

- Size N is attained by an affine hyperplane not containing zero. To get N+1, remove two points of difference e₁ and add e₂,e₃,e₁+e₂+e₃ in its underlying linear hyperplane. This preserves XOR and every functional still sees ≥3 ones if h≥5. For h=4, use the nine binary columns 1,2,3,4,5,8,10,12,15 directly.
- At n≥N+2, every functional automatically sees at least three selected points, because at most N−1 nonzero vectors vanish. For d=2N−1−n, construct an XOR-zero omitted set of size d=0 or 3≤d≤N−3. Use V=span(e₁,e₂): its three nonzero points and each of its other 4-cosets are XOR-zero. This covers d≡0,3 mod 4. For residue 1 begin with {e₁,e₂,e₃,e₄,e₁+e₂+e₃+e₄}, for residue 2 with the two nonzero triples in span(e₁,e₂) and span(e₃,e₄). Each seed occupies only V and three other cosets; complete it by untouched 4-cosets. There are enough because d≤N−3 (at h=4 the only residue-1 case is d=5, and there is no residue-2 case).
- In the two exceptions increase the check dimension to h+1, so an affine hyperplane has 2N points. To get 2N−1 points, replace two outside points by their difference. To get 2N−2, remove a,a+e₁,a+e₂,a+e₃ from the outside and add the two inside points e₁,e₂+e₃. In both constructions XOR stays zero. The hyperplane functional sees every remaining outside point, and any other functional starts with N ones and loses at most four, still leaving ≥3.

For h=3 and r≥3 only n₀=7 is needed: all seven nonzero columns work. For r≤2 the at most four possible characters necessarily have projective distance ≤2, because complementary relative signs give distance at most half the number of labels. This is a sharp sheet-read result, not recovery of the unknown scalar or an arithmetic height certificate.
