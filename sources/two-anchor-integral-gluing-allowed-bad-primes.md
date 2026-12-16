# Gluing the hidden projective mark: one bad prime can be enough, but its choice matters

This continues the [integral pivot reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83d736bedc1fe818438d7c31b491c1dc6329e842/sources/colliding-projective-chart-hidden-integral-frame.md) of the genus-zero normalization in [the released Lean M42001](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L12-L82). It solves the global rational stabilizer problem for the fixed two-anchor sector, with finite congruence data and an explicit allowed set of bad primes. This is not the unrestricted absolute-shtuka gluing problem.

Fix two exact rational anchors 0 and D, with integer D≥2. The relevant marked primes divide D. At each of these primes, in the scaled coordinate (t=x/(D-x)), suppose the local marked comparison requires the common multiplicative factor (	au_p \equiv 1\pmod{p^{v_p(D)}}) at a finite precision. Let (N) be the product of the extra prime powers beyond (p^{v_p(D)}). The CRT gives one unit (	au=1+D\kappa\bmod DN). Lower-precision conditions can be padded to depth (v_p(D)) because every integral stabilizer already gives the identity there. Choose an allowed set (Q) of new bad primes disjoint from the divisors of D.

## Equivalence and exact costs

Every rational stabilizer of the two marked anchors has a unique primitive integral matrix, up to common sign,
```
[a  0]
[c  d]   with d>0,  a=d+Dc,  gcd(c,d)=1,  ad≠0.
```
The action on t is exactly multiplication by a/d. At a marked prime the denominator is an integer unit if the matrix is good there; outside Q, good reduction is exactly (p\nmid ad). Primitivity matters: an integral matrix with a nonunit determinant at p could not be rescaled to become invertible, since some entry is already a p-adic unit.

Thus good reduction away from Q, together with the prescribed local comparison, is equivalent to
```
a/d = ε · product_{q∈Q} q^e_q,   ε∈{+1,−1},   e_q∈Z,
ε · product q^e_q ≡ τ (mod DN).
```
To prove the converse, form a signed numerator a from the positive exponents and a positive denominator d from the negative exponents. They are coprime and prime to DN, and the congruence gives c=(a−d)/D integral. This realizes the local comparison in one common integral frame; no arbitrary local unit has been inserted. Conversely, gcd(a,d) divides D because gcd(c,d)=1, so coprimality and the exponent description follow when reduction is good at all prime divisors of D.

The determinant index and primitive max-entry height are respectively
```
|det| = product q^|e_q|,
H = max(|a|,d),
```
where |c|≤max(|a|,d) follows from D≥2. Thus existence is a finite subgroup membership test in (Z/DN)^×/{±1}. To optimize either cost, reduce the magnitude of each exponent modulo the order of its generator *in that quotient*, keeping its sign as an integer exponent and adjusting ε when needed. Such reduction can only lower both costs. The finite box of exponents with magnitude smaller than their respective orders therefore contains a minimum of each, and all Pareto-optimal (H, |det|) values.

With no bad prime, only ±1 is possible. If D≥3, only +1 has the required anchor congruence. With one prescribed prime q, the least possible determinant **and** height equal (q^e), where e is the least nonnegative integer such that (q^e) or (q^{-e}) is (	au) up to sign modulo DN. If both signs of the exponent fail through a whole period, no repair supported at that prime exists. This explains why the local principal-unit compatibility test alone does not glue over every integral place.

## A concrete split between height and determinant

At D=25, N=5 choose τ=26 mod 125. It carries (x=50) to (x=175) mod (5^5) with good local reduction, since the corresponding t-values −2 and −7/6 have ratio 7/12≡26 mod 125. Yet there is no globally good transport fixing 0 and 25. With one allowed prime, q=7 first works at exponent 4, q=101 works at exponent 1, and q=251 never works (its residue is 1).

For the two-prime reserve {2,3}, determinant 24 is least and is attained by (a,c,d)=(-1,-1,24). Across *all* reserve sets no determinant below 24 can work: c≠0, so |a|+d≥|a−d|≥25 and |a|d≥|a|+d−1. But the same reserve has optimal height 16, attained by (-16,-1,9) with determinant 144; below 16, no admissible pair of coprime signed 2,3-smooth numbers can differ by 25. With {2,3,7,11}, height 14 is possible at (-11,-1,14), with determinant 154; 13 would need a factor 13 in (|a|,d). A shorter frame can pay more at the finite places, even though all local readings at the marked prime are identical.
