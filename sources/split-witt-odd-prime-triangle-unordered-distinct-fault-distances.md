# Duplicate and degenerate odd-prime triangle probes have exact removal costs

For phases g(0)=0 on V=F_p^r, p odd, let N=|V| and read δg(x,y)=g(x)+g(y)−g(x+y) modulo the linear gauge. The [full ordered bank distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md) is 3N−5. If exchanged inputs are one probe, the exact distances are:
```
bank                                    distance
unordered, including x=y                (3N−3)/2, N>=19
unordered, x≠y                          (3N−7)/2, N>=19
unordered, all three roles nonzero
  and pairwise distinct                 (3N−9)/2, N>=21
```
In each range only a single changed nonzero point, modulo the linear gauge and nonzero amplitude, attains the distance. We merge just the interchange of the input slots.

## Putting back the missing reports costs only a constant

Consider a phase difference at or below the indicated distance. Write w for its retained failure count when regarded as ordered. If diagonals are retained, its full ordered count is at most 3N−3 immediately.

If diagonals are removed, the identity
```
δg(x,y)+δg(x+y,x)=δg(x,x)+δg(2x,y)
```
shows that for each failing diagonal x, every y for which the other three addresses are retained forces at least one retained failure. When only diagonals are deleted, exclude y=0,x,2x. Each of the three address maps is injective on (x,y) (use that 2 is invertible), so the number of failed diagonals is at most 3w/(N−3). At w<=3N−7 this is at most nine as an integer for N>=19. Thus the full failure count is at most 3N+2.

For genuine three-point reports, the same identity excludes at most y=0, ±x, ±2x. Thus at most 3w/(N−5) diagonals fail, at most ten for w<=3N−9 and N>=21. In addition,
```
δg(x,y)+δg(x+y,−x)=δg(x,−x).
```
Excluding at most y=0,x,−x,−2x makes both addresses on the left genuine; both address maps are injective. At most 2w/(N−4) opposite-input rows fail, at most six as an integer. Hence the full ordered failure count is at most 3N+7. Zero-input rows are identically zero.

## Discrepancy counting at the stated thresholds

In every case the full ordered failure fraction epsilon is less than 1/6 at the stated thresholds. The [majority self-correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md) therefore finds a linear gauge with discrepancy support h<=epsilon N/(1−2epsilon)<N/4. For the last inequality, the full counts are at most 3N+2 for the first two cases and 3N+7 for the third; insertion verifies the inequality at N=19 and N=21 respectively and it improves thereafter.

The number of ordered rows hitting the discrepancy in exactly one of the three roles is at least 3hN−6h². All fail. At most 2h diagonal and 2h opposite-input rows can fail, even before puncturing, since a discrepancy must occur at one of their at most two nonzero positions. The retained ordered count is thus at least 3hN−6h² minus respectively 0, 2h, or 4h. On 2<=h<=N/4 the concave bound at both endpoints exceeds the corresponding permitted ordered count (3N−3, 3N−7, or 3N−9), so only h=1 remains.

A single changed nonzero point fails in 3N−5 full ordered reports, including exactly two distinct diagonal failures (x equal to the changed point or its half) and two opposite-input failures. These two types are disjoint. Merging interchanged inputs doubles the weight of no diagonal, and halves the nondiagonal count. This yields all three values and sharpness. The resulting fault budgets are for the specified finite probe banks; no arithmetic comparison between primes is obtained.
