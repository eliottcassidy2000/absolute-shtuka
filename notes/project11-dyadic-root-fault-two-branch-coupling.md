# Dyadic root faults: two independent balls, or one shared top coefficient

On the supplied cyclic ring (Z/2^n)[T]/(T^(2^a)−1), let s=max(2,n−a), n≥2. The legal roots form two disjoint balls t=±1+2^s u (u mod 2^(n−s)); use the alternating Newton points from [the exact integer-point quotient](https://github.com/eliottcassidy2000/math/blob/66f66039a245dc563c106281c8c4c63327582de8/research/heraclitus_cyclotomic_integer_point_observability_and_ghost_20261215.md). This gives the dyadic counterpart to [arbitrary weighted puncturing at odd primes](https://github.com/eliottcassidy2000/absolute-shtuka/commit/10a59cae924323323d2ea23e9a637ca43a120c66). Let k be the number of active Newton exponents w_j<n (also j<2^a), with w_(2i+ε)=(s+1)i+v₂(i!)+ε.

In the p-torsion code normalize mode j by dividing its polynomial evaluations by 2^w_j and reducing mod 2. Even mode 2i gives binom(u,i) mod 2 on both balls, because each cross-ball factor has valuation 1 and every remaining unit is odd. Odd mode 2i+1 gives that same function on the minus ball; on the plus ball it is zero since the extra factor is inside that ball, costing at least s instead of 1. Thus its normalized responses are
```
f_+(u)=f(u),        f_−(u)=f(u)+g(u),
f in V_ceil(k/2),   g in V_floor(k/2),
```
where V_j is the span of the first j numerical Lucas modes. As in the odd-prime case, the minimum support of a nonzero *original visible class* on any selected bank is attained in the 2-torsion. A support of zero indicates loss of injectivity.

- For k=2h the two balls are independent: distance min(W_h(m_+),W_h(m_−)).
- For k=2h+1 the two polynomials have the same coefficient in mode h. If it is zero, one arbitrary nonzero lower word in either ball is allowed. If it is one, each ball must independently realize that specified leading coefficient. Thus distance is
```
min(W_h(m_+), W_h(m_−), E_h(m_+) + E_h(m_−)).
```
Here W_0=∞. E_j restricts to words with exact numerical leading index j. The weighted recursion for E_0 is the total weight. For j=A·B+r with B the highest power of 2 not exceeding j, A=1 and 0≤r<B, set z(v) to the smaller of the two weights over low address v. Then E_j(m)=E_r(z): at every nonzero leading fiber choose the unique root at the heavier point, and on the other fibers take zero. Summing ignored higher digits into their weights is allowed. This proves the arbitrary-bank formula.

**Exact example.** Modulo 16 in order four the weights of the first four Newton modes are 0,1,3,4, so k=3. The eight legal roots are all the odd residues. Each sign has two lifts of each u parity. If its total selection is M_± and its two parity counts have minimum l_±, distance is min(M_+,M_−,l_++l_−). To attain distance Δ one needs each M_±≥Δ and l_++l_−≥Δ. Balancing parity counts gives the best l for fixed totals. Thus the exact minimum number of distinct roots for distances 1,2,3,4 is **3,4,7,8**: with both totals Δ an odd Δ misses by one and needs one extra root. In particular one wrong reply costs seven, while one known erasure costs four.

Replay: direct normalized Newton evaluations on seven (n,a) pairs gave 528 equalities to the asserted two-ball basis, and all 256 banks on the eight roots confirmed the four budgets against the seven nonzero torsion words. No claim that these legal substitutions are supplied by the original Lean proof; protection of point-visible data does not remove the point-invisible Fourier ambiguity.
