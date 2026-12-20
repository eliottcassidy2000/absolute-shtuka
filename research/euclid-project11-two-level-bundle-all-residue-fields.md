# Sharp two-level premium over every residue field

The [binary two-level bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a1846b97f1e924139d9ee1665c7dcc12c744311/research/riemann-project11-sharp-binary-bundle-gap.md) is 8/7 for all weighted two-terminal path bundles. For any DVR with finite residue field of size Q, the corresponding sharp factor at depth two is
```
1 + (Q−1)/(3Q+1) = 4Q/(3Q+1).
```
Thus a three-way refinement reaches 6/5, while the factor approaches 4/3 with growing residue field. In particular the [theta ceiling 8/7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md) does not extend to all path bundles even at two levels.

By the [cheapest-edge reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f582d67f7704b6eabfa48ebf9cfd1f6be751b71/research/euclid-project11-theta-minimal-mixed-depth-obstruction.md), keep one mass per path total in O/π², grouping equal totals. Write W for the total mass. Let A be the largest parent mass at level 1 and X the largest leaf mass at level 2. If a mass-X leaf lies under any mass-A parent, both optima glue with zero excess. Otherwise take its parent of mass B<A. Then W≥A+B, X≤B, and some leaf of the mass-A parent has mass at least A/Q.

The separate cost S=2W−A−X therefore satisfies S≥A+B. The common excess E is at most min(X−A/Q, A−B): compare a heaviest leaf of the mass-A parent with the chosen mass-X leaf. It follows, for t=B/A, that
```
E/S ≤ min(t−1/Q, 1−t)/(1+t).
```
On the first branch the ratio increases with t, and on the second it decreases. They meet at t=(1+1/Q)/2, giving (Q−1)/(3Q+1).

Equality uses Q+1 paths: split mass 2Q equally as Q leaves of weight 2 under one parent and put mass Q+1 on one leaf under a distinct parent. The separate cost is 3Q+1 and the common cost is 4Q. Replacing weights by that many unit-price paths preserves the optimum, and subdividing every path to any common length L≥2 gives a simple graph of girth 2L. A difference between path totals in distinct parent bins is a unit, so the same duplicate-coordinate saturated-selector realization applies.

This is a sharp theorem at depth two on two-terminal path bundles. It does not claim the same factor at arbitrary depth on arbitrary graphs, or integral descent for Project 11.
