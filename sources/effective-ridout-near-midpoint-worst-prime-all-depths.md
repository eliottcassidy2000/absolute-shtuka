# Escaping worst primes at every Witt depth beyond two

Combine [Hadamard's fixed-cutoff-fraction phase diagram](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md) with the independent depth-three midpoint-scale proofs [here](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b6e86699c8b285158b72adc5dc905d63f8963ff/sources/effective-ridout-near-midpoint-worst-prime-escapes.md) and [here](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md). At fixed positive excess e−2ν=j, the fixed-fraction expansion alone has too large a remainder to locate the minimizing prime. Count the reflected middle band before normalizing instead.

Let each slot have weights 1,p,…,p^r, with fixed r≥3, and e=2ν+j with fixed positive j. Write Fν(p)=A_p/R_p, the exact total dimension divided by the strict first-slot sublevel dimension, and let Fν(∞) be its limit over primes. Put I=∫₀¹s^r(1−s)^r ds and K=1/(2^(2r)I). Then the minimum is attained for large ν and every minimizing prime satisfies
```
pν / ν^(1/(r−1)) → (2r/j)^(1/(r−1)).
ν^(2+1/(r−1)) [Fν(pν)−Fν(∞)]
  → −K · j(r−1)/(2r) · (j/(2r))^(1/(r−1)).
```
Thus depth four has worst-prime scale sqrt(6ν/j), depth five has cube-root scale (8ν/j)^(1/3), and so on. For r=2 the earlier exact quartics prove the corresponding linear scale; the error bound below is just critical there. At r=1 there is instead no finite minimizer.

## Count the narrow middle band

Set P=p^r, S=1+p+…+p^r, a=1/p. Upstream, the one-slot count W(t), after a constant normalization that cancels in every ratio, is (t/P)^r + b(t mod P)(t/P)^(r−1) + O_r((1+t/P)^(r−2)), with bounded b of mean rS/(2P). Put M=A_p−2R_p. Exactly by slot reflection it counts t between νP and (ν+j)P inclusive. Use the same overall normalization for A and M, and divide the sums by P.

On the band, (t/P)^r(e−t/P)^r = ν^(2r)(1+rj/ν+O_j,r(ν^(−2))) uniformly. The first lower term is ν^(2r−1)(b(t mod P)+b(−t mod P)), up to O_j,r(ν^(2r−2)). The j complete residue periods average these b terms exactly; the extra endpoint costs at most O(ν^(2r−1)/P). Consequently
```
M/P = (j+1/P) ν^(2r) (1+rj/ν) + j r(S/P) ν^(2r−1)
       + O_j,r(ν^(2r−2)+ν^(2r−1)/P).
```
On the entire interval the upstream averaged expansion of the product sum is
```
A/P = e^(2r+1) I [1+(2r+1)(S/P)/e+O_r(e^(−2))].
```
The factor (2r+1) follows from ∫₀¹s^(r−1)(1−s)^r ds=(2r+1)I/r. Divide and set Fν(p)=2/(1−M/A). The resulting prime-dependent difference is
```
Fν(p)−Fν(∞)
 = K [ a^r/ν − j(a+…+a^r)/(2ν²) ] + O_j,r(ν^(−3)+a^r/ν²).
```
For existence of the p→∞ limit at any fixed ν,e,r, eliminate the second slot's weight-one exponent. For each of the finitely many choices of the two weight-P exponents, the remaining count is an ordinary Riemann lattice count with mesh p^(i−r) in each remaining coordinate of weight p^i, i<r. The domains are bounded polytopes in scaled variables, strict inequalities changing no volume. Both normalized limits exist and the sublevel volume is positive. Taking p→∞ in the two expansions therefore also justifies the above subtraction, with uniform error of the indicated order.

## The escaping minimum

Put x=a ν^(1/(r−1)). The scaled difference converges uniformly for x in positive compact intervals to K(x^r−jx/2); the error O(ν^−3) disappears because r>2. The unique minimum is at x=(j/(2r))^(1/(r−1)). If x→0 then the scaled prime-dependent difference tends to zero. If x→∞, use a+…+a^r≤2a for p≥2 to bound the scaled difference from below by K[(1−O(1/ν))x^r−jx]−o(1), which tends to infinity. By the prime number theorem there are primes at relative distance o(1) from the stated optimum. Their negative limiting deficit confines all minimizing primes to a positive compact x-interval, and strict convexity of the limit locates them. Since the minimum is below the prime-infinity limit, it is attained.

This is a local dimension statement and does not supply the geometric comparison or any missing specialization.
