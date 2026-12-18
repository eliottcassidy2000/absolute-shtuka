# A precommitted Witt split has a rank-parity obstruction under erasures

The [named-support multicover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26cc0d105e407c607964a40dc7e3e171200ea906/sources/witt-integral-named-support-prime-multicover.md) and [higher-rank Fano test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5201b21c4b576673f606f7adb2323447f56ec4ed/sources/riemann-witt-named-rank-three-deletions-fano-complements.md) allow new integral combination coefficients after an erased name is identified. What if the same coefficients must be chosen ahead of time? In full top rank there is a new global obstruction, even if every remaining bank separately has the maximum number of Smith units.

Let A be the matrix of the named top images in a basis of their saturated integral image, of rank r>0, so A has r rows. Let C be an n×r integral combination chosen before erasure, such that U=AC is unimodular. Each erased name removes its one rank-one contribution to U; require the recomputed sum of the *remaining terms with the old coefficients* to still be unimodular, not necessarily equal to U. This condition is weaker than asking to keep the identical splitting, but stronger than choosing a fresh C. The [integral Witt split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md) applies to the resulting unchanged-coordinate top basis when it exists.

## One erasure: odd rank is impossible, and every even rank is realizable

Write a_i for the named column and c_i for the corresponding row of C. Set P=CU^(−1)A, an integral idempotent matrix of rank r. The determinant lemma gives
```
det(U−a_i c_i)/det(U) = 1−P_ii.
```
If all single erasures survive, each P_ii is 0 or 2. Their sum equals trace(U^(−1)AC)=r. So odd rank cannot work, and exactly r/2 names have diagonal 2. In rank one, the named row (2,3,5) gives a simple strict separation: any pair has gcd 1 and admits a replacement Bézout combination, but no combination chosen ahead of time survives all one-name losses. It is realized by the square-zero operator from the named-support note.

For r=2 take the three columns e_1,e_2,e_1+e_2 and the matching rows (0,−1),(−1,0),(1,1). Their sum U is I_2 and P has diagonal (0,0,2); the three one-erasure determinants are 1,1,−1. Block sums realize every even rank. These matrices are themselves top operators of square-zero models: put the source names and the rank-r image in separate direct summands and let t send sources by A and kill the image.

## More erasures: an exact parity graph and a power-of-two obstruction

For a set J of erased indices the matrix determinant lemma gives
```
det(U−A_J C_J)/det(U) = det(I−P[J,J]).
```
Over the integers the exact criterion is that all these determinants for |J|≤f are ±1. Modulo 2 the criterion for invertibility is much simpler: **the directed support graph of P mod 2 has no directed cycle of length at most f**, counting a loop as length one. Indeed the condition det(I−P[J,J])=1 for all those J is, by expansion in principal minors and induction on |J|, equivalent to vanishing of each nonempty principal minor of size ≤f. A determinant computed from a graph with no short directed cycle must vanish on those principal submatrices. Conversely a shortest directed cycle has no extra directed edges among its vertices, since such an edge would create a shorter cycle; its principal minor is nonzero. This proves the graph criterion, which is necessary but not on its own sufficient integrally.

The sum of the size-k principal minors over F₂ is binom(r,k): P is a projection of rank r even after reduction, since U is unimodular and U^(−1)A is a left inverse for C. Equivalently det(I+zP)=(1+z)^r. Its first nonconstant nonzero term is at k=2^v₂(r). Thus tolerating f erasures with coefficients fixed requires
```
f < 2^v₂(r).
```
For two or three erasures r must already be divisible by four. This is a restriction on precommitment, not on the recomputed matroid multicover: in the latter model an erased column can change the selected basis and all coefficients.

The [pinned Lean realization](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L108) supplies named coefficient dependencies, not a common integral image with an erasure protocol. The test can reject a proposed integral comparison with fixed coordinates, but does not identify or rule out the missing absolute shtuka definition.
