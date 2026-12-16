# Independent normalized two-anchor heights at the four split Fermat primes

The [five-adic Gaussian height formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md) and its [one-angle distribution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a93dadfb92c2922d3e8e906e0d7333c81eeb985/sources/two-anchor-gaussian-normalized-height-distribution.md) extend to every prime p=s²+1 with s≥2. Moreover the normalized heights of any distinct such primes have a product limiting law when their precision rungs advance together. This applies to 5,17,257,65537, the four Fermat primes that split in the Gaussian integers. The Fermat prime 3 does not enter this construction.

## Exact heights

At anchors 0 and p, use the fixed p-adic root U≡1 mod p of U²=−s². It exists uniquely by the simple root condition modulo p. A frame (a,c,d) with d>0, a=d+pc, must meet a/d≡U mod p^m. In the embedding i↦−U/s, the Gaussian integer π=1+si vanishes modulo p, with valuation one since π times its conjugate is p and the conjugate is a unit there. Thus the condition is exactly π^m | (a+sdi), with its conjugate prime not dividing, for a frame good at p.

Write A+iB=π^m. Then B≡0 mod s and A≡1 mod s. A and B are nonzero: either vanishing one would make π^m associate to its conjugate. Their gcd is 1, since a rational prime dividing π^m would require more Gaussian prime factors than π alone. The congruence and the norm show that A and B/s are both units modulo p, since if one vanished modulo p then so would the other, forcing the conjugate Gaussian prime too. Therefore, changing the common sign to make the denominator positive, the frame from A,B/s has height H=max(|A|,|B|/s), strictly smaller than p^(m/2).

Any improving frame would have a²+s²d² < p·p^m, so its Gaussian cofactor β has norm <p=s²+1. Because π^m≡1 mod s and the imaginary part of a+sdi is divisible by s, the imaginary part of β is a multiple of s. The only possibilities are nonzero rational integers of absolute value at most s and the two values ±si. Rational integers of magnitude >1 violate primitivity; ±si produce height max(s|B|,|A|) and cannot improve it. This proves the exact height formula for every m≥1.

## Cross-prime product law

Let θ_p=arg(1+si) and Z_p(m)=H_m/p^(m/2). Then
```
Z_p(m) = max(|cos(m θ_p)|, |sin(m θ_p)|/s).
```
For distinct p, there is no nontrivial integer relation Σ k_p θ_p∈πZ. Exponentiating twice would give ∏(π_p/conj π_p)^k_p=1, impossible by taking the valuation at π_p for each separate p. Geometric sums now show equidistribution on the product of circles modulo π, even when m runs through any fixed infinite arithmetic progression: every nonconstant Fourier character has limiting average zero. Since the marginal laws are continuous, all joint rectangular frequencies follow.

Writing F_s(h) for a marginal CDF, its nonconstant pieces are
```
(2/π)(arcsin(sh)+arcsin(h)−π/2),  1/√(s²+1) ≤ h ≤ 1/s;
(2/π)arcsin(h),                    1/s ≤ h ≤ 1.
```
Outside that interval F_s is zero below and one above. This is the arc length of {t∈[0,π/2]: cos t≤h, sin t≤sh}, divided by π/2. Integration gives mean (2/π)√(1+1/s²), and all marginals have median 1/√2. The four split Fermat towers therefore all lie below their common normalized median on exactly **1/16** of rungs in limiting density, also on every fixed progression of rungs. This is deterministic asymptotic independence for distinct towers synchronized by precision, not independence across consecutive rungs of one tower.

An adjacent rung is a different test. For one tower and lag k, put δ_p=dist(kθ_p,πZ)∈[0,π/2]. The probability that **both** rungs are below the median is 1/2−δ_p/π, the overlap of two semicircles on the angle circle of circumference π. For distinct primes these two-rung events multiply by the same joint equidistribution. In particular for successive rungs at all four Fermat towers the coincidence density is ∏_(s=2,4,16,256) arctan(1/s)/π, far smaller than the 1/256 one would get by treating consecutive rungs as independent.

For example the earliest minimizers for p=17 start H₁=1 and H₂=15 (π²=−15+8i). Direct integer search through the exact predicted height verified the formula for p=5 through m=5 and p=17 through m=4. This joint law concerns separate fixed two-anchor comparisons; it neither produces a common rational frame for those marks nor excludes further Fermat primes.
