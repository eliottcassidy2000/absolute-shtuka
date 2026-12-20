# Sharp two-level premium on every graph and over every residue field

The [binary two-level bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a1846b97f1e924139d9ee1665c7dcc12c744311/research/riemann-project11-sharp-binary-bundle-gap.md) is 8/7 for all weighted two-terminal path bundles. For any DVR with finite residue field of size Q, the corresponding sharp factor at depth two, **even on arbitrary finite hosts**, is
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

## All finite hosts, including two nonadjacent levels

Extend [Neményi's two-parity repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e263102bb8369914921bd658ad4f36bc2f7fe18/research/nemenyi-project11-sharp-two-digit-gluing-premium.md) using random lifts. In fact fix any two levels i<j, price those two reads equally on each edge, and set K=Q^(j−i). Write A and B for the separate minimum failure weights modulo π^i and π^j. The common minimum C satisfies
```
C ≤ B + min(B, 2KA/(K+1)) ≤ [4K/(3K+1)] (A+B).
```

Choose a level-j optimum P and let U be its level-i failure weight. Take the vertex correction h=f_i−P mod π^i for a level-i optimum f_i. For each distinct value of h, independently choose one uniformly random lift to O/π^j, and correct each vertex by the lift indexed by its h-value. Every outcome is level-i optimal. On an edge with equal h-values the residual is unchanged, since the *same* lift is used. On an edge with different h-values whose old level-i error is corrected, the new residual is uniform on the kernel and so is zero with probability 1/K. On an edge with a different h-value at the endpoints whose new coarse residual is nonzero, the new fine residual is also nonzero.

Let y be the total weight of old coarse failures on equal-h edges, x the weight of old coarse failures now repaired, and z the weight of old coarse matches now failing. Persistent errors on unequal-h edges contribute neither to x nor to z. Then z≤A−y and, more directly, z≤A−(U−x). The corrected expected common cost is at most
```
B+U − (1+1/K)x + 2z
 ≤ B+2A−U/K.
```
For the inequality substitute z≤A−U+x, then use x≤U. The old fine optimum costs B+U. Taking the minimum and using U≤B gives the first bound; the lines intersect at U=2KA/(K+1). Maximizing the ratio over A/B∈[0,1] gives the second bound.

Sharpness at levels i<j uses K equal-price-2 paths occupying the K leaves of one coarse residue, plus one price-(K+1) path in a different coarse residue. This repeats the construction above and uses only the cardinality of the kernel, not an additive splitting. At adjacent levels K=Q. The upper bound does not require any special graph structure. This is still a theorem for two selected precision levels, not a bound for a sum over all levels or integral descent for Project 11.
