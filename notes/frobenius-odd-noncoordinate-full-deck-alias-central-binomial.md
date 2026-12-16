# Full meet/join ledgers miss the median price in every odd degree ≥5

The [five-chart noncoordinate pair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/69e4b6ac8591b06a15022ec1ce298a812e4e37e0/notes/frobenius-quintic-full-meet-join-alias-different-median-price.md) extends to every odd n=2m+1≥5, with a price difference exactly binom(m−1,floor((m−1)/2)). The two genuine Frobenius orbits agree on all pure named meet and join ranks, including full arity, and every mixed rank using fewer than n labels. One explicit n-chart mixed expression always distinguishes the carriers by one rank. This is a same-prime result outside the coordinate-split setting, where the [top odd interaction cancels](https://github.com/eliottcassidy2000/abstract-structures/blob/17d5f833f17768222f10a6bef27ffdd71c8d5c44/abstract-concepts/frobenius-odd-degree-penultimate-ledger-catalan.md).

## Two plane banks and their exact local price

Work in three dimensions over a sufficiently large prime field. Bank A has n distinct planes, no three containing one line. Bank B has m+1 planes in a chosen consecutive block H all sharing a line L, and no concurrent triple except triples in H. Realize A by plane normals on a moment curve (1,t,t²) with distinct t. Realize the H normals of B by (1,t,0); choose other normals successively outside the finite union of planes spanned by previous pairs. A prime p>binom(n,2)+1 suffices. All constructions and allowed trial subspaces remain valid over the extension field.

Mask any chart subset S, with dead positions zero. Write k=|S|. Maximize the gain G=2 sum_i dim(Y∩X_i)−n dim(Y); the sum of distances at optimum is 2k−max G. Rank zero gives zero; rank three gives 4k−3n. Rank two gives at most 2k+2−2n, nonpositive for k<n and below the full-space gain for k=n. Rank one gives 2c−n, where c is the number of live planes containing it. In A it never wins. In B it adds exactly 1 to the optimum precisely when H⊆S and k≤floor(3n/4); the full-space gain is then nonpositive, and outside this window the line cannot improve the score. The optimum in every mask is attained by a trial defined over the prime field.

## Mask parity makes the proper deck invisible

Compare E(A)⊕O(B) with O(A)⊕E(B), where E and O are direct sums over masks of the named parity. Missing any chart label permits toggling that bit, preserving the input tuple for every expression using only the remaining labels. Thus every proper mixed rank agrees. The full meet vanishes in every mask, and the full sum rank is 0,2,3 according as k is 0,1, or at least 2, independent of the bank. The full pure reads therefore agree too.

The proper-subspace-block gains add: any trial can be filtered by the block prefixes, and the intersections project inside intersections with its graded pieces. Thus an arbitrary trial cannot beat the sum of the local maxima, while a direct-sum trial attains it. The alternating hidden gain is, up to sign,
```
sum_{j=0}^floor((m−1)/2) (−1)^j binom(m,j)
 = (−1)^floor((m−1)/2) binom(m−1,floor((m−1)/2)).
```
This is the boundary of a truncated binomial sum, not the even coordinate Catalan calculation. Its first gaps for degrees 5,7,9,11,13 are 1,2,3,6,10.

Take n copies with cyclic relabeling and realize them by the conjugate Vandermonde/Moore blocks over F_(p^n), as in the five-chart example. Frobenius sends copy b to b+1, and the single-label masks certify exact orbit length n. The local prime-field optimizers can be chosen identically in the relabeled copies; their direct sum is descended. The factor n in the total cost then cancels when passing from the sum over charts to the mean, giving exactly the displayed gap. Both final ambient ranks are 3n·2^n.

## A single full-arity certificate of the hidden incidence

Choose j0 outside H, possible since m≥2. Read the rank of
```
( meet_{i in H} X_i ) meet
( meet_{j notin H, j≠j0} (X_j join X_j0) ).
```
The first factor can contain L only in a B block with the correct H alignment and every H input live. No outside plane alone contains L, so each oriented star pair must be live on both ends. This forces the full mask, and then the expression is exactly L. Because H is a proper consecutive cyclic block its stabilizer is trivial; only one relabeled copy contributes. Thus this one rank differs by exactly one for every n even while the price gap grows. It is a guard on the marked incidence, not an estimate from its marginal rank deck.

Compare [the exact coordinate approximation curve](frobenius-truncated-coordinate-ledger-exact-normalized-price.md) for how a rank ledger can still be optimally priced in the split case; its assumptions cannot be dropped.
