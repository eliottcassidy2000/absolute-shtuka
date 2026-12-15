# Intermediate optimal flat probes at finite precision

In the [flat probe rank barrier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5db14472d42f4cf8df0aad5b0726d06bdf9d2ebb/sources/project11-cyclotomic-flat-probe-rank-barrier.md), let N=p^a, m=N/p, e=N−m and x=T−1. A flat root probe that sees k of the top ghost's coefficients needs rank at least e+k. At n=2 this optimum is attained for **every** integer 0≤k≤m, not just the displayed powers of p.

Put A=Z/p^n and q=p^max(0,a−n+1). The polynomial (1+x)^N−1 is divisible by x^q over A. Indeed for 0<i<N,

    v_p(binomial(p^a,i)) = a−v_p(i),

because binomial(p^a,i)=(p^a/i) binomial(p^a−1,i−1) and the last binomial is a unit (the mod-p coefficients of (1+x)^(p^a−1) are alternating through degree p^a−1). Thus every lower positive coefficient vanishes modulo p^n. For any 0≤b≤min(q,m), use the monic polynomial G=((1+x)^N−1)/x^b, computed over A. Then C=A[x]/G is free of rank N−b, with t=1+x an Nth root and with residue nilpotence length N−b. It sees exactly m−b top ghost coefficients, at the optimal rank. At n=2 we have q=m, giving all intermediate ranks. At higher n this always gives the final range m−q≤k≤m (with q capped by m).

This family is genuinely dependent on finite precision. Over Z_p itself, a monic divisor of T^N−1 is a product of a subset of the irreducible p-power cyclotomic factors, including T−1 as rank one, by factorization over Q_p and uniqueness of monic factors. These are also the only ranks achievable **at equality** by a finite free Z_p root probe: if its residual generator x has nilpotence length equal to the rank, the first that many powers form a basis mod p and hence integrally. The chart is then a monogenic quotient with a monic defining polynomial of that degree dividing T^N−1. This distinguishes a flat probe at one finite depth from a compatible flat probe at all depths. Neither construction identifies these probes in M32461.
