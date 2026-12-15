# Recover the old CRT jet from one fixed real-frame moment

The [supercritical Haar coefficient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2386eb7093da31172481298f4c9b4f0c5527ea1/notes/supercritical-haar-multiplier-exact-coefficient-and-prefix.md) encodes the old jet in a radial primitive-line spectrum. A [bank of shears at fourth moment](https://github.com/eliottcassidy2000/absolute-shtuka/blob/358cd931e88ef8ff30a8fb3bb7d9b67432090863/research/sheared-fourth-moment-recovers-common-jet.md) recovers that jet by moving the real frame. Here one **fixed** real metric suffices at every old depth, and one sufficiently high moment separates all jets of a known modulus. It measures the same idealized asymptotic Haar coefficient, not a finite-random-sample estimator.

## Mark the real frame once

Fix distinct primes p,q, old depths a_p,a_q, and their known product J=p^(a_p)q^(a_q). Combine the old residues into b mod J. Let W_b be the unoriented primitive lines w=(x,y) with gcd(y,pq)=1 and x+by≡0 mod J. Fix alpha=cuberoot(2) and set
```
Q(x,y)=x²+alpha xy+alpha² y²,       L(w)=sqrt(Q(w)).
```
Q is positive definite with determinant 3alpha²/4. Its three real coefficients are linearly independent over Q. Thus Q(w)=Q(w') implies x²=x'², xy=x'y', y²=y'², so w=w' modulo overall sign. A line can belong to only one W_b, since y is a unit mod J. Consequently **the length of the shortest eligible line already determines b**, with no sign ambiguity. By contrast a Euclidean spectrum identifies b and −b under reflection of x; on unit jets it also identifies b and b^(-1) by swapping x and y.

In the supercritical coefficient proof replace the disk by the fixed ellipse Q≤R². It has area πR²/sqrt(det Q); the primitive count and the cutoff layer-sum proof go through with this constant and the same error order. For the disjointness argument use |det(v,w)|≤L(v)L(w)/sqrt(det Q) and fix a sufficiently small radius cutoff (ε=1/2 suffices). The irrational rotation proving smoothing in the two-prime clock is unchanged. After dividing out the positive known prefactor, the measured coefficient of order s>1 is exactly
```
Z_b(s+1)=sum_(w in W_b) L(w)^(−s−1).
```
Relative to the Euclidean formula, only the norm in this sum and the disk-area factor in the shortness denominator change.

## A single finite moment order

Uniformly in b the minimum λ_b of L on W_b is O(J): use y=1 and the centered solution for x. The minimizing vector has Euclidean coordinates O(J), since Q is a fixed positive-definite norm. If b≠b', the two minimum squared lengths differ by a nonzero algebraic integer in Z[alpha]. Its two other conjugates are O(J²), so their product with the real difference is a nonzero integer. Therefore
```
|λ_b²−λ_b'²| ≳ J^(−4),
|log(λ_b/λ_b')| ≳ J^(−6).
```
Both constants are absolute for this fixed metric. For t≥3 the annular count of integer vectors in a fixed ellipse gives
```
λ_b^(−t) ≤ Z_b(t) ≤ C J² λ_b^(−t).
```
Indeed the annulus [2^jλ_b,2^(j+1)λ_b) contains O(4^j λ_b²) vectors, and summing 2^(−jt) costs only a universal factor. Thus if λ_b<λ_b', then Z_b(t)/Z_b'(t)≥ (C J²)^(-1)(λ_b'/λ_b)^t. For a sufficiently large absolute constant C0, **one moment order s≥C0 J^6 log(2J)** separates every pair of old jets by a factor of at least two in the leading coefficient. The same order and metric work for all marks at the given old modulus. No claim is made that this order bound is sharp; it gives an explicit polynomial budget rather than an unbounded moment sweep. A fixed small relative error in the *leading coefficient* (for example 20%) is harmless at that separation.

If a rational frame at fixed J is desired, approximate the three quadratic coefficients within cJ^(−6) for a sufficiently small absolute c. Positivity and an O(J) bound on the minimizing vectors hold uniformly in this neighborhood. Since length-square perturbations on that bounded region are O(J²·J^(−6)), the same separation proof applies. The exact fixed irrational frame is convenient for all J simultaneously; this finite rational substitute may change with J.

## Trading a changing rational frame for a lower moment order

If changing the frame with the old precision J is acceptable, use
```
Q_J(x,y)=(x+y/4)^2+J² y².
```
The shortest eligible line for any jet has y=1 up to sign: the centered choice of x in its congruence class has norm-square at most 5J²/4, whereas |y|≥2 costs at least 4J². Its minimum is J²+(x_b+1/4)², and two distinct centered integers have distinct minima with square difference at least 1/2, since their difference factors as (x_b−x_b')(x_b+x_b'+1/2). The logarithmic separation of their lengths is therefore ≳J^(-2).

Here even the annular overhead is uniform in J. The ellipse of radius R bounds |y|≤R/J; for each such y, the allowed x are in one progression modulo J and number O(1+R/J). Thus the line count is O((1+R/J)^2). Since λ_b is comparable to J, summing dyadic annuli gives λ_b^(−t)≤Z_b(t)≤C λ_b^(−t) for all t≥3 with absolute C. Hence **one moment of order O(J²) suffices with a factor-two margin** in this rational frame. This sharper bound changes the metric with J; the cubic-algebraic frame above is literally fixed at all precisions.

The opening reflection symmetry explains why merely measuring an unmarked radial coefficient is not the same recovery problem. This is a concrete same-frame decoder for the statistical model, not evidence that a released Frobenius transport produces the indicated frame, nor an observable of the fixed arithmetic slope.

## Generic fixed shear: one fourth moment, with no uniform noise margin

For fixed J and b let F_(J,b)(h) be the normalized fourth-moment coefficient sum over eligible lines of [(x+hy)^2+y²]^(-5/2). It is holomorphic on |Im h|<1: factor the quadratic as (x+(h+i)y)(x+(h−i)y), use the branch positive on the real axis, and use normal convergence on compact subsets, where terms are O((x²+y²)^(-5/2)). At the integer shear h=b the [marked peak test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/358cd931e88ef8ff30a8fb3bb7d9b67432090863/research/sheared-fourth-moment-recovers-common-jet.md) makes the b coefficient larger than that of any b'≠b. Thus their equality points are discrete on the real axis. The union over known moduli J and all pairs is countable. One shear outside it (almost every shear, also Baire-generically) makes **one fourth-moment read distinguish every finite jet of known modulus**, at all depths. A computable shear can be chosen by nested rational intervals certifying each successive difference to be nonzero; the lattice-sum tails give effective evaluations but not efficient complexity.

There is no uniform relative precision with one fixed shear and this fixed order. All J coefficients lie between c_h J^(-5) (one eligible y=1 term) and C_h (all primitive lines summed). Their logs occupy an interval of length O_h(log J); two necessarily have logarithmic separation O_h(log J/J). Thus this generic fixed-order decoder trades away the uniform factor-two margin of the explicit higher-order frames.
