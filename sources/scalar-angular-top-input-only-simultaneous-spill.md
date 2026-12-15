# Exact simultaneous spill for the top-input-only bank

Take [Cauchy's rank-two terminal comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c9818bde29ef11e9e601f96d346e19dfe90fa4b7/sources/scalar-angular-prescribed-first-digit-each-layer-spill.md). Prescribe a first-layer word f at ambient depth b≥2 and set every reciprocal input except w_b to zero. Let ρ(f) be the minimum number of projective linear-form powers needed for f. If 1≤j≤(p+1)/2 (and j≤p−2), the exact **sum of the support sizes at output depths 2,…,b** is
```
ρ(f) [(b−2)(p−1) + (p−j)].
```
Hence for j>1, b≥3, the individual minima cannot all be attained in this restricted bank. One optimal support profile is (p−1)ρ(f) at each intermediate layer and (p−j)ρ(f) at the top. This does not rule out the sum of the separate minima when lower reciprocal inputs are allowed.

## Why branching costs more than the intermediate saving

At reciprocal depth d−1 mark a parent active if its descendants in w_b sum to a unit mod p. Its p children have weights given by the corresponding descendant sums mod p; their sum is nonzero. The unique orthogonal output parent at depth d−1 sees, after dividing the depth-d read by p^(d−1), the convolution of those weights with translated j-th powers. This is Cauchy's child-block identity with all other input depths zero. The coefficient of degree j is a unit. Consequently:
* If exactly one child has nonzero weight, there are p−1 nonzero reads mod p after division, and exactly one active child to charge on the next level.
* If at least two children have nonzero weights, there are at least p−j nonzero reads and at least two active children to charge on the next level.

These modular supports are lower bounds for the original support mod p^b. Disjoint active parents have disjoint output child blocks (orthogonality is a projective bijection in rank two). Write T_h for the lower price of an active parent with h output levels remaining. For one level, T_1=p−j. For more, the two cases give
```
T_h = min((p−1)+T_(h−1), (p−j)+2T_(h−1)).
```
As T_(h−1)≥p−j≥j−1, the first entry is no greater than the second. Thus T_h=(h−1)(p−1)+(p−j). At least ρ(f) reciprocal roots are active. This uses the same kind of disjoint accounting as [the blocker private-site test](https://github.com/eliottcassidy2000/math/blob/2e4e0487546efb2d2ae9aa72456721cc604f3768/research/gilbreath-span-498-ceiling-149-minimum-direct-jump-to-302.md): first charge the effect that cannot be passed to an overlapping support, then analyze the rewrites. It is not a transfer of the arithmetic proof between the problems.

## Attainment with exact zeros

Choose a shortest decomposition of f. Concentrate the mass at each root in just one top sibling fiber, i.e. follow a single child down to depth b−1. At each intermediate output layer the exact convolution has one nonzero coefficient in the reciprocal sibling block; its translated angular read vanishes at one child and is nonzero at the others. No other block in that root's orthogonal subtree receives mass. At the top, apply Cauchy's unit Vandermonde solve at j prescribed output children, keeping the sum of the coefficients fixed. The j zeros are exact mod p^b, and all other children in that fiber are nonzero at their first possible digit. The resulting cost is the lower bound.

## Example

At p=5, j=2 and f=XY, ρ=2. The joint minima for b=2,3,4 are 6,14,22, above the first layer. The profiles (6), (8,6), (8,8,6) already appear as Cauchy's explicit top-optimal witnesses; the new lower bound shows they are optimal for the sum when w_b is the sole input.
