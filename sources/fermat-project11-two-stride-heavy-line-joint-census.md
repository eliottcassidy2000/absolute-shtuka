# Two Frobenius strides: exact joint classification and census

[Two-copy heavy-line theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c657f25b1a5c6a6049b4d62a0b78b30f15299c85/notes/project11-two-spaced-frobenius-copies-sharp-classification.md) · [Original source chart M63074](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63074.lean#L99-L120). This extends the necessary gcd condition for the *same* fixed-prime witness to an exact existence test and count. It is a census of model coefficient spaces, not a distribution of the Lean auxiliary's output.

Let L=F_(p^e) and V⊂L have base dimension r≥3. The two strides have fixed fields E_i=F_(p^g_i) and E_0=E_1∩E_2=F_(p^g), g=gcd(g_1,g_2). When stride i succeeds, there is a unique scalar E_i-line L_i with H_i=V∩L_i of dimension r−1. Its single F_p-valued output direction is the one-dimensional annihilator of H_i in V*. Two successful strides return the same direction iff H_1=H_2. The fixed-field lattice fact is the usual [subfield theorem](https://math.mit.edu/classes/18.783/2017/LectureNotes3.pdf#page=2); write [n,k]_p for a [Gaussian subspace count](https://www.math.uwaterloo.ca/~cgodsil/CO434-634/bigGeom2.pdf#page=120), and P(n)=(p^n−1)/(p−1).

## Distinct directions

The exact criterion for some V is g≥r−2 and g_1,g_2 both strictly exceed g. The exact number is zero if these conditions fail. Otherwise, with k=r−2, it is
```
(p^e−1)/(p^g−1) · [g,k]_p ·
(P(g_1−k)−P(g−k)) · (P(g_2−k)−P(g−k)).
```
Indeed B=H_1∩H_2 has dimension k>0. Choose beta in B nonzero. Both heavy lines then equal beta E_i, and their intersection is beta E_0, so V∩beta E_0=B. Moreover V=H_1+H_2. Conversely choose one scalar E_0-line L_0=beta E_0, choose a k-space B inside it, and choose an extension of B by one quotient direction in each beta E_i/B outside L_0/B. The enlarged hyperplanes H_i have intersection exactly B; their sum meets each heavy line in just H_i. Everything is uniquely recovered, including L_0, so the product is exact. The other factors are simply quotient line counts. In particular, nested fixed fields cannot produce distinct directions, even when a bare gcd lower bound allows it.

## Same direction

Some V exists exactly when g≥r−1. Put k=r−1. In the feasible cases the exact count is
```
(p^e−1)/(p^g−1) · [g,k]_p ·
(P(e−k)−P(g_1−k)−P(g_2−k)+P(g−k)).
```
The common hyperplane H belongs to a unique scalar E_0-line L_0. Extend H by a quotient line in L/H outside the union of the two heavy line images. These are proper subspaces, so their union is not everything; inclusion–exclusion gives the factor. This includes nested or identical fixed fields. Recovering H and L_0 from V gives uniqueness.

## Exact examples and the carry boundary

For F_64 at rank three, strides with fixed degrees 2 and 3 simultaneously succeed on exactly 189 of 1,395 spaces, with distinct directions in every case. At rank four none of the 651 spaces succeeds jointly. For F_256 at rank three, fixed degrees 2 and 4 succeed jointly on exactly 5,100 of 97,155 spaces, with the same direction in every case. Replayed all 99,201 spaces in these three ambient-field/rank cases, plus equal-field checks. The replay enumerates subspaces by adjoining an outside vector and deduplicating, then bins their nonzero vectors by x^(p^g_i−1) for each stride: equality of powers is exactly membership in the same scalar E_i-line. A bin of p^(r−1)−1 elements is the required hyperplane.

Neither classification replaces the source's cap or chooses the pivot across primes. The distinction is visible on [Parmenides's order-183 carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/25bb369ecc0b8300f7cd7d20a2ea14d9221f746a/sources/odd-return-first-nontriangular-witt-carry-p13-order183.md): a first positive digit known to be zero is a lost/truncated observable, not a missing Frobenius phase. The named root packet (1,z,−1−z) has rank two and lies in the degree-three extension. Thus either nonzero stride modulo three recovers its rank-two coefficient directions once a packet is supplied, because z is not in the base field. This does not recover the delayed second carry digit from the first. The two tests apply to different marks.
