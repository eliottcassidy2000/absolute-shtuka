# A uniform Witt moving-prime law for growing midpoint excess

The [fixed-excess proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e17d8719ef7d02cbbe64baa97682356725d04fec/sources/effective-ridout-near-midpoint-worst-prime-all-depths.md) treats e=2ν+j with j fixed. This note removes that restriction for r≥3, complementing the [growing-excess result at r=2](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e787c843b4ddc4dc5d4effa9180947e376a94a9b/sources/effective-ridout-moving-midpoint-two-neighbor-prime-test.md). We continue to use r+1 weights per slot, 1,p,…,p^r, and write F(p)=A_p/R_p for the exact dimension ratio.

**Theorem.** For fixed r≥3, and any integers 1≤j=e−2ν=o(ν), every minimizing prime satisfies
```
p = (r e/j)^(1/(r−1)) · (1+o(1)).
```
The minimum is attained and its deficit below F(∞) is
```
−[2^(1−2r)/I]·(r−1) r^(−r/(r−1)) · (j/e)^(r/(r−1))/e · (1+o(1)),
 I=∫₀¹ s^r(1−s)^r ds .
```
This does not assert that two adjacent primes suffice at every depth. It is a uniform near-midpoint asymptotic covering both fixed and growing positive excess.

## Exact leading band; no Taylor expansion in j

Let P=p^r, S=1+p+…+p^r, a=1/p, x=ν/e and δ=1−2x=j/e. Put f(s)=s^r(1−s)^r and g(s)=s^(r−1)(1−s)^(r−1). Write I_b and J_b for the integrals of f and g over [x,1−x], and J for the full integral of g. Use the [uniform one-slot expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md): after constant normalization, W(t)=v^r+b(t mod P)v^(r−1)+O_r((1+v)^(r−2)), v=t/P, with bounded b of mean b̄=rS/(2P).

Divide both sums by P e^(2r+1), using the normalization of W². The whole count is I+b̄J/e+O_r(e^−2). By reflection, M=A_p−2R_p counts the range [νP,(ν+j)P], inclusive. Its normalized count is
```
I_b + f(x)/(eP) + b̄ J_b/e + O_r(j/e³ + 1/(e²P)).
```
Indeed the leading trapezoidal sum puts half an endpoint at each end (equal by reflection). On each of the j complete blocks of P consecutive lattice positions, average b and b(−t mod P) after freezing their smooth weights; the block error is O_r(e^−3) after normalization. The final leftover sample contributes O_r(1/(e²P)) to the lower-degree term. The terms with degree at most 2r−2 sum to O_r(j/e³+1/(e³P)). Keeping I_b exact avoids an O(j³/e³) error that would otherwise swamp the small moving-prime effect.

Dividing by the whole count gives the leading term B=I_b/I. The identity
```
[(1−2s) f(s)]' = r g(s) − (4r+2) f(s)
```
implies r(J_b−BJ)=−2δ f(x). Thus
```
M/A_p = B + f(x)/(eI) [a^r−δ S/P] + O_r(j/e³+a^r/e²).
```
The limit at a=0 exists by the lattice-Riemann sum described in the fixed-excess note. Apply F=2/(1−M/A_p) and subtract that limit to obtain
```
F(p)−F(∞) =
   [2 f(x)/(I(1−B)²)]/e · [a^r−δ(a+…+a^r)]
    + O_r(δ/e²+a^r/e²).
```
The squared remainder from the normalization fits this error since 0≤δ≤1, 0≤a≤1/2, and x→1/2.

## Optimize the moving scale

Put z=a/δ^(1/(r−1)) and divide the last difference by δ^(r/(r−1))/e. As e→∞, δ→0 and eδ=j≥1, the result tends uniformly on compact z-intervals to [2^(1−2r)/I](z^r−z). The normalized error is O_r(1/(eδ^(1/(r−1)))+z^r/e), whose first term tends to zero for r≥3 even at j=1. When z→0 the value tends to zero. At large z use a+…+a^r≤2a to bound the main expression below by a positive constant times ((1−O_r(1/e))z^r−2z), up to a vanishing additive error. Hence all minimizing primes lie on a positive compact z-interval. The prime number theorem gives candidates at relative distance o(1) from z=r^(−1/(r−1)); strict convexity of z^r−z then selects the asserted scale and deficit. The negative deficit makes the minimum strictly below the prime-infinity limit, hence attained.

This local count does not construct the absolute shtuka or provide the missing geometric comparison.
