# Rational Frobenius at any order: exact two-erasure and one-error thresholds

This extends the [squarefree two-read rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fb608d17c709130e7045c8856f8e76e37c4d5d0/sources/artin-squarefree-rational-two-erasure-arbitrary-noise.md). Keep the rank read T(m). For *arbitrary* m, two specified lost divisor traces can improve on the better single loss only if they are consecutive at the **top** of one prime axis, with their other exponents identical. In this exceptional case the exact cost is the terminal-run cost in the [rational prime-chain law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d89de2c39f4f663a202c66b090b0ee7ca73a10ee/sources/artin-rational-prime-chain-erasure-exact-rank.md).

Write f(n) for the minimum rank at which a single arbitrary proper-divisor trace of order dividing n can be lost. Put f(1)=infinity. An explicit formula for n>1, with prime powers p^e exactly dividing n, is
```
f(n) = (1/2) min over nonempty prime subsets S of
       product_(p in S) 2(p-1) · product_(p not in S) p^e.
```
If there is a repeated prime, select every repeated prime; optionally select a squarefree 2 when present. If n is squarefree, select its smallest prime. Then the exact first rational ambiguity rank under **one arbitrarily wrong trace** with trusted rank is
```
min( f(m), min_(p^e || m) p^(e-1) f(m/p^e) ).
```
At m=72 it is 3 (single-loss threshold 4); at m=360 it is 4 (single-loss threshold 20). This is for rational operators of order dividing m, not a claim for general complex spectra or an all-error-budget formula.

## First carry: integer cycle coordinates

For a missing divisor d_i and prime p^a||m, write v_i=v_p(d_i) and w_i=min(v_i+1,a). Its contribution Delta_i mu(e/d_i) to a signed permutation cycle mass is supported at divisors e with e/d_i squarefree. The mass must be divisible by e because signed cycle counts are integers; this remains necessary and sufficient for signed rational irreducible counts by the unimodular cyclic basis change.

With two losses, if w_1>w_2, the mass row at e_1=d_1 p^(w_1-v_1) isolates Delta_1 at p^w_1 because the other contribution cannot reach that exponent. Then the mass row e_2=d_2 p^(w_2-v_2) determines Delta_2 mod p^w_2 without interference. If w_1=w_2, the two rows similarly give independent divisibility as soon as either isolates a contribution. Both rows can contain both contributions only when every other prime exponent agrees (each d_i must divide the other's row). Thus, since d_1!=d_2, both rows have both contributions only when v_1 and v_2 are a-1 and a. This is precisely a top-adjacent pair. Away from that exception every Delta_i individually has the same divisibility as a legal single-loss trade. The argument uses the relevant mass rows, not just the total rank row.

## Second carry: rational weight cancels finer exponent legs

For a trace change Delta at d, the signed rational coefficient at V_l factors as Delta times a product of local functions on j=v_p(l). For local order p^a and h=v_p(d), the factor is
```
g_h(j) = (p-1)/p^(h+1)   if j<=h<a,
         -1/p^(h+1)        if j=h+1<=a,
         0                 if j>h+1,
g_a(j) = p^(-a)           on every j.
```
This is the signed divisor-basis sum over the two possible p-exponents of the cycle coordinate. Weight each j by phi(p^j)/p^a, independently over the primes. For h<k the conditional mean of g_h given g_k is zero: g_h is supported on j<=h+1<=k, g_k is constant on that set, and its weighted signed sum there is zero. If the divisors are incomparable, condition on the local factors of either term to average out the other on at least one leg. If nested, condition on the coarser term to average out the finer. The conditional mean inequality for absolute value proves a lower bound by one legitimate single-loss cost (or its actual multiple). If the coarser term is zero the trade was single-loss already. A fixed read pair that is not top-adjacent thus cannot do better than its cheaper one-erasure threshold.

For a top-adjacent pair write it {p^(e-1)d_0,p^e d_0}. As the rank read is retained, d_0 is a proper divisor of M=m/p^e. The terminal-run formula gives rank `p^(e-1) d_0 phi(rad(M/d_0)) 2^(omega(M/d_0)-1)`, precisely p^(e-1) times the corresponding single-loss rank for M. Minimizing over d_0 yields the expression above. A single wrong report is equivalent to two true trace differences for this ambiguity test, since the disputed entries can be assigned one to each explanation. Finally, in the single-erasure formula, for each prime p the cheapest exponent is zero if p divides m/d and the full exponent if it does not. Substituting these minima proves the displayed expression for f.

The calculation combines the exact integer divider with the weighted local projection; doing the comparison in a residue field or dropping the prime-power exponents would miss the top-adjacent exception.
