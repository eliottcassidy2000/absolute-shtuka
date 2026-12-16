# Full hidden index with faulty whole jets: a sharp thickness frontier

Work over algebraically closed constants of characteristic p>0, with monic degree-d pencil characteristic polynomials of total degree d and irreducible separable observer, as in [the sharp noiseless mixed-jet theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fa69a9c44e1f8f0d9d022ea263d13cf8f0209cc/sources/project04-sharp-positive-characteristic-full-hidden-index.md). Let R be the product of prime divisors of d other than p. In a fixed bank of N distinct locations, allow x wrong whole jets and y flagged whole erasures. Put k=2x+y and r=N−k. If r≤0 recovery is impossible. For r>0, write the positive jet lengths in increasing order and let s be the sum of the first r.

The exact criterion for recovering the full index is:
* s>d; or
* s=d and all of the first r lengths are divisible by R.

Indeed two different indices are separable under the given faults iff their clean lists agree on fewer than r probes. Every r-subset of probes must therefore be noiseless sufficient. If the smallest r do not suffice, a noiseless counterexample on those probes extends to the whole bank by evaluating the same two polynomials at all probes. Its at-most-k discrepancies can be split into y erasures and two sets of at most x wrong probes (or fewer when fewer discrepancies occur). Conversely, if the smallest total exceeds d all r-subsets suffice. At equality, any other r-subset with total d has the identical multiset of lengths as the first r, so no further divisibility checks appear. This is a full-index statement rather than only a [known p-primary-stage bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/812cc5e91e0f722f0d4a6a18d10346807885e2ab/sources/project04-positive-characteristic-hidden-index-frobenius-jet-budget.md).

## Minimal total raw thickness for a prescribed number of probes

Let A=max(r,d+1). The exact answer is the smaller of the following available costs:

    A + k ceil(A/r)                                          (always)
    d + k R ceil(d/(Rr))                                    (only if r≤d/R).

For the first line the r smallest lengths must have sum at least A, so their largest is at least ceil(A/r), as are the remaining k lengths. Achieve equality with a balanced positive r-composition of A and attach k copies of its largest part. For the second line use a balanced positive r-composition of d/R and multiply each part by R; any equality design must satisfy the corresponding integer ceiling. These are attained with any chosen distinct locations.

If the number of probes is free, the overall minimum is d for k=0; d+k for k>0 and R=1; and d+k+1 for k>0 and R>1. The strict branch reaches d+k+1 with ordinary fibers, and the equality branch costs at least d+kR when R>1. Equality d+kR is possible when r=d/R.

For degree six in characteristic two, with one bad whole probe, four probes of lengths (3,3,3,3) are optimal at total 12, while five probes have optimum total 13, attained by (2,2,3,3,3). Nine ordinary probes instead have total 9, attaining the unrestricted minimum. More access points do not monotonically lower the *least total* when their number is fixed. The failure from a short subset is a genuine separable-field ambiguity, not just a rank estimate. Nothing here compares the index in different characteristics.
