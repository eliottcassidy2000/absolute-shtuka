# The odd-prime Newton contrast is exponential through degree p−1

[Heraclitus's second contrast](https://github.com/eliottcassidy2000/absolute-shtuka/blob/33d83556722db4969ffa57e6c1fc6a8afcf67f7a/research/heraclitus-project11-witt-cross-copy-second-digit-and-newton-cancellation.md) produces the coefficient j²/2 in the Newton product. This is the start of a uniform truncated exponential, not an order-two accident.

Let p be odd, e=p−1, Z=p^(r+e), and put L=ℓ/p^e, where ℓ is the log pivot of one copy chart. For any two distinct copy exponents divide their aligned difference by the difference of their limits. The resulting asymptotic jet in Z through order p−1 has integral coefficients and reduces modulo p to

    Σ_(k=0..p−1) (−Z)^k/k!.

Consequently a Newton entry that is a product of j such normalized differences has coefficient (−j)^k/k! mod p at **every** k<p. If p divides j the entire positive-degree jet vanishes mod p, after separating the exact coefficients of lower order. Neither a bound on the first raw error nor a claim in degree p is implicit.

## Coefficient calculation

Write the scaled scalar jet as f(Z) with C_r asymptotic to p^e f(p^(r+e)), and f(0)=x/p^e. The ghost recurrence gives its formal equation

    f(Z) = (1−exp(L Z))/Z − Σ_(s≥1) p^(e(q−1)−s) f(Z/p^s)^q,   q=p^s.

This is an identity for coefficients through degree p−1; pre-pivot terms are superlinearly small in r and have zero jet. By the pivot recurrence L≡−1 mod p. For k≤p−1 the delay prefactor at degree k has valuation

    e(q−1)−(k+1)s ≥ 1,

with the weakest case p=3, s=1, k=2. In the degree-k equation move the terms q f_0^(q−1) f_k to the left; the resulting multiplier is a unit congruent to 1. The forcing coefficient is −L^(k+1)/(k+1)!. All f_k with k≤p−2 are integral, while f_(p−1) may have valuation −1.

For a pair of charts let d=ΔL. Then v(d)=J−e≥2 and Δf_0/d≡−1 mod p. Induct on k: the lower coefficients are integral and their differences are divisible by d. Thus the lower-coefficient terms of each delay change by an element of p d Z_p. The multiplier changes by an element of p² d Z_p: its factor q gives the second p. Consequently even its product with f_(p−1) of valuation −1 changes by a multiple of p d. The forcing difference divided by d reduces to −L^k/k!. At k=p−1 this is still true: expand Δ(L^p)/(p! d); the linear term cancels the p in p!, each intermediate term gains d, and the final d^(p−1) absorbs the denominator. Division by Δf_0 instead of d picks up the sign −1. This proves the stated jet. Multiplying j copies of the same truncated exponential in F_p[Z]/Z^p proves the Newton assertion.

## Why the finite aligned tails have this asymptotic jet

Put m=p−1 and Y_r=p^e Σ_(k≤m) f_k (p^(r+e))^k. Both C_j and Y_j have valuation ≥e for j≥1, by the scalar bound and the coefficient estimates. Substitute Y into the finite ghost recurrence and divide its residual by p^(mr). For fixed delay s every term of degree >m goes to zero; terms through m cancel with the formal coefficient equations as s ranges over all delays. Uniformly in s, a term of degree d>m in a matched delay has normalized valuation at least e q−(m+1)s+(d−m)(r−s): each of the q coefficient factors of Y in the variable p^r has valuation at least e. The same bound applies to omitted terms of degree d≤m at s≥r, where the last product is nonnegative as well. These bounds grow with s. The pivot Taylor remainder and the pre-pivot terms go to zero after this normalization. The normalized residual therefore tends to zero.

Finally the difference of the actual recurrence and the substituted one, for the normalized error (C_r−Y_r)/p^(mr), has delay multipliers of valuation at least e(q−1)−(m+1)s≥1, tending uniformly to infinity in s. These estimates first give boundedness of the error by induction, then convergence to zero digit by digit (discard the uniform large-s tail and use one digit of gain at each step). This licenses the exact asymptotic coefficients through order m. All claims are for the full scalar chart.
