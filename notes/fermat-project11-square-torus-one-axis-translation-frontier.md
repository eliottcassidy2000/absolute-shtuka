# Square-torus sharing with translation in only one axis

[Riemann's square-torus test](https://github.com/eliottcassidy2000/math/commit/79c15b7f0b8bc7b5940cac8ef0fbdc2b5de89ce8) asks for a partition of Z_n x Z_m with cap one in every translated 2x2 square. Unrestricted sharing and full translation symmetry have different optima. Here require invariance only under horizontal translation by one, allowing the translation to permute the classes. The two possible axes can have different prices.

Let p be the least prime divisor of n, and b the least divisor of n at least four, or infinity if there is none. For odd m let c_m be the least divisor d of n such that either d>=6 or d=5 and m>=5, or infinity. For n,m>=3 the exact class count is
```
m even:  min(2p, b).
m odd:   min(3p, p+b, c_m).
```

## Reduction to a cycle of color-group states

Let sigma be the permutation of the used classes induced by horizontal translation. Every used orbit length d divides n. On one row the class sequence is a powers-of-sigma orbit, so the absence of horizontal conflicts forces d>=2. Thus every used orbit costs at least p classes. Two adjacent rows in different color orbits never conflict. Two rows in the same color orbit of size d may have adjacent phases separated by any delta except 0,+1,−1 modulo d; these are precisely the vertical and two diagonal collision offsets.

For m even, two color orbits can alternate, using 2p labels. A single color orbit can alternate phases 0,2 iff d>=4; that gives b. More than two orbits cannot help.

For m odd, three size-p orbits suffice by coloring the row cycle with three colors. With two orbits, some adjacent rows must use the same orbit, which must therefore cost at least b; cost at least p+b is attained by one consecutive pair in that orbit with step two, alternating afterward. With one orbit the phase graph is the complement of the d-cycle on its distinct vertices. There are no admissible steps for d<=3, d=4 gives a matching, d=5 gives a 5-cycle, and d>=6 gives a triangle (phases 0,2,4). An odd closed walk of length m exists exactly in the c_m cases: use the odd cycle and add backtracks if needed. A vertically periodic row sequence does not need to induce a single vertical permutation of the classes.

For a 5x8 torus the unrestricted optimum is 5 and full symmetry costs 10. Horizontal order 5 still permits 5 classes, but preserving the other axis of order 8 requires 6. For 3x5, unrestricted sharing uses 8 classes, while preservation of order 3 needs 9 and preservation of order 5 needs 10: the five-phase cycle cannot close in three row steps, and p=b=5. Thus the two axial prices are 9 and 10, neither equal to the unrestricted 8.

This finite row-orbit classification concerns the tagged coefficient model, not a global Project 11 selector envelope or a plane-coloring claim.
