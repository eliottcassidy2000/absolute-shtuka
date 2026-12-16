# Two colliding length-r Hermite jets have odd Smith losses at good primes

The [length-two collision](https://github.com/eliottcassidy2000/math/blob/94c0f4b2967820a5e82abd459d0f3967ef4d1511/research/frobenius-window-hermite-jet-collision-smith.md) has losses k,3k at odd primes and a separate dyadic law. For any r≥1, two length-r Hasse jets on the same degree-<2r polynomial over Z_p, at points a,b with k=v_p(b−a)>0, have r unit factors. If p>2r−1, their remaining valuations are exactly
```
k, 3k, 5k, …, (2r−1)k.
```
The loss of the j-th determinantal divisor after units is j²k, not merely the total r²k seen by the determinant.

**Proof.** Translate a to zero and put d=b−a. The first r coefficients are read at zero with unit pivots; subtract their known contributions at b. The residual matrix indexed by 0≤i,j<r has entry binom(r+j,i)d^(r+j−i). For any l×l minor the pure d power is l r+Σj−Σi, at least l², attained by taking columns 0,…,l−1 and rows r−l,…,r−1. The binomial determinant for that choice is a unit at p>2r−1. To see it, put a₀=r−l and X_j=r+j. Multiply row i=a₀+h by i!, then factor the common falling factorial (X_j)_(a₀) out of column j. The remaining entry is (X_j−a₀)_(h), monic of degree h. Its determinant is the product of pairwise differences X_j−X_i. Every factor introduced is a unit at the stated primes. Thus the minimum minor valuation is l²k. Differences between successive determinantal divisors prove the claimed Smith list.

At exceptional primes the same formula is a lower bound for each determinantal divisor valuation, and the same explicit corner determinant gives an upper bound by adding its own p-adic valuation. In particular one cannot borrow the good-prime formula just by looking at the total determinant, which always has valuation r²k. This is a local marked comparison, not evidence that Project 11's weighted coordinate packet *is* the Hermite matrix. That identification and any global height estimate are separate tasks.
