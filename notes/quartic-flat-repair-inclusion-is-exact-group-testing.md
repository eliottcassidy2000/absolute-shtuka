# One inclusion query can test any subset of the hidden repair cuts

The [mixed-radix classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ee613ee0b88912e76221d6b7d598ac260261824/notes/quartic-frobenius-one-repair-per-rank-mixed-radix.md) identifies the missing mark in a flat quartic repair histogram. Now take operator dimension r=ℓ^s−1, with ℓ a prime. Given the flat histogram, suppose the oracle answers one named question: is the unique repair of half-rank a contained in that of half-rank b? The information content of this oracle is **exactly arbitrary group testing on the hidden radix cuts**. This is specific to the flat mixed-radix carrier.

## Compile and invert an inclusion query

An ordered factorization of ℓ^s into radices corresponds to a subset B of boundary positions {1,...,s−1} in the base-ℓ digit string, numbered from the low end. Each digit in the mixed radix is one contiguous group of the base-ℓ digits. Inclusion of the two repairs means that in every group the integer digit of a is at most that of b.

Mark the positions where a exceeds b at a digit with a minus, and where b exceeds a with a plus. Within a group, the highest nonmatching position decides the comparison. Consequently for each minus at i, there must be a plus above it *in that same group*. If there is no plus above i at all, the answer is always no. Otherwise let j be the nearest plus above i. The condition is exactly: none of the cuts i+1,...,j is present. Take the union of these intervals over all minus positions. The query asks precisely whether B avoids that union. Equal digits give no constraint. In particular, no inclusion query returns more information than one absence test.

Conversely choose any set S of boundary positions to test. Break S into maximal consecutive runs [u,v]. For each run put a minus at base digit u−1 and a plus at digit v, and no other differences. Distinct runs have disjoint pairs of digit positions and the nearest-plus interval is exactly that run. Use only digits 0 and 1 in a,b, so this works for every ℓ≥2. The result is a<b for nonempty S and
     
    repair(a) ⊆ repair(b)  iff  B∩S is empty.

A singleton test at position j simply compares half-ranks ℓ^(j−1) and ℓ^j. Over F₂ for ℓ=2 the forbidden initial quadratic deletes boundary 1; it is known absent and all subsets of the remaining boundaries still occur. For other permitted fields all s−1 boundary bits are free.

## Exact blind and one-error budgets

Write m for the number of free boundary positions. In the unrestricted family, clean reconstruction needs exactly m inclusion replies, by the 2^m possibilities and the singleton bank. With at most one arbitrary erroneous reply, the exact worst-case budgets are

    fixed bank: 3m;       adaptive bank: 2m+1     (m≥1),

when enough distinct named instances of each required query are available, or when rereads are allowed. For s≥3 distinct instances suffice: a singleton uses the two positions j−1,j; at one spare position the digit pairs (0,0), (1,1), and (0,1) give three different rank pairs with exactly the same singleton test. An extra plus at that spare position cannot shorten the interval between the adjacent minus and plus. The binary s=2 case with one free cut has only one informative named comparison, so if rereads are disallowed it cannot tolerate one lie.

For the fixed lower bound compare the all-cuts set against the set with just one cut missing. Only the test on that singleton (ignoring all known-absent cuts) distinguishes them. Their answer words need distance at least three, separately for each possible missing cut. Three singleton instances attain the bound.

For the adaptive lower bound, follow the honest all-cuts path. Every singleton must be tested at least twice on this path: with one or zero tests, the corresponding one-missing world can fake the full transcript with one lie. If a 2m bound were possible, the honest all-cuts path would consist of exactly two instances per cut and no other tests. Reverse its last reply, which is a second singleton instance. The all-cuts world can spend its lie there; the one-missing world for that singleton spends its lie on the first instance instead. The entire adaptive transcript is then the same, so one more reply is necessary. For the upper bound use two singleton checks per cut until the first disagreement. This has spent the only lie; use a third check on that cut and one check on each remaining cut. The maximum is 2m+1, and if all pairs agree the budget is just 2m.

When the number of cuts is known to be small, arbitrary subset tests permit ordinary binary splitting instead of scanning every position. This identifies the mixed-radix decomposition and all inclusions among the unique repairs, but does not recover the original Frobenius cross-ratio operator or its ambient coordinates. It is a same-prime readout theorem, not cross-prime descent.
