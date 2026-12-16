# The sharp factor-two support overhead at one 5-adic digit

The [four-prime example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d556cb5138f979b8569a825c647dcc83e3433f4/sources/two-anchor-five-adic-determinant-beats-all-reserve-circuits.md) shows the cheapest determinant need not use an inclusion-minimal reserve. In fact for balanced prime weights its support can be **arbitrarily close to twice the smallest possible support**. At one 5-adic digit, two is the sharp asymptotic factor for nearly equal log-prime costs.

## Explicit affine fiber

Take an odd prime p≥5, integers M,t≥1, and a direction s whose entries consist of t copies of each nonzero residue in F_p, and M additional copies of each of +1 and −1. Put n=2M+(p−1)t. Impose the affine solution set
```
x = 1 + k s,   k∈F_p .
```
This is realized by quotienting the column space by the one-dimensional kernel span(s); take the image of the all-one vector as the target. For k≠0 the zeros are exactly the slope group s_i=−1/k. These p−1 proper supports are pairwise incomparable because all groups are nonempty. Their minimum size is n−(M+t)=M+(p−2)t. The dense k=0 solution uses all n primes and has total absolute exponent n.

Write ℓ(z) for the absolute value of the centered integer lift of z. For k≠0 the pair of directions ±1 costs ℓ(1+k)+ℓ(1−k) ≥2: if one vanishes the other is 2, and otherwise both costs are at least one. The complete set of nonzero directions costs Σ_(z∈F_p)ℓ(z)−1=(p²−1)/4−1. Each alternative therefore costs at least
```
n + t·[(p²−1)/4−p],
```
strictly above n for p≥5. At p=5 the excess is exactly t for k=±1. With t=1 the support ratio n/(M+p−2) tends to two as M grows; larger t gives a controllable cost margin.

## Literal prime weights and sharpness at five

The [finite-field reserve realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36b9284a49ac5e321431ef601b52c6567fe9358a/sources/two-anchor-prime-reserve-circuits-realization.md) realizes this affine target at one marked digit with reserve primes in specified reduced residue classes. Choose the primes all in (Y,2Y) for sufficiently large Y at that fixed CRT modulus, using the [prime number theorem in arithmetic progressions](https://math.mit.edu/classes/18.785/2021fa/LectureNotes18.pdf#page=7). They can be distinct even if a residue class repeats. The dense solution has log determinant ≤n log(2Y); each other affine solution costs at least (n+t)log Y at p=5 and at least that for p>5. Choosing t log Y>n log 2 makes the full support the unique cheapest residue vector. Centered representatives are uniquely cheapest coordinatewise at odd p. For fixed M,t, choosing larger Y also makes the determinant ratio arbitrarily large, not merely the support ratio.

Conversely at p=5 any support of size b can realize its residues with absolute exponents at most 2, whereas every nonzero coordinate of any competitor costs at least one prime factor. Thus if all weights are in [w,(1+ε)w], a determinant-minimizer has support size at most 2(1+ε)b. The construction approaches this factor with ε→0. In a single ternary digit the same argument gives factor one in the equal-weight model, consistent with the weighted circuit theorem: no centered multiplicity distinction remains. For p>5 this note establishes a factor-two lower example, not sharpness against the larger universal bound (p−1)/2.

This is the difference between matroid support and determinant optimization for a fixed named reserve bank, not an unrestricted shtuka gluing result.
