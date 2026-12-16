# Sharp spectral surrogates for the six-fixture Frobenius alphabet

The [positive Fourier mode on one prime-degree orbit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8709cf7f1fb42fb565d9d8c04d818ff96bdf05c7/notes/frobenius-single-orbit-positive-rank-fourier-mode.md) proves the actual rank kernel is not squared Hilbert. It does **not** break logarithmic repair probes on that alphabet. The optimal noncontracting distortion into squared Hilbert is **8/7**, and into the cut cone it is **7/6**, with explicit solutions. A single logarithmic shift bank consequently gives repair loss at most **16/7** on every cyclic block chart made from those six fixtures, including the positive-mode witness.

## Exact squared-Hilbert comparison

Normalize the fixture rank distances by two. Label the two stars as {0,2,3} and {1,4,5}, with centers 0,1. The center-to-own-leaf edges have distance 2; all other distinct pairs have distance 1. Symmetry permits averaging any noncontracting squared-Hilbert surrogate without increasing its distortion (take the squared distances of a scaled direct sum). Its five real values are:
```
a = center–center     b = center–own leaf     c = center–other leaf
d = two same-star leaves                      e = two opposite-star leaves
```
A squared-Hilbert kernel is conditionally negative semidefinite. Decompose the zero-sum space under leaf swaps and star swap:
* the two leaf contrasts have form −d times the squared norm;
* on the star-antisymmetric vector with coordinates (u,−u,v,v,−v,−v), the form is −2au²+8(b−c)uv+4(d−2e)v². Its determinant condition is 2(b−c)²≤a(2e−d);
* on the remaining even zero-sum direction the form has the sign of 2a−4(b+c)+d+2e.

If the distortion is D<2, the determinant condition forces 2(2−D)²≤D(2D−1), hence D≥8/7. Conversely set b=2,d=1,a=c=e=8/7. The determinant is zero with nonpositive diagonals; the even coefficient is −7; the leaf contrasts are nonpositive. This verifies conditional negative semidefiniteness, and the centered Gram matrix −J K J/2, with J projection onto zero-sum vectors, is positive semidefinite. Realize K as its squared Hilbert distances. The proof is finite linear algebra, independent of an approximate fit to the positive Fourier row.

## The exact cut-cone comparison

A cut satisfies the pentagonal inequality: the sum of distances within a designated triple and within a disjoint designated pair is at most their cross sum. Indeed give the triple weights +1 and the pair −1; the weighted unordered sum for a cut is s(1−s)≤0 with integral s, the weight on one side. Use triple {0,2,3}, pair {1,4}. The original inside sum is 7, and the six cross distances are all 1. Thus any noncontracting cut surrogate has distortion at least 7/6.

For an attaining cut sum take:
```
{0,1}                               weight 2/3
{1,2}, {1,3}, {0,4}, {0,5}          each 1/6
{1,2,3}                             weight 1/2
{2,4}, {2,5}, {3,4}, {3,5}          each 1/6
```
It gives b=2,d=1,a=c=e=7/6. This is worse than the squared-Hilbert solution, but it gives a literal finite collection of binary cut marks.

## One shift bank for every word on the alphabet

Use the conjugate-column model in which coefficient Frobenius rotates the n blocks and each of the six rational planes is stable under entrywise Frobenius. For any length-n word of fixtures, rank displacement f(s) is twice the sum of the normalized distances between the word and its shift. Write g(s) for the same sum using the Hilbert surrogate, still multiplied by two. Then f(s)≤g(s)≤(8/7)f(s) pointwise. The resulting g(s) is a squared-Euclidean shift energy even when f(s) itself has a positive Fourier mode.

Take one bank of ceil(8 ln(2n)) uniform shifts with every nontrivial cosine average at most 1/2, as in the [coordinate probe argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/516d31d4d5b21153905cdb8ddf87c8c01e81845e/notes/frobenius-rank-probe-budgets-and-equal-rank-spectral-obstruction.md). Apply the Fourier estimate to each coordinate of the centered Gram realization, then sum. The bank depends only on n, not the fixture word:
```
avg_all f ≤ avg_all g ≤ 2 avg_bank g ≤ (16/7) avg_bank f.
```
The [rank-median bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md) places nearest invariant repair distance below avg_all f. The cut solution alone gives the weaker 7/3 factor. No spectral sign for f was assumed. The conclusion also survives direct sums of such block words in one fixed cyclic frame. It does not cover arbitrary subspaces in that ambient space, compare different Frobenius models, or repair the cross-prime tower defect.

## Reuse ledger

The [coordinate membership atom comparison](https://github.com/eliottcassidy2000/math/blob/5198890e115cfa70830a020f8a5ab22232e75b34/research/coordinate-rank-repair-membership-atoms-and-tower-averaging.md) provides the literal cut reading but not a cut realization of a general rank metric. The [marked Pell quadratic tensor](https://github.com/eliottcassidy2000/math/blob/ad1db7b2d9ac13ebee40cd5fd84904bb71e6f7ad/research/collatz-pell-quadratic-tensor-scalar-alias.md) is the related distinction between a faithful operator read and a cheaper surrogate sufficient for one observable. The [coherence versus cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) keeps the cost estimate separate from constructing or gluing the nearest object. Here the only repaired quantity is the mean displacement bound, not the actual same-prime repair chart.

## Exact cut check

```js
const parts=[[3,4],[6,1],[10,1],[17,1],[33,1],[14,3],[20,1],[36,1],[24,1],[40,1]];
const G=[0,1,0,0,1,1];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 const a=i<2,b=j<2,s=G[i]===G[j];
 const want=a!==b&&s?12:!a&&!b&&s?6:7;
 const got=parts.reduce((v,[mask,w])=>v+w*(((mask>>i)^(mask>>j))&1),0);
 if(want!==got)throw Error([i,j,want,got]);
}
```
