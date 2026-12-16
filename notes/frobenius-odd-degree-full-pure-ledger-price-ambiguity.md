# Every odd degree ≥5 can hide repair price from the full pure ledger

For n=2m+1≥5 and every sufficiently large prime p, two genuine degree-n coefficient-Frobenius orbits over F_(p^n) have equal pure meet and join ranks for every named subfamily, and equal mixed-expression ranks on at most n−1 named charts. Their exact repair prices differ by
```
binom(m−1, floor(3n/4)−m−1).
```
In degrees 5,7,9,11,13,15 the gaps are 1,2,3,6,10,20. Ambient rank here is 3n·2^n; no minimality or constant-relative-gap assertion. This extends the [concrete quintic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69e4b6ac8591b06a15022ec1ce298a812e4e37e0/notes/frobenius-quintic-full-meet-join-alias-different-median-price.md), contrasts with the [odd coordinate cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/17d5f833f17768222f10a6bef27ffdd71c8d5c44/abstract-concepts/frobenius-odd-degree-penultimate-ledger-catalan.md), and does not obstruct the [coordinate approximate moment method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/19cd676da24131ef5de51b3529cd9c0a4db28dac/notes/frobenius-coordinate-rank-ledger-sharp-approximation-and-low-moment-budget.md).

## Two fixtures and their threshold
Use n hyperplanes in a three-dimensional space, described by projective normal points over F_p. In A choose an arc (for instance n points on a conic). In B put the consecutive marked block J={0,...,m} on one projective line, and select the others greedily outside all secants of earlier points. This is possible, for example at primes p>binom(n,2)+n, by counting the points covered by the forbidden lines. Consequently the only collinear subsets of at least three points in B lie inside J. Equivalently, only the hyperplanes in J can contain a common line in a group of more than two, and their common line is not in any other hyperplane. These incidence facts persist on extension of scalars.

On a live mask S of size k, maximize G=2 sum_i dim(W intersect X_i)−n dim(W). Rank 0 gives 0. Rank 3 gives 4k−3n. Rank 2 gives 2k−2n plus 2 if it is a live hyperplane; it cannot improve the optimum (for k<n this is nonpositive; at k=n the full-space gain is n). Rank 1 gives 2c−n if its line is in c live planes. It is positive exactly in B when J is fully live, takes value 1, and improves the optimum exactly when k≤floor(3n/4). Thus the only difference in maximum gain is a unit pulse on masks J contained in S with |S|≤floor(3n/4). All maximizing values are attained by rational subspaces over F_p.

## Hiding the pulse and recovering it
Use L=E(A)⊕O(B) and R=O(A)⊕E(B), where E/O sum the tuples over even/odd live masks and set all inactive charts to zero. As in the quintic, toggling any unused input proves identity of all proper mixed ranks; full pure meet is always zero and full sum depends only on k, so the full pure ledger agrees. Costs add by the block filtration argument. Put t=floor(3n/4)−m−1. The difference in summed objective is, up to sign,
```
sum_(j=0)^t (−1)^j binom(m,j) = (−1)^t binom(m−1,t).
```
Cycle n copies by the conjugate Vandermonde basis, exactly as for the quintic; rational block minimizers give a fixed optimum and the n copies cancel the n in the average chart distance. Singleton masks witness exact period n.

An explicit detecting expression is the intersection of the meet on J with the sum on J^c. In A it is zero. In B it is the common line exactly when J is live and at least two of its m remaining planes are live. A proper consecutive interval J has full orbit length n, so just one of the cyclic relabelings contributes. The absolute difference of the ranks of this expression is |sum_(j=2)^m (−1)^j binom(m,j)|=m−1. The mixed test sees a different quantity from the price difference; it merely separates these two witnesses. This is finite and same-prime only.
