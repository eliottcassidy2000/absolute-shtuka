# Generalized erasure weights for genuine odd-prime triangles

For the [genuine unordered bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/173b62d66faee45f46c4f04917169b54b56241e7/sources/split-witt-odd-prime-triangle-unordered-distinct-fault-distances.md), each report has three distinct nonzero roles and is counted once for its unordered input pair. Put N=|F_p^r|, p odd, and L=(3N−9)/2. The minimum erasures hiding s independent phase changes modulo linear gauge is
```
B_s = sL − 3 binom(s,2)
```
for N>=21, 1<=s<=N/7, and
```
2 B_s [1 + 3/(N−5) + 2/(N−4)] < N²/6.
```
In particular this holds whenever 1<=s<=N/24. Equality consists exactly of independent point defects on an s-point set containing no opposite pair and no relation a+b=c among its points, including doubling. This extends the [ordered hierarchy](https://github.com/eliottcassidy2000/math/blob/1b2cfc8b236b1a9a0e53fb8dde612d133f719448/research/split-witt-odd-prime-triangle-generalized-weights-and-second-shell.md) to a bank without repeated or degenerate physical reports. For N=243, eight dimensions of ambiguity cost 2,796 erasures.

## Common gauge after removing degenerate reports

Stack any basis of the hidden subspace as a vector-valued phase. Its genuine ordered support is at most 2B_s. The same cocycle checks as in the scalar puncturing proof show that its deleted diagonal and opposite-input supports are at most 3·2B_s/(N−5) and 2·2B_s/(N−4), respectively: nonzero is now nonzero as a vector, and each forced retained address is still counted injectively per position in the identity. Hence the full ordered failure fraction epsilon is less than 1/6. Vector majority differences give a single vector-valued linear phase and, after subtracting it, m<N/4 active positions. Their nonzero vector labels span dimension s, since any linear dependence among the coordinate reports would contradict the chosen basis. In particular m>=s.

## Pair incidence and cancellation

A named point contributes L positions. A pair shares at most three positions, losing one for opposite inputs or for each doubling that turns a candidate row into a diagonal. Every triple of active points occurring together contributes a positive correction to the second-order inclusion–exclusion sum unless that row cancels, in which case the two effects offset. The only remaining losses are canceled rows with exactly two active points. Cancellation requires collinear labels, so the number of losses is at most 3 sum_j binom(n_j,2), where n_j are the sizes of the projective label classes. There are at least s such classes, giving at most 3 binom(m−s+1,2) cancellations. Thus the erasure count is at least
```
mL − 3 binom(m,2) − 3 binom(m−s+1,2)
 = B_s + (m−s)(L−3m).
```
Since m<N/4 and N>=21 the last factor is positive. Equality forces m=s. The labels are then independent, so no row cancels: equality requires all pairs to share three genuine reports and no active triple to share one. These are exactly the forbidden relations in the statement.

Such sets exist at the required size: for p=3 pull back 1 under a nonzero linear functional; for p>=5 pull back the integers from ceil(p/3) to (p−1)/2. Their sums cannot return to the interval modulo p, and no two labels are opposite. The interval comprises at least p/7 residues (directly for p=5,7 and by writing p=6u±1 thereafter). Pick s points in the preimage and use independent defect labels. For s<=N/24, 2B_s<=N²/8 and the bracketed factor is below 4/3 for N>=21, proving the simpler sufficient range.

The theorem concerns the rank of hidden local triangle phases, not comparison between arithmetic primes.
