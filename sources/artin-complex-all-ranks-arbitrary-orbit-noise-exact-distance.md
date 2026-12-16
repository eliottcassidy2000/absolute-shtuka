# Exact arbitrary-location orbit-trace distance at every complex rank

Let m>1 have prime exponents a₁≥⋯≥a_w≥1, listed with multiplicity over its distinct prime divisors. Read one named representative from each Galois orbit of powers of an operator of order dividing m, and compare complex factors of common positive rank r. Put k=min(w,1+floor(log₂ r)). The exact minimum orbit-trace Hamming distance is
```
d_m(r) = τ(m) / ∏_(i=1)^k (a_i+1).
```
Thus a budget of e arbitrary wrong orbit reports and u marked erasures permits ambiguity exactly when 2e+u≥d_m(r). This extends the previously established [rank-one](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78e89e3474054e3c69c9136fa33eabe9b0827641/sources/artin-complex-rank-one-arbitrary-orbit-noise-exact-distance.md) and [rank-two](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48de5fed861bed9e9d90202793a51766522a9980/sources/artin-complex-rank-two-arbitrary-orbit-distance.md) formulas. It allows all orders m, but not a restriction to exact order of both operands.

## Slice lemma

Write a nonzero signed integer array z on the CRT eigenvalue indices. Its trace word consists of the Fourier values grouped by conductor orbit, with one representative per orbit. Zeros propagate through the orbit by Galois conjugacy. Let L=Σ|z|; the sum-zero condition need not hold for the following induction. For d=min(w,floor(log₂ L)), the number of nonzero orbit slots is at least τ(m) divided by the d largest axis lengths a_i+1.

Split off one prime-power axis p^a, writing the array as p^a slices on the other axes. For each nonzero orbit report of any slice, at least one of the a+1 reports above that orbit is nonzero. Indeed, fix the other-axis Fourier root and view the p-tuple of slice values in the coprime cyclotomic field of the other axes. If all a+1 conductor representatives vanished, conjugation of the p^a-root while fixing the other-axis field would give zero on *every* p^a frequency, contradicting discrete Fourier inversion of the nonzero tuple. Representatives factor by CRT, and changing the representative does not change vanishing.

If exactly one slice is live, every nonzero report of that slice gives a+1 nonzero reports above it, since a root-of-unity multiplier never vanishes. Induction with the same L on the remaining axes proves the bound. If at least two slices are live, pick a live slice with mass at most L/2. Apply induction there, allowing at most floor(log₂ L)−1 discounted axes among the remaining ones. The inversion argument then bounds the full count below by that single slice's count. Discounting the chosen p^a axis as well gives at most floor(log₂ L) discounts; it cannot beat taking the globally largest axis lengths. The empty CRT product supplies the base case.

## Matching factors and fault rule

The difference of two rank-r factors has L≤2r, so the lemma gives the stated distance lower bound. For equality, on each of the k largest-exponent axes take the signed two-point vector δ_0−δ_(p^(a−1)); on every other axis take δ_0. The chosen axis has a nonzero Fourier value only at primitive p^a frequencies, while an unchosen axis is live at every conductor. The tensor difference has positive and negative masses 2^(k−1) and precisely the indicated orbit distance. Use its positive/negative parts as the factors and pad both by identical trivial summands if necessary. A common received word exists precisely when erasures remove enough differing slots for the rest to lie in two error balls, giving 2e+u.

At m=30 the complex distances 4,2,1 first appear at ranks 1,2,4. The [rational](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9c93e4df897d8012da6f75bde877b0af14db56c/sources/artin-squarefree-rational-power-of-two-trace-distance-thresholds.md) thresholds are 1,3,15; the permutation thresholds are 2,6,30. For example m=2^3·3^2·5, whose τ(m)=24, has complex distances 6 at rank one, 2 at ranks two and three, and 1 at ranks four and above. The induction is a local tensor reconstruction argument and does not imply a global Artin realization.

## Rigidity and all smallest-erasure fibres at a distance jump

At the first rank r=2^(k−1) attaining the kth distance, every closest pair has a difference tensor of the following form:

- Choose k prime-power axes so that the product of their lengths a_i+1 is maximal. On every inactive axis choose one fixed eigenvalue index.
- On an active p^a axis choose two distinct indices congruent modulo p^(a−1), and take their signed difference.
- The sole exception is the active order-two axis (if 2 divides m exactly once): when k≥2, its two entries may instead be summed. This puts that axis's live report at conductor 1 rather than 2.

An overall sign merely swaps the two factors. There is no common padding at this first rank. For each choice of active axes, the exact number of closest unordered pairs is the product of p^a over inactive axes and of p^(a−1) binom(p,2) over active axes, multiplied by 2 if the order-two sum option is available. Different choices give disjoint pairs.

### Equality in the slice lemma

At this rank any closest difference has L exactly 2^k; smaller mass discounts fewer axes, hence has strictly higher distance. On any axis with more than one live slice there must be exactly two, both of mass 2^(k−1); a smaller slice would again lose an additional discount. Their sets of live reports in the other axes must both equal the same set of size equal to the full distance: each has at least that many slots, their union has at most that many by inversion, and each live slot therefore gives exactly one conductor report above it.

At such a rest slot, a vector supported at two p^a-indices has Fourier support in a single conductor orbit. A lower conductor p^h with h<a forces its inverse transform to have period p^h. Thus the support size two would force p=2 and h=a−1, with two equal entries at antipodal indices. Its sum is nonzero, so that single conductor must be 1, which happens only for a=1. In the top-conductor case the zero at 1 forces opposite entries and the zeros at lower levels force the two indices to agree modulo p^(a−1). This gives proportional opposite slices, unless the order-two axis permits either sign on a given slot.

Apply this reasoning on every nonbinary active axis first and factor out the signed two-point differences. After those axes and the inactive axes are removed, the order-two vector, if still present, has two unit entries and thus is simply a sum or a difference. For k=1 only the difference has total sum zero. There are exactly k active axes: the product of their lengths must give the full drop, all of them are factors of mass 2, and no inactive axis contributes mass. This proves the tensor classification and count.

### Smallest erasure sets

For a fixed minimum-size erasure set yielding ambiguity, the set itself identifies the active axes and whether the order-two axis is using its sum option. For k=1 the collision classes contain p choices of one eigenvalue in one residue class modulo p^(a−1). For k≥2 in the all-difference case, either factor already shows both indices on every active axis, and its partner is the opposite parity in that box; these classes are binary. If the order-two sum is used and k≥3, there are still at least two difference axes, so the same reconstruction gives a unique partner. If that sum is used at k=2, the sole difference axis p^a instead allows all p choices in one residue class, giving p-way fibres. These are the only multiway cases at a jump under a minimum-size erasure: the coordinate observations in a factor determine the inactive assignments, and in the binary cases determine the active two-point sets and the parity partner.

The counts concern all complex factors with order dividing m. Exact-order requirements may remove some factors, and above the first jump rank common padding and other differences can alter the counts.

### Exact-order filter and order-30 census

For k≥2 in the binary-fibre cases, each factor contains both labels on every active axis. Both factors have exact order m precisely when every inactive frozen label is a unit on its axis and every active pair includes a unit. Replace the inactive count p^a by φ(p^a); for an active a≥2 replace the count p^(a−1) binom(p,2) by φ(p^(a−1)) binom(p,2). For a=1 an active pair automatically contains a unit.

In the single-difference-axis fibres (k=1, or k=2 with the order-two sum), each candidate fixes one label on the difference axis. Its residue class of p candidates is therefore truncated to p−1 if a=1, or either p or zero if a≥2 according as the common residue is or is not a unit. Inactive labels must still all be units, and the order-two sum itself supplies a unit on the binary axis.

For m=30 at rank two, summed over minimal two-erasure menus, there are **105 binary fibres, five triples, and three five-way fibres**, for 150 closest unordered pairs. Indeed the all-difference counts for active pairs (2,3),(2,5),(3,5) are 15,30,60, while the binary sum gives five ternary fibres and three quinary fibres. Exact order 30 leaves **66 binary fibres and two four-way fibres**, for 78 closest pairs. This count is over (erasure menu, fibre) pairs; one closest unordered pair belongs to only one such menu because its full distance equals the size of that menu.
