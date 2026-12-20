# Exact additive repair cost of the low-degree radial register

The [radial repair census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) allows arbitrary pointwise repairs, giving 500 changed labels over F_32 to enforce both pinned translations. If the repair itself must be **additive**, its exact minimum is instead **740**. This is true even if Frobenius is not required of the repair.

In general let q=2^m for odd m≥5 and let ℓ be the least prime divisor of m. Over all Frobenius-invariant pinned radial maps with full register degree at most q−1, and all additive pinned repairs, the maximum number of shared output labels is
```
q²/4 + q + 1 − ℓ.
```
An additive repair fixing the four binary points automatically intertwines both unit translations. The same optimum is attained with Frobenius imposed on the repair.

## Count each direction by rank

Write K=F_q and B=F_2². An additive repair R:K²→B has two coordinate linear forms over F_2, of the form Tr(a x+b y) and Tr(c x+d y). This representation follows from nondegeneracy of the finite-field trace pairing. Pinning B makes the two forms independent over F_2. On a projective direction L=K(x,y), the rank of R restricted to L over F_2 is the dimension of the span of a x+b y and c x+d y in K. This is because scalar multiplication on L varies over all K and trace identifies its binary dual. The three nonzero binary combinations of the coordinate forms therefore identify the only possible rank defects: the K-kernel lines of the two forms and of their sum before taking trace.

If the two K-linear forms are independent over K, these are three distinct rank-one lines and all other lines have rank two. A rank-one line gives at most q/2 matches to its radial label, and a rank-two line at most q/4, with one fewer for label zero on either kind of line because the origin is excluded. Add the origin only once. If n_0 lines have zero color, this gives at most 1+3q/2+(q−2)q/4−n_0=q²/4+q+1−n_0.

If the two K-linear forms are proportional, all three defect lines coincide. The common line has rank zero and all other lines rank two, since the ratio of the two forms cannot lie in F_2 by pinning. If the common line is labeled zero it contributes q−1 matches and the other zero lines contribute q/4−1 each, giving the identical bound. If it has nonzero label it contributes no matches; the bound only drops. Thus even allowing non-Frobenius repairs cannot improve the estimate.

## Sharpness

The radial degree condition in the linked census forces an odd count of zero-colored lines, and none of the three binary directions is zero-colored. Each nonbinary Frobenius orbit has size a nontrivial divisor of m, hence has at least ℓ positions; one of size ℓ exists by using a nonbinary slope of degree ℓ. Thus n_0≥ℓ. Give one such orbit color zero. Give the other orbits the three nonzero colors so each color receives an odd number of orbits, which is possible: all orbit sizes are odd, the number of nonbinary directions q−2 is even, and there are at least four free orbits since (2^m−2)/m≥6. Including the pinned binary direction of each nonzero color now gives an even count for each of those colors, as required for degree at most q−1.

Use R(x,y)=(Tr(x),Tr(y)), which fixes B because m is odd and commutes with Frobenius. Its rank-one directions are exactly the three binary directions, and their pins are in the respective image lines. Every nonbinary rank-two line attains its bound for every radial label. This yields equality. In particular over F_32 there are 284 matches and 740 edits, 240 more edits than unrestricted pointwise repair. This compares finite labeled maps, not the degree of an arbitrary equivariant repair or an integral lift.
