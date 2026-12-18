# Gluing the eight nearest nine-cube trades

The [named nine-cube exchange audit](https://github.com/eliottcassidy2000/math/blob/62fe28e98361233897c67d8194e916537bd45073/research/split-witt-nine-cube-flat-frontier-exchange-barrier.md) gives eight minimal four-replacement trades from one all-marked 40-center parent. Keep their old and new sites separately. Their disjoint simultaneous compositions form exactly the independent sets of **two disjoint 4-cycles**. Consequently the trade-count polynomial is
```
(1+4z+2z²)^2 = 1+8z+20z²+16z³+4z⁴.
```
A selection of k trades gives exactly 4k replacements and 4k contacts. This counts only compositions of both named sets from each original minimal trade; it does not enumerate all boards at those distances.

## Named data and certificate

Use the fixed 40-center parent from the cited audit. In order, the deletion and insertion sets (decimal labels) are:
```
7,25,194,410       | 21,199,409,466
7,351,388,410      | 4,87,346,400
25,194,220,321     | 157,206,265,451
63,99,184,418      | 60,111,354,424
63,293,418,510     | 45,255,417,490
99,184,228,377     | 102,180,312,371
220,321,351,388    | 94,140,256,331
228,293,377,510    | 165,246,305,507
```
These are exactly the eight minimal witnesses: each can be checked against the parent and the exhaustive audit proves there are no more. All insertion supports are pairwise disjoint. Two trades are incompatible as disjoint replacements if they share a deleted site or if some two new sites have distance two. The only incompatible pairs, numbered starting at 1, are
```
(1,2),(1,3),(2,7),(3,7),  (4,5),(4,6),(5,8),(6,8).
```
This can be verified by testing intersections of the old lists and popcount of XOR for every pair of new sites. Against retained old sites, every new site's distance-two blockers are already removed by its own trade. Thus these pairwise conflict tests suffice for arbitrary independent selections.

For the contact count, enumerate all 256 subsets, keep those with no listed pair, form the old parent minus their deletion lists plus their insertion lists, and count differing-by-one pairs. For sizes k=0,1,2,3,4 the only values are respectively 0,4,8,12,16, with the polynomial's multiplicities. One can also check additivity without the subset loop: for each compatible pair of trades, its two insertion sets have no cross contact and neither trade deletes the old partner of an insertion in the other; inspect the lists against the parent. Since old sites do not contact one another, these pair checks give exactly the independent sum of the individual contact counts. Distinct selections give distinct boards since every insertion is named and the insertion sets are disjoint.

This is a complete graph of compatibility for a particular minimum-trade menu, not an isometry-class count or arbitrary larger exchange law.
