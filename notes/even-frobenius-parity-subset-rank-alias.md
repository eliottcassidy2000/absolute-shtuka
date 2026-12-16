# At every even arity, all proper-subset ranks can miss the Frobenius repair cost

This extends the [four-chart rank alias](https://github.com/eliottcassidy2000/abstract-structures/blob/09fa1b5d9dd447c6c9eede0beb5fca279cbf71a0/concepts/guarded-computation/frobenius-four-charts-pair-ranks-lose-repair-cost.md). For every even orbit size n=2m≥4, over every finite field F_q, there are two genuine length-n coefficient Frobenius orbits with identical ranks for every nonempty proper named subfamily's intersection and sum. Nevertheless their exact distances to the fixed locus differ by
```
(2/n) binom(n−2,n/2−1).
```
The discrepancy is in rank units; the ambient dimension is 2^(n−1) for both examples. This is same-prime finite-dimensional descent only.

## A parity pair of actual orbits

Over K=F_(q^n), give one axis to each even subset of Z/n in the first carrier, and one axis to each odd subset in the second. Rotation partitions each carrier into cyclic blocks of lengths r dividing n. Realize a length-r block in K^r by a Vandermonde basis on all conjugates of an element of F_(q^r) of degree r, so coefficient Frobenius cyclically permutes its axes. Chart i contains exactly the axes whose subset contains i. The chart orbits have length n: each pair of labels is distinguished by a singleton in the odd carrier and by an even two-set in the even carrier. For a proper nonempty query index set I, the rank of its intersection is 2^(n−|I|−1) in both carriers, since the unassigned coordinates have equal parity counts. Its sum rank is 2^(n−1)−2^(n−|I|−1), by counting subsets avoiding I.

## Exact repair distance

For a trial subspace use its pivots in the displayed coordinate basis. Intersection with a coordinate chart has pivot set contained in the overlap of the two pivot sets. Hence rank distance is bounded below by the Hamming distance of the pivot supports. The coordinate majority choice attains the lower bound and is Frobenius invariant. Thus a subset axis of occupancy k contributes min(k,n−k)/n to the exact repair distance. Subtracting the two repairs gives
```
(1/n) sum_k (−1)^k binom(n,k) min(k,n−k)
 = (2/n)(−1)^m binom(n−2,m−1).
```
For the equality, replace min(k,2m−k) by m−|k−m|, use symmetry, and apply the two standard partial alternating binomial sums to (m−k) at 0≤k<m. Alternatively write the full alternating sum as the alternating (n−2)nd difference of the discrete second difference of min(k,n−k): that second difference is −2 only at k=m−1 and is zero elsewhere. This directly gives the stated sign and magnitude.

This is the same parity-cube move as an XOR hidden-variable construction: deleting any named chart leaves one unconstrained bit and makes the two banks equinumerous. Unlike the cubic case, arbitrarily high but bounded arity cannot price descent uniformly over all orbit sizes, even with all intersection and sum ranks up to that arity.