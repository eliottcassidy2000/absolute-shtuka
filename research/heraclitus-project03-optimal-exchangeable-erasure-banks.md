# One phase-bank design optimizes every random erasure count at 136 digits

For the complete eight-mode Project 03 packet at L=64 and degree 8, the [worst-case erasure frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee055f4b954a01b144578f69c6a4eec5164a09c2/research/euclid-project03-complete-packet-erasure-precision-frontier.md) says that each Fourier class must retain at least two inner phases of each parity and at least five in total. This gives a stronger *design* rule for any number M of initially read phases from 40 to 64:

**Distribute the M phases as evenly as possible across the eight Fourier classes, then as evenly as possible across the two parity shores of each class. One such bank simultaneously maximizes the number of surviving choices for every deletion size.** Consequently it maximizes reliability for every exchangeable random erasure law, including independent erasures at any fixed rate and uniform deletions of any exactly specified size. No phase in a different class can compensate for an underfilled class, but this result also prices the many erasure patterns that are not worst-case.

## Local enumerators

For s chosen phases in one class (s=5,6,7,8), count successful deleted subsets by a polynomial in x, with x marking each deletion. The balanced shore splits (2,3),(3,3),(3,4),(4,4) give
```
P5 = 1
P6 = 1 + 6x
P7 = 1 + 7x + 18x^2
P8 = 1 + 8x + 28x^2 + 48x^3.
```
For seven phases, exactly three two-deletion patterns empty all but one phase from the three-phase shore: the remaining 18 pairs succeed. For all eight phases, eight triple deletions lie on one shore and fail: the other 48 succeed. The only positive unbalanced type competing at fixed s is (2,4) for s=6, giving 1+4x, coefficientwise smaller than P6. All underfilled banks, including a five-phase (1,4) bank, have no successful subsets, since deletions cannot create success.

## Coefficientwise smoothing

A global successful subset is a choice of successful local subsets in all eight classes, so multiply their polynomials. For any class counts differing by at least two, move a phase from the larger class to the smaller one and rebalance locally. The only polynomial comparisons are
```
P6^2 - P5 P7 = 5x + 18x^2,
P6 P7 - P5 P8 = 5x + 32x^2 + 60x^3,
P7^2 - P6 P8 = 9x^2 + 36x^3 + 36x^4.
```
All coefficients are nonnegative. Repeated smoothing reaches a balanced sequence; multiplying by the other classes' polynomials preserves every coefficient inequality. This proves universal optimality, without making any independence assumption between the erasures.

Explicitly if M=8s+r, 0<=r<8, the optimal number of correctable j-erasure patterns is [x^j] P_s^(8-r)P_(s+1)^r (omit the second factor when r=0). Divide by binom(M,j) for uniform j-erasure reliability. Independent erase probability q instead gives (1-q)^M times the polynomial at q/(1-q), with the endpoint limits understood. Among clean-admissible banks and 0<q<1, the balanced class totals and the balanced shores at size six are necessary for optimality, since any strict polynomial improvement yields a strict improvement at positive x.

For 48 phases, two uniform deletions are tolerated with probability 42/47. For 56 phases the two-deletion probability is 379/385. Even with all 64 phases, three uniform deletions fail with probability 1/651, despite the adversarial guarantee stopping at two. These are recovery probabilities in the marked raw coefficient model, not a statement about an absolute-shtuka geometric construction.
