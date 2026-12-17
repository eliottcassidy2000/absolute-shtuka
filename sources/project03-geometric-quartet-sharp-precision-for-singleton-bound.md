# Exact extra precision for the shortest geometric quartet bank

For the [four geometric binary roots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90e9ce0c78b3adf6b3024841845aea39c0546eab/sources/project03-geometric-four-root-two-extra-bit-noise-frontier.md), let d=2e+h+1 be the required distance. The smallest conceivable bank has N=d+3 times, because four survivors are necessary. Here is the exact extra precision at which that shortest bank becomes attainable:
```
b_min = ∑_(j≥1) min(3, floor((N−1)/2^j)) − 1.
```
Consecutive times 0,…,N−1 attain it and also minimize the largest physical time. In particular the threshold is 0,2,2,3,3 as d goes from 1 to 5. This prices the precision for attaining the universal erasure-count bound in the known geometric-root model, not arbitrary quartets.

With exactly N=d+3 times, the bank succeeds iff *every* four-time subset gives clean reconstruction at the added precision. For a fixed center time a, the largest possible sum of its three differences' 2-adic valuations is the sum, over j≥1, of min(3, the number of other times congruent to a mod 2^j). The same three deepest neighbors maximize every term, because the residue classes through a are nested.

For any bank of N distinct times, start at the root of its binary residue tree and choose a child with at least half the current number of times at each step. This chooses a single center a, not a center depending on j. Its depth-j class contains at least ceil(N/2^j) times; thus it has at least floor((N−1)/2^j) other neighbors there. The largest sum of three difference valuations anywhere in the bank is therefore at least the displayed sum before subtracting one.

Conversely, for consecutive times, the class of any a modulo 2^j contains at most ceil(N/2^j) times; the class of a=0 attains this bound for every j. Therefore the same sum is exactly the worst four-time budget. The [exact geometric quartet inverse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90e9ce0c78b3adf6b3024841845aea39c0546eab/sources/project03-geometric-four-root-two-extra-bit-noise-frontier.md) has clean valuation surcharge one beyond the common geometric factor, which accounts for the minus one. At the sharp precision, any bank has height at least N−1 simply to contain N distinct nonnegative times, and the consecutive construction meets it.

The marked object is the path of a single crowded time through the entire residue tree. Independent pigeonhole maxima across levels would not certify a single bad inverse column; the nested heavy-child choice does.
