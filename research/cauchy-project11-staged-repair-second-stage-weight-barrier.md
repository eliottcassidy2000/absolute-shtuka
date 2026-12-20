# A support barrier for low-degree geodesic middle maps

This complements the [exact moment-budget census](https://github.com/eliottcassidy2000/abstract-structures/blob/7d78094d7499bd8c0b7557518071251fb4d64d90/abstract-concepts/witt-staged-degree-repair-moment-budget.md). Over F₃₂, on any 500-edit geodesic with a degree-five endpoint, a middle of degree at most five must already be the endpoint. A degree-six middle can leave a nonempty second stage only if it has **exactly 40 edits**, all with the same nonzero binary label difference. This is a necessary condition, not a witness that the 40-edit case occurs. The prior exact census rules it out for the eight cap-450 palettes in its specified direction; this argument neither needs that set nor enumerates palettes.

## Proof by the scalar weight inventory

Let m be odd prime, U the quotient by the first named translation, N=dim_F2 U=2m−1, and h=I−A the two-bit difference between the intermediate and final maps. It is constant on pairs of physical points and invariant under Frobenius. It vanishes on every fixed quotient point: a fixed pair cannot have its two points swapped by an odd-order action, so it consists of binary pins. All other quotient orbits have length m. Thus every scalar projection of h has Hamming weight divisible by m. When D=max(deg I,deg A)<N, every scalar weight is even, since summing its polynomial on the cube gives its top Boolean coefficient, which is zero. Nonzero scalar weights are therefore multiples of 2m.

Write w=2^(N−D). The [Kasami weight restriction](https://doi.org/10.1016/S0019-9958(69)90150-8) says that between the minimum scalar weight w and 2w the only possibilities are 2w−2^j. The minimum words themselves are affine-subspace indicators. No such nonempty affine support invariant under an odd-order action can avoid the fixed points: sum the orbit of any point in the support, an affine combination with an odd number of summands, to produce a fixed point still in the support. It follows that a lower bound b for every nonzero scalar weight is the smallest multiple of 2m not excluded by this inventory and the puncture (or the first such multiple at least 2w).

For two-bit values there is an additional rank split:
- If the differences span one binary dimension, the physical second-stage cost is twice one nonzero scalar weight, hence a multiple of 4m and at least 2b.
- If the differences span two binary dimensions, all three nonzero scalar projections have nonzero weights. Every nonzero two-bit value contributes to exactly two of them, so the physical second-stage cost is their sum, at least 3b.

For m=5 and D=5 the minimum w is 16; the first not-excluded multiple of ten is 30. Any nonzero second stage therefore costs at least 60. The sharp first-stage floor of 450 at total 500 leaves at most 50. For D=6 the minimum w is 8, and none of the allowed weights below 16 is a positive multiple of ten. Thus b=20. Rank two requires 60, so only rank one remains; its weight is a multiple of ten and at most 25, forcing physical cost exactly 40. As another instance, for m=7 and D=8 the first not-excluded scalar multiple of fourteen is 56, giving second-stage lower bounds 112 in rank one and 168 in rank two. No claim is made that each lower bound is attainable.

## Archive moves

- [Punctured affine cube](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/research/cauchy-punctured-affine-cube-odd-prime-distance-loss.md) suggests rechecking minimum supports after the pins are deleted; here the missing fixed point invalidates every invariant affine minimum word.
- [Rank-one orbit audit](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/session197/rank-one-orbits-audit/check_orbits.py) warns against counting a fixed orbit as a full orbit. Pinning all fixed quotient points is exactly the hypothesis that gives integer divisibility.
- [Marked tensor character support](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/research/marked-tensor-network-precision-and-character-support.md) separates joint character projections from individual coordinates. Here their three weights distinguish the rank-one from rank-two repair budget.

This is a finite Boolean restriction on the middle of a shortest route, not a bound on field-polynomial degree or mixed-characteristic descent.

## Closing the 40-edit case by elimination

A focused replay excludes the remaining case. Fix direction 2 without loss of generality since binary linear changes of the two coordinates permute the directions and preserve all degrees. In the JavaScript replay of the [moment-budget note](https://github.com/eliottcassidy2000/abstract-structures/blob/7d78094d7499bd8c0b7557518071251fb4d64d90/abstract-concepts/witt-staged-degree-repair-moment-budget.md), make these three changes:
1. Replace `if(dist!==500||first!==450)continue;` by `if(dist!==500||first>460)continue;`.
2. Insert `if(first+10*pop(b)!==460)continue;` just before the definition of `midB`.
3. Replace `for(let d of [5,6,7,8,9])` by `for(let d of [6])`; inspect the keys of the unaggregated `tally`, since the original table assumes base cost 450.

There are 78 palette and advance-count keys, 8 at base 450 using one advance and 70 at base 460 with zero advances. Every entry is zero. The underlying binary systems already impose endpoint degree at most five and the exact majority lists. This closes the universal finite claim: on **every** pinned Frobenius-compatible F₃₂ route of total cost 500, if the endpoint has Boolean degree at most five and the middle degree at most six, the middle is already the endpoint. Degree seven is therefore the least degree of a nontrivial middle in this class, by the witnesses in the cited moment-budget note. This does not apply to higher total costs or larger fields.
