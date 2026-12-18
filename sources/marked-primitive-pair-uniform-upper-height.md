# Uniform height ceiling for primitive lifts of a dyadic chart

The [CRT lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/821ca953c034dee8a0b6bd3c0024d87444476d4f/sources/marked-dyadic-lifts-unavoidable-height-overhead.md) shows some primitive pair charts of modulus M=2^s require height at least c M sqrt(log M/log log M). An elementary complementary upper bound for every locally feasible primitive pair chart is O(M log M/log log M), with absolute constants.

Take representatives 0≤a,b<M with at least one odd, and consider x=a+Mi,y=b+Mj for 1≤i,j≤R. No pair shares a factor 2. Each odd prime p has one possible residue for each offset modulo p. For odd p≤R, the number of boxes vetoed by p is at most (R/p+1)^2. Summing gives at most
```
R² Σ_(p≥3) p^(−2) + O(R log(2R))
```
by bounding the reciprocal sum by the full harmonic sum and counting at most R terms. The convergent coefficient is less than 1/2 even if one replaces odd primes by all integers ≥3, by comparison to the integral from 2 to infinity.

For p>R, fix i. The positive integer x≤M(R+1) has at most log(M(R+1))/log R distinct prime factors above R. Each vetoes at most one j, since the offsets occupy fewer than p places. Summing i, at most R log(M(R+1))/log R boxes are vetoed by large primes. Taking R=ceil(K log M/log log M) with a sufficiently large fixed K makes the combined count strictly less than R² for all sufficiently large M. Every surviving pair is primitive and has infinity height ≤M(R+1). Finitely many smaller dyadic moduli are absorbed by increasing the absolute constant. The same argument allows any modulus at which the chart is primitive modulo all its prime divisors: those primes never veto.

Thus the worst overhead lies between the square-root CRT scale and the full log-ratio scale. The proof is a two-coordinate upper sieve, with each large divisor of a named first coordinate charged at most once. It does not bound the simultaneous minor problem for larger marked lattice frames or claim a global absolute-shtuka height estimate.
