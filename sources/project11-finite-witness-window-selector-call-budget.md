# Project 11: finite prime certificates without an upper bound on the pool

The [source audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff94d4843d598f83019132a4fe605f38d7ee8b4d/sources/heraclitus-project11-shared-selector-log-prime-mass-20261215.md) of original [v285448](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L89-L101) identifies a stable terminal predicate: only the avoidance integer M changes. Fix one marked admissible input, let eligible primes be p>k, and put H=kJ. Treat each use of the existential selector as furnishing one witnessed prime. This is a bound on invocations of the mathematical interface, not extraction of an executable selector from Lean.

## Exact universal size of a log-mass certificate

Start with a finite forbidden set F of eligible primes, w(F)≤H, where w is the sum of distinct log primes. At each step feed the product of F and all returned primes as M, as long as its log remains ≤H. The next witness is not in F or in the old list and satisfies the same terminal predicate. Stop when the selected mass exceeds H−w(F).

Order the eligible primes outside F as ℓ₁<ℓ₂<⋯. The exact worst-case number of calls needed for a certificate of that mass is
```
min { t≥1 : log(ℓ₁⋯ℓ_t) > H−w(F) }.
```
The upper bound follows because any t distinct eligible primes outside F weigh at least as much as the t smallest. For the lower bound within the interface, take the abstract good pool to be F together with those t smallest outside primes: its total exceeds H, but no t−1 of its permitted primes reach the certificate mass. This is logical sharpness, not arithmetic realizability of that pool. For F empty this produces a finite set of genuinely terminal primes of mass >H; every admissible future avoidance integer misses at least one prime in that finite set. For F nonempty it provides the same guarantee against the remaining avoidance budget outside F. The strict inequality is necessary even when the product exactly equals the budget endpoint.

## A common finite window need not contain all terminal primes

Apply extraction with F empty to finitely many inputs; take W to include their finite certificates, for example the interval of eligible primes up to the largest witnessed prime when the lower eligibility cut agrees. Then w(P_i∩W)>H_i for every input. The [finite packing criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/34285c0cea633143a957930cfc52beaa8aecf855) uses only these restricted masses, not confinement of each entire P_i to W. Thus the selector alone can furnish a witness window (with explicit call counts), but it does not bound the numerical top of that window or make the packing test succeed. Disjoint abstract pools still refute any unconditional common prime from the bare interface.

For charts obeying the [joint serialization hypotheses](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0857ed5d9497cd6ccd788d2c38c99e267daa1885/sources/project11-disjoint-chart-serialization-common-prime.md), apply extraction once to the joint instance. The *same finite certificate* then serves every embedded chart and every later avoidance integer within the joint budget. This remains source-level and conditional on the common enlarged parameter envelope; in particular it does not identify the published abc and Roth parameter choices or reconstruct global absolute shtuka.
