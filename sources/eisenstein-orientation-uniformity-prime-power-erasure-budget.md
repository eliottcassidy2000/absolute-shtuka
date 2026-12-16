# Exact orientation volume for uniformity after erased factors

Extend the [index-eleven support and uniformity budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4ec7ef9bced1c5565723f245c6d63e4200604da/sources/eisenstein-index-eleven-factor-erasure-support-and-uniformity.md) from a specific four-state bank to any cyclic obstruction group. A factor contributes the uniform choice among exponents 0,…,e, with step c in C_m. Its orientation volume is e+1, counting exponent choices even when they give the same residue. Freezing a factor at any of these exponents only translates the sum of the surviving factors.

**Theorem.** For m>1, a bank uniform after any f factor freezes has orientation volume divisible by m^(f+1). This bound is sharp in the abstract bank model: use f+1 full-cycle factors. For m=p^a there is also an exact interval certificate, including all volume minimizers.

## Proof

The Fourier product at a nontrivial character vanishes iff some factor contributes a zero geometric sum. To remain zero after f freezes, each nontrivial character must have at least f+1 different vanishing factors. This is an exact criterion, not merely a bound on the largest Fourier coefficient.

For C_(p^a), let v=min(a,valuation_p(c)) where v=a for c=0, and b=valuation_p(e+1). A character of order p^j evaluates c in an element of order p^max(0,j−v). The factor therefore annihilates exactly the levels

    v+1 ≤ j ≤ min(a,v+b).

Every one of the a levels has to be covered at least f+1 times. Each factor contributes at most b coverings, so the sum of b is at least a(f+1). Equality in volume holds exactly when each e+1 is a power of p, every factor uses its whole length budget b (no clipping at a, and an empty interval only when b=0), and each level is covered exactly f+1 times. These conditions also suffice, since every nontrivial character of the prime-power group has one of those orders.

For general m, apply the same reasoning to the pure p-power characters of C_m for each p^a‖m. Each yields the corresponding p-adic divisibility of the total volume. Full-cycle factors prove sharpness. Merely covering the pure levels need not suffice when m has multiple primes: in C6 the common step 1 with exponent bounds 1 and 2 kills characters of orders 2 and 3 separately, but not order 6. Their volume is 6 and the sum never reaches residues 4 or 5. The full Fourier criterion, with every character order included, still applies.

## Two different optimal banks for C4

At f=1 the minimum volume is 16. One bank uses two order-four steps with exponent bound 3. Another uses four binary factors: two order-four steps and two order-two steps, each with exponent bound 1. The latter's two adjacent intervals each have length one and cover separate character levels. Both have the same optimal volume; the number of physical factors differs. This is independent of the [total-variation formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/117f80d3b1964279490ee46fdac0314784d3db9b/sources/eisenstein-index-eleven-exact-total-variation-after-orientation-freezes.md), which quantifies nonuniformity after the threshold is crossed.

This counts an abstract orientation bank. Realizing its factor types with actual shifted norm values is a separate arithmetic constraint.
