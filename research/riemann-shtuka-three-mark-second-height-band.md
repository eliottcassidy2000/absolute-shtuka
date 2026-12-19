# The first non-axis height band is a prime-triple test

Take the three columns (1,0), (0,1), (1,4). An integral rank-one projection is P=u(a,b) with au₁+bu₂=1. It passes the primes up to B when a,b,a+4b have no prime divisor at most B. Let q be the next prime after B, and assume q≥13. Height is the maximum absolute entry of P, namely ||u||∞·max(|a|,|b|).

The [axis-only lower band](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e809f29c59a038084ae9f1e36c7c5930b57b4ff7/research/hardy-shtuka-three-line-projection-height-prime-pair-threshold.md) ends at 4q−2. In the next band,
```
4q−2 ≤ height < (9q−3)/2,
```
**all non-axis solutions, up to changing both factor signs, are exactly the following prime triples**:
```
(a,b)=(t,2t+ε):       t, 2t+ε, 9t+4ε
(a,b)=(2t+ε,t):       t, 2t+ε, 6t+ε
```
where ε=±1, all three numbers are primes greater than B, and height=2(2t+ε) is required to lie in the band. Here “non-axis” refers to the image of P, not a constraint on the row sign. Axis solutions can still give an overall minimum below this band.

**Proof.** If the image is not a coordinate axis, both entries of u are nonzero. Since p=2 is checked, a,b are odd, so the Bézout identity requires one even and one odd entry of u. Neither |a| nor |b| is 1 in this band for a non-axis solution: if one equals 1, the Bézout identity with both u entries nonzero forces R=||u||∞≥|other row entry|−1, hence height ≥q(q−1) unless both row entries have magnitude 1. If both row entries have magnitude 1, one of a+4b has magnitude 3 or 5, excluded. Also gcd(u₁,u₂)=1. For R≥3 the other coefficient of u is at most R−1 in magnitude; the equation gives max(|a|,|b|)≥(Rq−1)/(R−1). Hence height≥R(Rq−1)/(R−1)≥(9q−3)/2. The only surviving magnitude pair for u is (2,1) in one order.

Its Bézout equation makes the smaller read magnitude t and the larger 2t+ε. All nontrivial read magnitudes, including |a+4b|, are less than q²: t<(9q+1)/8 and the largest possible third magnitude is 9t+4, smaller than q² for q≥13. So passing the local tests makes every read magnitude prime (the third magnitude is greater than 1). Opposite signs in the first ordering would require t, 2t+ε, 7t+4ε all prime, which is impossible mod 3: their three roots exhaust the residue field. Opposite signs in the second order instead give t, 2t+ε, 2t−ε, again with all three residues forbidden mod 3. Same signs give exactly the displayed forms. Conversely u=(−2ε,ε) or (ε,−2ε) produces the requisite Bézout identity, so every displayed triple is sufficient.

For q=19, realized at B=17 or B=18, t=19 and ε=−1 give (19,37,167) or (19,37,113). Thus the first possible non-axis height 4q−2=74 is actually attained. For arbitrary q≥13, attainment at that endpoint is precisely primality of 2q−1 and of at least one of 9q−4 or 6q−1. This is a classification of a finite height band in the marked projection problem, not an all-prime projection or an assertion that any such triple family is infinite.
