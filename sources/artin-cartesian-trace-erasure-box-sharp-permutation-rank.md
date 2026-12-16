# Exact permutation Frobenius ambiguity for a Cartesian box of erased traces

The [prime-chain formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md) extends to any number of primes when the set of lost divisor reads is a Cartesian box. The terms are not generally multiplicative for arbitrary non-Cartesian erasure patterns. This result concerns the permutation-factor portion of the [released Artin/Dedekind trace interface](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ddb61ddcac6814ff04133ca9a2490833ef8ee38/sources/heraclitus_artin_dedekind_missing_divisor_trace_exact_rank_20261216.md), not the rational-factor norm or a holomorphy theorem.

Write m=product p_i^J_i. Erase just the traces whose exponent tuple lies in E_1 × ... × E_s, for arbitrary E_i contained in {0,...,J_i}. Keep the rank trace T(m). Split each E_i into maximal intervals I=[a,b] and assign
```
cost_i(I) = 2 p_i^(a+1)   if b<J_i,
             p_i^a        if b=J_i.
```
Then the exact first ambiguous common rank is
```
(1/2) product_i min_(I in E_i) cost_i(I).
```
If some E_i is empty there is no ambiguity. Because T(m) is retained, at least one of the chosen intervals is closed. Appending common fixed points attains every larger rank for order dividing m.

## Marked differences and their exact box norm

Index the trace-difference array A by prime exponent tuples and put A=0 outside the erased box. Let B be its mixed first difference (one difference along each exponent axis, with value zero at index −1). This is divisor Möbius inversion: B_e=e times the signed cycle count at length e, so it must be divisible by e. The observed rank difference is zero, hence the smallest common rank associated to any nonzero trade is half the l1 norm of B.

For an erased interval I=[a,b], the first difference is supported on [a,b+1] for a closed interval, or [a,J_i] for a terminal interval. These expanded intervals are pairwise disjoint along each axis even when two erased runs are separated by only one retained index. Thus the mixed first difference splits into disjoint rectangular pieces. In each piece every line along a closed axis sums to zero (hold the other coordinates fixed); there is no condition along a terminal axis. Conversely summing along the coordinates recovers an integral A supported on the chosen erased box whenever these line conditions hold; the closed final partial sum resets to zero before the next interval.

Fix one nonzero piece. On a closed axis, take the **highest** nonzero coordinate j; the zero-sum condition forces j>=a+1. The norm of the other slices together is at least that of this slice by the triangle inequality applied coordinate by coordinate. Divide the slice by p_i^j, which is legitimate in every coordinate. Its entries still satisfy the divisibilities and zero-sum conditions on all other axes, since a different prime is coprime to p_i. Thus restriction to this slice costs a factor at least 2p_i^(a+1). On a terminal axis simply take a nonzero slice; dividing by p_i^j costs at least p_i^a. Iterate through all axes to prove the product lower bound. Multiple disjoint nonzero pieces cannot cancel in this norm.

For attainment tensor the two-entry vector (+p_i^(a+1), -p_i^(a+1)) at a and a+1 on each closed axis and the singleton p_i^a at a on each terminal axis, using the cheapest interval on each axis. The resulting mass array is correctly divisible in every cell and has exactly the lower norm. Taking its positive and negative parts produces actual cycle counts. This is a genuine tensor rule: it compares complete signed lines and accounts for the return cost, rather than multiplying the costs of erasing individual traces.

## Two terminal axes change the threshold

Take m=900=2^2*3^2*5^2. Erase the box E_2=E_3={1,2}, E_5={0,1}. The first ambiguous rank is (2*3*10)/2=30, realized by five 6-cycles versus one 30-cycle. Indeed the only nonzero trace differences occur when the exponents of 2 and 3 are at least 1 and the exponent of 5 is zero. Erasing any one trace from the same box alone would first allow ambiguity at rank at least 180. Thus two terminal rails can be combined even though the marked read at 900 remains intact.

This is the exact product rule for a Cartesian box; it does not replace the single-prime suffix-weight argument in the rational sector. Outside a box, separate line conditions may interact through omitted corners.
