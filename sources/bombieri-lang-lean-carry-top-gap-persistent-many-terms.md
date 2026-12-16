# The top multiplication-table gap persists with arbitrarily many carry terms

The [exact two-term Lean test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aad2d29cbf91748cfe57c672b9c5a9ed99c0ae80/sources/bombieri-lang-lean-single-carry-exact-multiplication-table.md) has holes below the largest carry C=(2^g−1)². Adding more terms does not fill the top of that gap. Put L=2^g−1≥7. **No nonzero polynomial with individually admissible coefficients can vanish at an integer C in**
[
 L(L-1)+3 le C<L^2.
]
There is no bound on the number of terms in this assertion: the size bound is applied individually to the coefficients. Consequently it applies to each exponent fiber of any single carry in the original Lean gate, including the many-term range. The endpoint L² is still admitted when the carry degree fits. At sizes 3 and 4, the two integers just below this forbidden interval also fail, so the two largest admissible carries are respectively (42,49) and (210,225).

## The gap below an extremal coefficient

Use the [original individually algebraic coefficient predicate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33179.lean#L18-L19), which calls the [integer mass gate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M51105.lean#L19-L26) on one coefficient at a time. For a nonzero eligible α, any witnessing integer polynomial has mass at most L+1. Remove powers of the polynomial variable. If |α|>L−1, the leading coefficient must have magnitude one: otherwise its mass would leave at most L−1 for all other coefficients combined. If the next coefficient has magnitude L, there are no more terms and α=±L. In every other case,
[
 |alpha|le L-1+1/|alpha|.
]
Indeed at most L−1 units of mass are one degree below the leader, and spending all remaining mass at the next degree only strengthens its possible cancellation. Put r equal to the positive root of x²−(L−1)x−1. Then every nonextremal magnitude is at most r<L−1+1/(L−1). Apply the same result to 1/α using the reversed annihilator: either α=±1/L or |1/α|≤r.

## Top-gap obstruction

Suppose a polynomial vanishes at a candidate C, and divide its equation by C raised to the second-highest degree (use zero coefficients for missing degrees). Then the leading coefficient has to be ±1/L and the next has to be ±L. In fact if either fails its respective extremal test, the equation would give
[
 Cle Lr+rac{L^2}{C-1}<L(L-1)+3.
]
The geometric tail estimate uses only |α|≤L and |1/α|≤L; the strict inequality follows from L/(L−1)≤7/6 for L≥7. The two forced real coefficients must have opposite signs because the lower terms cannot cancel a same-sign sum.

After possibly negating the polynomial, the leading two Horner steps therefore give (C−L²)/L. If C≤L²−2, its magnitude already exceeds the maximum possible remaining correction L/(C−1). At C=L²−1 it is −1/L. Whenever a partial Horner evaluation is ±1/L, cancellation by the remaining terms would force the next coefficient to have magnitude at least C/L−L/(C−1)>r. That coefficient must be the opposite-signed ±L, since the permitted remaining tail has magnitude at most L/(C−1). The new partial value is then ∓1/L. Induction makes exact termination at zero impossible, independent of degree.

Finally, if a prime p>L divides C, all nonzero admissible coefficients are p-adic units. Every nonzero integer coefficient of a witnessing polynomial has magnitude at most L, hence is a p-adic unit, and a root of nonzero valuation would make its leading or constant term uniquely smallest in valuation. Use one p-adic embedding of the common coefficient field; at C divisible by p the lowest-degree nonzero term of the carry polynomial is then uniquely smallest. This excludes 43 and 44 at L=7, and 211 and 212 at L=15 (the latter is divisible by 53). The products L(L−1) and L² are supplied by the existing two-term construction. No conclusion is asserted for the full interior below this band or for arbitrary generic tuples.
