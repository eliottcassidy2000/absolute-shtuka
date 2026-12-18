# The dimension-three common-integer frame budget for all faults

[Fermat's two-erasure theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a72540bd2742346a097d4c3761c34c09a2ee6e3/sources/fermat-all-prime-projective-two-erasure-affine-cap-optimum.md) gives seven lines in dimension three. For three erasures, the general binary pair-sum count leaves nine lines possible. The exact number is **eleven**. The same argument gives every error/erasure tier and classifies the optimal multiplicities.

## Statement

In dimension three, take fixed integer columns, each carrying a separate label. One unknown invertible frame sends each marked line to an observed line. Recover the projective frame uniformly over the algebraic closure of every prime field, with up to t wrong line reports and f flagged erasures. Put

    k=2t+f+1 = 3q+r,    0≤r<3.

The minimum number of labels is

    7q + c_r,   (c_0,c_1,c_2)=(0,4,6).

The optimal binary direction multiplicities, up to a Fano-plane automorphism, are:
* r=0: q copies of every direction;
* r=1: q copies on one Fano line and q+1 on its four-point complement;
* r=2: q copies at one direction and q+1 at the other six.

Thus the erasure-only sequence starts 4,6,7,11,13,14,18,20,21 for f=0,…,8. For instance one wrong report needs seven labels; one wrong report plus one erasure needs eleven. Repeated line labels are allowed, as in Fermat's dimension-two model.

## 1. The Fano minimum-basis reduction

For two invertible frames, agreements on line labels are fixed lines of their relative projectivity. A nonscalar linear map in three dimensions has its eigenlines in a plane and a complementary single line, or in a subset of such a union. This is immediate from the dimensions of its eigenspaces; a rank-deficient survivor also fits in a plane. Conversely any plane and complementary line can be made the fixed eigenspaces by assigning different nonzero eigenvalues over the algebraic closure, also in characteristic two. When all tested lines are binary, a nonscalar map agreeing on them either sees rank at most two, or has a direct-sum eigenspace partition of their spans. These spans are defined over F₂, so it suffices to count actual binary planes and outside directions for the maximum agreements.

In the Fano plane, the complement of a line plus one point outside it is an independent triple, and every independent triple arises this way. For instance, for the standard basis triple, the remaining points are the line formed by the three pair sums and the direction of their common outside point (the sum of all three). An invertible binary change of basis proves the assertion for all triples. Hence the marked-frame code distance over the algebraic closure of F₂ is the least total multiplicity on an independent triple. Binary-zero marks, if allowed at all, never improve the distance.

Choose a lightest direction p of weight a, a lightest other direction q of weight b, and a lightest direction outside line pq of weight c. Then a≤b≤c and lightest-basis weight is exactly a+b+c: any independent triple has first weight at least a, second at least b, and at least one member outside pq, of weight at least c. All seven weights have sum at least a+2b+4c, since the third point on pq costs at least b and the four outside cost at least c. Equality is attainable for any ordered a,b,c by making those three groups constant. Now minimize a+2b+4c with a+b+c≥k. For a fixed sum the minimum is achieved by the unique nondecreasing triple with entries as equal as possible. When the largest and smallest differ by at least two, transferring one unit from the former to the latter and sorting strictly lowers the objective: the ordered triple loses at least one unit across a cut with strictly increasing coefficients. The balanced objective is strictly increasing in the sum, so take a+b+c=k. This gives the asserted formula and the optimal multiplicity patterns.

The standard distance condition is exact: distance at least 2t+f+1 makes every admissible corruption/erasure pattern uniquely decodable. If some pair differs on at most 2t+f labels, erase up to f of those labels and divide the remaining differences between the two potential true reports to obtain a received word within t errors of each.

## 2. Exactly the same 0/1 bank works in every characteristic

Use the seven nonzero 0/1 columns of length three for the integer bank, repeated according to the optimal binary pattern. Every triple independent over F₂ has integer determinant ±1. One proof is that a 3×3 binary determinant has absolute value at most 2: border its sign transform by a size-four row and column of ones and use the Hadamard bound 16 on the bordered determinant, which is eight times the original. Odd determinants must therefore have magnitude one. Independence for one or two columns likewise persists, by 0/1 minors. Consequently on every subset the represented matroid rank over any prime characteristic is at least the binary rank.

If a surviving binary set still has full rank and is matroid-connected, every nontrivial label partition has rank sum greater than three. The same inequality holds in every characteristic by the rank comparison; full rank also persists. Thus no extra nonscalar automorphism can agree on that surviving set after reduction at an odd prime. This proves the all-prime upper bound, not just a collection of separate local constructions.

Exact small check: among the 35 triples of distinct 0/1 columns, the determinant magnitudes have counts 6 of zero, 28 of one and 1 of two. For k=1,…,12, evaluating the 28 independent triples and the three-weight minimum gives 4,6,7,11,13,14,18,20,21,25,27,28, agreeing with the formula. The proof does not depend on a finite search.

## Archive links and scope

The [March Fano optimizer session](https://github.com/eliottcassidy2000/math/commit/5bf996ed956d37058abeb59d2ac946b5b76bc702) uses the same seven-point geometry as both obstruction and construction. The [August projective support integration](https://github.com/eliottcassidy2000/math/commit/75afa2630edcfbd0ded00e1dacc21469b90977c2) motivates reading ranks on named subsets rather than recording a global rank alone. The [December Petersen unimodular-chart census](https://github.com/eliottcassidy2000/math/commit/cd0c8a1e10a444c9195e7fea7629eb3e19b3adf6) illustrates the relevant integral distinction: a literal determinant ±1 survives every prime, not just sampled characteristics.

This is a fixed finite frame-readout theorem. It neither supplies the marked lines in the source arithmetic object nor constructs the cross-prime height or Frobenius gluing.
