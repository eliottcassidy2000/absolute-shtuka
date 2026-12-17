# Two neighboring primes suffice in the moving near-midpoint Witt gate

At depth three set e=2ν+j, where j is **any positive integer function with j=o(ν)**. Let F(p)=A_p/R_p in the usual strict first-slot cutoff ν, and interpret F on the real range p≥2 by the exact count polynomials. Then for all sufficiently large ν:

1. F(1/t) is strictly convex on the **entire** interval 0≤t≤1/2, including the extension at t=0. Its unique minimum has p-coordinate p*=4ν/j·(1+O((j+1)/ν)).
2. The worst prime is one of the **two consecutive primes bracketing p*** (one suffices if p* is a prime). This is an exact selection rule; evaluate only those two rational count ratios, not a growing initial bank.
3. Every minimizing prime satisfies p_min∼4ν/j, and F(p_min)−F(∞)=−(15/128+o(1)) j²/ν³.

This extends the [fixed-offset escape law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b6e86699c8b285158b72adc5dc905d63f8963ff/sources/effective-ridout-near-midpoint-worst-prime-escapes.md), is complementary to the [exact midpoint](https://github.com/eliottcassidy2000/absolute-shtuka/blob/935d5126b022c3bfeaaeb9af26b976ed270c2808/sources/effective-ridout-midpoint-prime-infinity-all-depths.md), and uses the depth-three coefficient proof of the [fixed-ratio phase diagram](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e3148be32667ce861cea1157969ef88f60282c0/sources/effective-ridout-depth-three-asymptotic-all-prime-phase-diagram.md) (see also the [all-depth version](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md)). It is a result for the numerical gate, not geometric comparison.

## Uniform differentiated estimate

After dividing the exact polynomials by p⁴, write them as a(t) and r(t) of degree at most four. Each coefficient is a polynomial in (e,ν) of total degree at most five because the block polynomials in (q,e−q) have degree at most four before summation. Only the constant in t can have degree five, by the common q²(e−q)² bulk. Put H(t)=F(1/t)−F(∞) and write
```
 H(t) = (b1 t+b2 t²+b3 t³+b4 t⁴)/(1+rho1 t+rho2 t²+rho3 t³+rho4 t⁴)
 b_i = (a_i r0−a0 r_i)/r0²,   rho_i=r_i/r0.
```
Here r0 is bounded above and below by positive constants times ν⁵ near e/ν=2, and all rho_i=O(ν⁻¹). In the earlier fixed-ratio calculation the terms of order ν⁻¹ give
```
 b1 = G(e/ν)(2−e/ν)/ν + O(ν⁻²),
 b2 = 2G(e/ν)/ν + O(ν⁻²),
 b3,b4=O(ν⁻²),
```
where G is smooth near 2 and G(2)=15/16. Specifically G(λ)=u³(1−u)²/(60λ I²), u=1/λ and I=∫₀ᵘ x²(1−x)² dx, so I=1/60 at the midpoint. These leading terms can be read as the degree-nine homogeneous parts of the respective numerator polynomials divided by the square of the leading degree-five denominator.

The naive error O(ν⁻²) in b1 would hide the leading contribution for bounded j. At **exact midpoint** A−2R is the square of the one-slot count at νp². That one-slot count is degree one in p, hence A−2R has degree two in p. Thus a1=2r1 and a0=2r0 at e=2ν, and the entire polynomial numerator of b1 is divisible by e−2ν. Its degree-nine part has the same factor. After factoring it off, all lower terms now have total degree at most seven. Dividing by r0² consequently improves the remainder to O(j/ν³), uniformly for j=o(ν). With K=15/16 this gives
```
 b1 = −K j/ν² · (1+O((j+1)/ν)),
 b2 =  2K/ν · (1+O((j+1)/ν)),
 b3,b4=O(ν⁻²).
```
The normalized denominator is 1+O(ν⁻¹) in the twice-differentiated polynomial norm on [0,1/2]. It follows that H″=4K/ν+O((j+1)/ν²) uniformly there. Also H′(0)=b1<0 and H′(1/2)>0 for large ν. The unique zero of H′ has t*=j/(4ν)·(1+O((j+1)/ν)), by the mean-value theorem. Strict monotonicity on its two sides proves the two-prime selection rule without an error estimate for local prime gaps.

The [prime number theorem](https://dlmf.nist.gov/27.2.E10) implies both neighboring primes have relative distance o(1) from p* as p* grows. Substituting t∼j/(4ν) into the uniform expansion yields H=−Kj²/(8ν³)(1+o(1)), giving the deficit. This use of prime distribution needs relative gaps o(p), not a Cramér-scale gap bound or a prime-run estimate.

The same marked-boundary discipline appears in the [raw Mondrian contact bank](https://github.com/eliottcassidy2000/math/blob/8d07a0ab792ba3fc59f75a208ad07fe524199eb1/research/mondrian-24-sharp-named-contact-one-bit-survival.md) (a lower-order obstruction controls survival), the [repeated Collatz join census](https://github.com/eliottcassidy2000/math/blob/579adf7831961c72850b4ac77a6e62d8ba79b0d7/research/collatz-repeated-110-fresh-join-ternary-coverage.md) (a moving comparison cannot be replaced by its first address), and the [circular Pascal Smith compression](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/circular-pascal-staircase-boundary-smith-compression.md) (the shared bulk can be discarded only after retaining the residual boundary coefficient).