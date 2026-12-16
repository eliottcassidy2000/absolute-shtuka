# Four signed divisors in the mixed-exponent octavic return cubic

Combine the [optimal coefficient-box-four return chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f15b29cf16bb8dae0d6504cc5b4f6cdf5a37b21/sources/octavic-return-cubic-optimal-mobius-coefficient-box-20261216.md) with the [individually normalized exponent conditions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c61a8851a43364d7c0203007f627e88230f62001/sources/octavic-normalized-mixed-exponent-dyadic-gate-and-height-20261216.md) in the original [w785177](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L278-L291). Do not replace either reciprocal pair's two exponents by its worse one: the local orders fit into separate positive and negative principal divisors.

Use U=1/W−1 and F(U)=(U+1)(U−1)(4U+3). With h₁ the unnormalized height, d=[F:Q] (here the field is denoted F in the source), and W(S) the weighted coefficient support, write
```
M_i = 2 n_i / gcd(n_i,8),
α = 1/M_1 + 1/M_2,    β = 1/M_3 + 1/M_4,
γ = 8/9 − (α+β)/2.
```
Index the pair belonging to X first, the pair belonging to Y second, keeping the exponent attached to its actual term. Then the coefficient on W(S) in the generic octavic tuple height is at most **2/γ** in coefficient box H=4. In particular, if k of the four exponents differ from 8, then:
```
k                      1        2        3        4
coefficient bound    144     72/5    144/19     36/7
```
The two-good result does not require the two exponents to be in the same reciprocal pair. When they are split, it improves 144/5 from the box-three mixed X route to 72/5; that route keeps its H=3 advantage in the field term. This is an additional proof-level bound with a different field constant, not a comparison of final public Ackermann bounds.

## Signed supports and separate multiplicities

At an odd place outside S where v(W)>0, exactly one of the X pair carries the nonzero normalized order 4|v(X)|, where |v(X)|=v(W). The sign of v(X) determines the coordinate, and |v(X)| is even from the other branch of the return relation. Thus primes with positive and negative v(X) are charged respectively at the two applicable rates 1/M_i. The sum of the weighted orders on *each* of these two signed supports is bounded by h₁(X): use the zero divisor for one sign and the pole divisor for the other, with the product formula. Likewise at v(W)<0, the same calculation exchanges X and Y; |v(Y)|=−v(W), even, and precisely one term in the Y pair carries the order 4|v(Y)|. We can therefore charge the union of odd-place zeros and poles of W by αh₁(X)+βh₁(Y).

At the other marked places U−1 and 4U+3 have even positive orders outside 2 and occur at W units, by the square identities in the return chart. Their radicals cost at most h₁(U)+(d/2)log14. The remaining dyadic primes contribute at most (d/4)log2 by the [mixed dyadic valuation gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c61a8851a43364d7c0203007f627e88230f62001/sources/octavic-normalized-mixed-exponent-dyadic-gate-and-height-20261216.md). Summing gives
```
rad_F(U) ≤ W(S) + α h₁(X) + β h₁(Y) + h₁(U)
           + d[(log14)/2 + (log2)/4].
```
In this line rad_F denotes the support of poles of U and positive orders of the evaluation F(U), as used by the original [polynomial height premise](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M03121.lean#L19-L26). Any overlaps can only make the upper bound larger.

## Degree-two heights in the reverse direction

The two return maps give the elementary inequalities
```
2 h₁(X) ≤ h₁(W) + d log(2+√3),
2 h₁(Y) ≤ h₁(W) + d log((3+√5)/2),
h₁(W) ≤ h₁(U) + d log2.
```
For X use the projective map [x:y]→[2xy:(x+y)²]. At a finite place normalize the input max to 1. If only one coordinate is a unit, |x+y|=1; if both are units, the first entry has absolute value |2|. Hence the output max is at least |2| at all finite places. The aggregate possible loss is d log2. At an archimedean place put r=min(|x|,|y|) after the same normalization. The output max is at least max(2r,(1−r)²), whose minimum is 2(2−√3). The archimedean loss plus the finite loss is d log(2+√3). For Y the map is [x:y]→[(x+y)²:xy]; the finite-place loss is zero and the archimedean minimum of max(r,(1−r)²) is (3−√5)/2. Finally W=1/(U+1) gives the last inequality directly.

Substitute in the radical bound and let
```
C = (α/2)[log2+log(2+√3)] + (β/2)[log2+log((3+√5)/2)]
    + (log14)/2 + (log2)/4.
```
The source degree-three premise at n=8 has slope 17/9. Subtract the radical slope 1+(α+β)/2, leaving γ. If A₄ denotes the exact source coefficient at (degree,box,field degree,auxiliary index)=(3,4,d,8), it follows that
```
h₁(U) ≤ [W(S)+d(C+A₄(1+log|disc F|))]/γ.
```
The [joint projective comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/062ad70fc4d6459066c708ab4d98b343a280b7c7/sources/octavic-reciprocal-chart-sharp-height-distortion-20261216.md) charges the tuple at ≤2h₁(W)+2d log(2+√3), proving the announced coefficient. Since M_i≥2, and M_i≥4 if n_i≠8, γ≥k/8−1/9. This also recovers the existing common-exponent box-four coefficient. The normalized mixed wrapper is necessary; a projected exponent veto alone does not imply the four divisibilities. No Lean modification has been checked and no global descent is asserted.
