# First non-coordinate erasure threshold for genuine odd-prime triangles

Keep one report per unordered input pair `{x,y}` on V = F_p^r (p odd), only if x,y,x+y are nonzero and pairwise distinct. The report of a phase h with h(0)=0 is h(x)+h(y)−h(x+y). Work modulo linear gauge. Let N=|V|, L=(3N−9)/2, and B_j=jL−3 binom(j,2).

**Claim.** Suppose N≥21, s≥1, s+1≤N/7 and
```
2(B_{s+1}−2)[1+3/(N−5)+2/(N−4)] < N²/6.
```
The least number of erased reports hiding an s-dimensional space *not* made of independent edits on s named sites is B_{s+1}−2. At equality every such space is, after a common gauge, built on s+1 sites with exactly two tied to the same value. The support has neither antipodal pairs nor any additive relation a+b=c, including doubling. For 81 ternary points and three dimensions the ordinary minimum is **342**, and the first non-coordinate space costs **448** rather than the **452** of the projectively merged bank.

## Lower bound

Use the [common vector gauge and incidence bounds for the genuine bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f092bc3e38f7791990d678d4d9c74c789e107ac/sources/split-witt-genuine-odd-prime-triangle-erasure-hierarchy.md). Stack a basis of the ambiguity as a phase with values in F_p^s. Below or at the claimed cutoff the inequality gives a common linear gauge with m<N/4 nonzero labels. Those labels span dimension s. If m=s the space consists of independent edits at those sites. If m≥s+2, the incidence bound is B_s+(m−s)(L−3m). Its excess over B_s is greater than 2(3N/4−9/2)=L−9/2, which exceeds B_{s+1}−2−B_s=L−3s−2.

Thus a non-coordinate space at the cutoff has m=s+1. There is exactly one independent relation between its labels. In particular there is at most one collinear pair. Relative to B_{s+1}, any loss of an expected pair incidence is a nonnegative correction, and each occupied three-role row adds one unless it cancels. Only canceled two-role rows can reduce the count. If they occur, their sites must form the unique collinear pair, say a,b. Those sites can share at most one row with the same sign on both labels and at most two with opposite signs. In odd characteristic, two nonzero values cannot have both their sum and difference zero. At most two rows cancel, giving the lower bound. Equality requires both difference rows and equal labels. Once that pair is tied, no three-site row cancels: a third label is not proportional to the tied pair, and any relation outside the pair would be independent of the one known relation. Hence equality also requires all three incidences for every pair and no occupied three-site rows. These are precisely the stated support conditions.

## Attainment

Use an (s+1)-site subset of a relation-free fiber bank as in the genuine hierarchy (take a linear-functional fiber at 1 for p=3, or its inverse image of [ceil(p/3),(p−1)/2] for p≥5). Give two sites the same basis label and the rest distinct basis labels. Exactly the two shared difference reports cancel. This space cannot be a coordinate space on s sites in another gauge: each representing vector of the difference between the two gauges would have support at most 2s+1, but each nonzero scalar linear phase has support at least 2N/3. Thus the gauges would agree, which would force the same active sites.

For the 81-point check, write points as base-three integers with digitwise addition. Use sites 1,4,7,10 and labels e1,e2,e3,e3. Among genuine rows touching the sites the only cancellations are `7+12=10` and `10+24=7` in digitwise addition. Independent labels give 450 erased rows, and the repeated label gives 448. Three independent labels on 1,4,7 give 342.

The [analogous merged cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/30fa58deccb48fc29fc75bbe0fe7258deef67c73/abstract-concepts/split-witt-projective-triangle-generalized-erasure-hierarchy.md) has the same two-row saving, but a different incidence baseline. This is a finite triangle-phase theorem, not a comparison across arithmetic primes.
