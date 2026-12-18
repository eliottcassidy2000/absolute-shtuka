# Two Witt depths: the second integral digit needs two denominator layers

Use the [first harmonic correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df280cb1a42d4944c3c18b7dfe0c4e64c9c1ef4a/sources/witt-two-depth-top-scalar-sharp-integral-correction.md) notation: m=p^a−1, n=p^d−1, δ=d−a+1, X=AD, Y=BC. Put P=p^(a−1). For 0≤k≤m define
```
U_k = ∑_(1≤u≤floor(k/P)) 1/u                       mod p²,
V_k = ∑_(1≤v≤floor(k/(P/p)), p∤v) 1/v              mod p, if a≥2; else 0,
E_k = ∑_(1≤u<v≤floor(k/P)) 1/(uv)                  mod p.
```
All denominators in these sums are units. In particular E_k is defined without dividing by 2, including at p=2. The top scalar at the next precision is
```
T ≡ D^(n−m) ∑_(k=0)^m (−1)^k binom(m,k) X^(m−k)Y^k
            [1−p^δ U_k−p^(δ+1)V_k+1_(δ=1)p² E_k]
    mod p^(δ+2).
```
Thus at unequal depths there is still only a linear harmonic cost through this precision; the genuinely quadratic term first enters here only when a=d.

Indeed use the exact product (−1)^k binom(n,k)=∏_(j≤k)(1−p^d/j). Since j<p^a, the two least possible valuations of p^d/j are δ and δ+1. They correspond exactly to j=Pu and j=(P/p)v with p∤v, respectively. Every deeper denominator is invisible modulo p^(δ+2). Products of two deviations vanish at that modulus unless both are from the δ layer and δ=1, and products of three always vanish. Summing gives the formula. The original binomial multiplier must be kept at the indicated precision; replacing it everywhere by its mod-p reduction loses a digit.

**Exact small witness.** A nonzero second digit with the same first correction occurs at unequal depths p=2, a=1, d=2: m=1 and T=1+4z for the shear (A,B,C,D)=(1+z,z,1,1). The choices z=0 and z=2 give 1 and 9, equal modulo 8 and different modulo 16. Thus in this case even remembering the first correction does not determine the next digit. This calculation does not construct the source's cross-prime comparison.
