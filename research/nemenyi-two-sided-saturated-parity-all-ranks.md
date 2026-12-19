# Every saturated two-sided parity profile has the exact padding bound

Let the coordinate comparison graph be complete (2^k−1)-partite with t odd-sized parts. In the [two-sided integral projection problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36ac40b277ce39b4fdc3afa4b9f9277bc7b28a2a/research/riemann-two-sided-mark-exact-multipartite-auxiliary-budget.md), to attain rank k while preserving every named line and both primal and dual edge-pair ranks modulo every prime, the needed number of untested auxiliary axes is exactly **max(0,k−t)**. This extends the [complete rank-three table](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e668a36dd084f60993faeaa128a7524cfe068af7/research/riemann-two-sided-fano-parity-all-profiles.md) to all k and all parity profiles. The proof uses integral identity pairings; it does not claim optimal entry height.

## Reduction to pairings

A t-label palette in rank k is a list of t pairs (x_i,y_i) of nonzero vectors, each primal vector binary and each dual vector signed binary; the supports are distinct on each side, and Σ x_i y_i^T = I_k. Assign each such pair to one odd part, repeating x_i on the primal side and using the dual sign imbalance one. Give the remaining even parts unused nonzero supports independently on each side, using an equal number of both dual signs so their pairing vanishes. Distinct supports give a unit two-by-two minor for every edge: a coordinate in the support difference and any nonzero coordinate of the other vector suffice. Stack the paired rows as X and Y with X Y = I_k; the idempotent is Y X. Left and right graph marks are thus exact over every field. Modulo 2 saturation forces each part to have just one color on each side, so the total pairing on old axes has rank at most t. Each auxiliary axis adds at most one. For t<k the lower bound is attained with t independent standard axes on the odd parts and the remaining standard axes as auxiliaries.

## Signed cubes

In the upper half of the binary support cube, where the last bit is one, take an affine three-cube formed by varying three other bits. Use each point z as its primal and dual support with dual sign (−1) to the power of the sum of the three free bits. The pairing sum is zero: each entry of zz^T has degree at most two in those three bits, so its alternating sum vanishes. Partition the upper half into disjoint three-cubes by fixing the other bits. The cube containing e_k gives two useful choices:
- Keep only e_k with positive sign: one label contributes e_k e_k^T.
- Keep its seven other labels with all their alternating signs reversed: seven labels also contribute e_k e_k^T, because the full signed cube sum was zero and e_k had positive sign.

Every other cube can be kept in full for eight extra labels, with no change to the pairing. Lower-half labels from rank k−1 have last bit zero and cannot collide on either side with these upper-half supports.

## All parameters

For k=1 and k=2 the standard directions handle t=k. The saturated rank-two t=3 palette pairs (e1,e2,e1+e2) with (−e2,−e1,e1+e2). Rank three is the cited Fano table. In rank four it pairs with the upper options 1 and 7 to give t=4,…,8 and 10,…,14. The full t=15 endpoint follows from the [full-cube pairing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89c0bd958d4f992ff62c18b08cfc98d3de865588/research/full-binary-cube-two-sided-integral-projection-without-padding.md). Here is the missing t=9 palette, primal vectors encoded with the least significant bit first:
```
X = [1,2,4,8,6,9,3,11,10]
Y = [[1,0,0,-1],[0,-1,0,0],[-1,0,1,0],[0,0,1,1],[1,0,0,0],[0,-1,0,1],[-1,1,1,1],[1,0,-1,-1],[-1,1,0,0]]
```
Both support lists are distinct and multiplication gives I_4 directly.

For k≥5, the lower half has every size from k−1 to 2^(k−1)−1 by induction. The upper half can have size 1+8j or 7+8j for 0≤j≤2^(k−4)−1. Consecutive such sizes differ by at most six and the lower interval contains at least twelve consecutive sizes, so their sums cover every size from k to 2^k−2. Again the full cube supplies 2^k−1. This finishes the exact classification.

The construction is a finite integral comparison model and does not assert global shtuka descent.
