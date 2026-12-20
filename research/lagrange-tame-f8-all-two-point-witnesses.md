# All minimum off-target witnesses form matchings in the tame F8 model

[Hadamard's witness](https://github.com/eliottcassidy2000/math/blob/f6ce43ab64adba39a96c2f08cb3871e7655b53cb/research/hadamard-tame-f8-two-off-target-point-certificate.md) shows that the XOR on the four pins can be reproduced by two off-target orbit evaluations. The **complete** family of two-point witnesses gives simultaneous restrictions: below weighted degree 4u+4v a pinned fiber has to choose an endpoint from each edge of a single fixed matching. That matching has four edges for v<2u and eight for v≥2u. Here u≤v and the inputs are (x,y).

## Witness census

Write the field as F2[t]/(t³+t+1) and number elements by their coefficient masks in the basis 1,t,t². Choose the lexicographically smallest representative in each simultaneous-Frobenius orbit. The four witness edges that always survive are
```
(2,4)—(2,6), (2,5)—(2,7),
(3,4)—(3,6), (3,5)—(3,7).
```
When v≥2u the following four also occur:
```
(2,0)—(2,2), (2,1)—(2,3),
(3,0)—(3,2), (3,1)—(3,3).
```
These are all two-orbit witnesses, not all pairs of individual points; each edge permits choosing any point in each of its two three-element orbits. No singleton can be a witness, since the constant function reads 0 on the four pins and 1 at a singleton.

To replay, the degree <4u+4v coefficient-orbit list starts with the eleven representatives in Hadamard's table. Sorting the inequalities max_{(a,b) in orbit}(au+bv)<4u+4v shows exactly three deletions: (0,7) at v/u=4/3, (1,6) at 3/2, (0,3) at 2, with no other change. Their strict endpoint convention matters. In each resulting list, compute the binary column v(P) formed by evaluating the permitted orbit sums at the 20 nonfixed orbit representatives. A pair is a witness iff v(P) XOR v(R) is the four-corner XOR column. Comparing the 190 unordered pairs gives counts 4,4,4,8, respectively, and the explicit matchings above.

## The named-fiber implication is stronger than one pigeonhole test

Every cheap indicator pins to a singleton and therefore has XOR 1 along **every edge** of the witness matching. Its support consequently contains at least four off-target orbits (twelve physical points), or eight off-target orbits (twenty-four physical points) at v≥2u. Two disjoint cheap indicators must choose complementary endpoints on every witness edge. The weight cut at v=2u therefore doubles an unavoidable support cost even though the sharp degree for three named indicators remains 4u+4v.

For unit weights, take the named labels 00 and 01. At degree seven there are 128 candidates per label and 56 disjoint ordered pairs, as in [the staircase census](https://github.com/eliottcassidy2000/abstract-structures/blob/2295cc91317ca22526c3c66f060147fe324c6e62/abstract-concepts/witt-tame-f8-named-fiber-staircase.md). The matching signature of the first fiber refines the count. In the displayed first matching order, record a bit equal to 1 when the first end of the edge is selected, with the first bit least significant. The only signatures and counts are
```
signature  1  2  4  7  8  11  13  14
pairs     10 10  4  4  4   4  10  10.
```
The second signature is its four-bit complement. An exact replay forms the 24-bit evaluation vector of each of the 2^11 XORs of the degree-seven orbit rows, retaining vectors whose first four bits are the chosen pin singleton. Pair masks with disjoint 20-bit tails and count their signature. Thus most of the 16 nominal matching choices are ruled out by the unobserved coordinates; retaining the matching alone does not reconstruct a fiber.

This concerns invariant finite point indicators. It neither assumes additive maps nor asserts integral descent.
