# The ternary tournament-law deficit has an all-order expansion

December 19, 2026. Start from [Riemann's exact law-count series](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e642645f4160a729b61229c5709400e2cfd2eea/research/riemann-ternary-tournament-named-law-enumeration.md). Let N_n=2^binom(n,2) and let L_n count the full named ternary shifted laws on n labels. If S_r counts the strong tournaments on r labels and D_r counts ordered pairs of nonempty tournaments whose label sets partition [r], then for every fixed R≥1,
```
L_n/N_n = 1/2
 − Σ_(r=1)^R binom(n,r) (S_r/2 + D_r/4) · 2^[−rn+r(r+1)/2]
 + O_R(n^(R+1) 2^[−(R+1)n]).
```
Every displayed correction is nonpositive. The first three are
```
L_n/N_n = 1/2 − n/2^n − 2n(n−1)/4^n
          − 256 binom(n,3)/8^n + O(n^4/16^n).
```
Thus the first deficit from identifying only the converse comes from sources and sinks; the further deficits are counted by an identified smaller strong block or an ordered two-block remainder.

## Proof with a controlled tail

Let T(z) be the exponential generating series of nonempty tournaments. For n≥4, the law count has series f(T)=log(1+T)/2−T³/12. In the formal powers T^k a term with exactly one block of size n−r, for fixed r and n>2r, contributes binom(n,r)N_(n−r) times r![z^r]f'(T(z)): the derivative chooses the position of the large block. The ordered strong-component factorization gives 1/(1+T)=1−S as formal series. Hence
```
f'(T)=1/2−S/2−T²/4.
```
This proves the coefficients and the exact ratio N_(n−r)/N_n=2^[−rn+r(r+1)/2].

For completeness, terms with no block larger than n/2 have total magnitude negligible compared with the stated error. For any such size profile (s_1,…,s_k), the fraction of edge orientations retained is 2^(-Σ_(i<j)s_i s_j)≤2^(-n²/4). There are at most n^(n+1) ordered set partitions, and the scalar coefficients [x^k]f(x) are bounded by 1. For a unique large block leaving s<n/2 vertices, choose the remainder in binom(n,s) ways and choose the position of the large block in at most s+1 ways. The sum of counts of all tournaments on ordered subsets of that remainder is at most 2^s N_s: orient all cross edges forward, and the same resulting tournament can arise only by inserting cuts between strong components. Therefore the absolute contribution divided by N_n at that s is at most
```
binom(n,s)(s+1)2^s 2^[−s(n−s)].
```
For R+1≤s≤n/4 successive bounds decrease by a factor O(n 2^(-n/2)), so the leading bound is O_R(n^(R+1) 2^[-(R+1)n]). For n/4≤s<n/2, the same bound is exponentially smaller in n². This proof uses formal series only and makes no analytic convergence assumption on T.

For the first three coefficients, S_1=1, S_2=0, S_3=2 and D_1=0, D_2=2, D_3=12. The result is a census of named finite tournament laws; it is not a Frobenius or arithmetic descent result.
