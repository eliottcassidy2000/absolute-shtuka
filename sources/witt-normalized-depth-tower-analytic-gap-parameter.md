# The normalized Witt depth tower is a restricted analytic function of the gap

The [normalized two-depth Frobenius congruence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe5a904ea14ea31e133a3b00c97fcd353b2792ae/sources/witt-two-depth-normalized-frobenius-tower.md) links adjacent depths at fixed gap. A single restricted p-adic power series now interpolates the limits for **all** gaps, and only the residue of the marked probe coordinate enters that power series.

For prime p define the polynomial in λ,w
```
G_a(w,λ)=1+Σ_(1≤j<p^a) [ (−1)^j C(p^a−1,j) · (p^(a−1)/j) λ
                         · Π_(1≤l<j) (1+(p^(a−1)/l) λ) · w^j ].
```
Every coefficient is p-integral. Setting λ=p^(d−a+1) gives the normalized top polynomial F_(a,d)(w) from the preceding note. Uniformly for w∈Z_p, with congruences coefficientwise in λ,
```
G_(a+1)(w,λ) ≡ G_a(w^p,λ) mod p^a λ,
G_a(w,λ) ≡ G_a(w',λ) mod p^a λ  if w≡w' mod p.
```
Consequently there is a restricted power series G_[w mod p](λ)∈Z_p〈λ〉 with
```
G_[w mod p](λ) ≡ G_a(w,λ) mod p^a λ.
```
Here restricted means that the coefficients tend to zero p-adically, so evaluation converges on the closed unit disk. This is a one-prime analytic interpolation of a marked scalar, not a common integral lattice across primes.

## Proof of uniformity

In G_(a+1), an exponent j not divisible by p has a prefactor p^a λ/j and vanishes at the claimed precision. At j=pk compare to the smaller coefficient at k. In the product, factors with p|l are the smaller product after l↦l/p, and the others are ≡1 mod p^a λ. The signed binomial factor reduces to the smaller one by removing factors 1−p^(a+1)/l with p∤l. This proves the first congruence in Z_p[w,λ].

For w≡w' mod p, v_p(w^j−w'^j)≥1+v_p(j): for units this is the usual powering estimate, and for nonunits both powers have valuation ≥j≥1+v_p(j). The prefactor valuation a−1−v_p(j) proves the second congruence. Since w^p≡w mod p, these two congruences give a Cauchy sequence in the Gauss norm on Z_p[λ], and its completion is Z_p〈λ〉. The coefficientwise congruence to the limit follows by telescoping. In particular G_0=1, and increasing the shallower depth to a gives an error divisible by p^a λ simultaneously for every specialization, not just for one fixed gap.

## One residue has an exact product and exact zeros

For w=1, the old normalization has AD=0 and BC/Δ=−1. Only the terminal binomial term survives in that presentation. Equivalently the finite Vandermonde identity (polynomial in λ) gives
```
G_a(1,λ)=Π_(1≤l<p^a)(1−(p^(a−1)/l)λ).
```
Split l by its p-adic valuation to get
```
G_1(λ)=Π_(j≥0) Π_(1≤u<p^(j+1), p∤u) (1−p^j λ/u).
```
Each j≥1 inner product is congruent to 1 mod p^j in Gauss norm and has a restricted analytic inverse on the closed unit disk; the infinite tail is therefore a unit. The j=0 factor has exactly the p−1 simple zeros λ=1,…,p−1. Thus this interpolating family has an exact finite zero divisor on the closed disk, while all physical gaps λ=p^(d−a+1) fall in pZ_p where it is a unit.

The [two-depth precision obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df280cb1a42d4944c3c18b7dfe0c4e64c9c1ef4a/sources/witt-two-depth-top-scalar-sharp-integral-correction.md) is the first local digit; the interpolation retains the subsequent dependence on λ. The [Smith lift cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) instead prices compatibility of entire maps, which a scalar interpolation cannot enforce. The [prime-power golden comparison](https://github.com/eliottcassidy2000/math/blob/67aaec3582be59c936d85a46ae16cd153feab92d/research/gilbreath-mod-five-four-mask-bits-exact-five-error-correcting-reads.md) provides a separate finite mark example: a read can remain exact at the stated precision without identifying all higher lifts. No cross-prime or Lean-witness transport follows.
