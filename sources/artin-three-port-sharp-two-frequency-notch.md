# Exact two-frequency cubic notch: sharp correlated duration

Take a spectrum consisting of two named frequencies separated by v>0. For a positive clock on X,Y≥0, X+Y≤N, the off-diagonal triples require the three marginals X,Y,Z=N−X−Y to have transform zero at v. These are all the tests: the nonzero frequency-difference pairs are ±(v,0), ±(0,v), ±(v,v). The least possible N is **2π/v**, including for correlated continuous clocks. In the extremal construction both ports and their sum live on the grid (π/v)Z.

## Lower bound up to a full turn

Write t=Nv and u,w,z for the three nonnegative phase allocations with sum t. For 0<t<π, a single port is confined to a strict semicircle and cannot vanish. For π≤t<2π let θ=arg(2+exp(it)), so θ≤0 and t/2−θ<π: indeed exp(it/2)(2+exp(−it)) has positive imaginary part sin(t/2), and t/2−θ lies in [π/2, 3π/2).

Merging two allocations a,b to a+b,0 decreases or preserves the sum of rotated imaginary projections, because the difference before minus after is

    2 sin((a+b)/2−θ) [cos((a−b)/2)−cos((a+b)/2)].

Both factors are nonnegative and the difference is strictly positive when a,b>0. Iterating the merge gives a vertex, whose imaginary projection is zero by definition of θ. Consequently every nonvertex has strictly positive projection. If all three marginals vanished, its expectation would be zero, forcing vertex support. On the vertices, the sum of the three unrotated expectations is the fixed nonzero number 2+exp(it), a contradiction.

This is the perpendicular projection to the one used in the [half-turn minimax result](https://github.com/eliottcassidy2000/abstract-structures/blob/e49d03be9bc663ebbde8108adf8ab2a4b3e8844a/abstract-concepts/artin-three-port-positive-clock-budget.md). The corner clock stops being minimax at a half-turn but no positive clock can create an exact notch before a full turn.

## Equality and the missing half-grid

At t=2π choose N/2 for each of two ports and zero for the other, selecting the zero port uniformly, with probability 3/4. With probability 1/4 choose a uniformly random vertex. Each marginal gets phase −1 with probability (3/4)(2/3)=1/2 and phase +1 otherwise. This annihilates all three rays simultaneously. Its cubic readout is exact on the two-frequency spectral polynomial, not just asymptotic. If physical inputs need to be late, translate X,Y by a common offset; this preserves the notch and adds the corresponding baseline duration.

One can also read the support obstruction directly at the optimum. At θ=0 and t=2π the sine merge is strict for two positive parts of total <2π. Thus any exact optimal law for three ports must be on the boundary; interior three-port allocations cannot occur. For a symmetric law on that boundary, the only additional condition is E cos A=−1/2, where A is the phase on one of the two occupied ports (choose either, since cos(2π−A)=cos A; vertices count as A=0). Equivalently its one remaining real statistic is fixed. This decomposes readout into a boundary support certificate and one scalar after symmetrizing.

This is a finite observation theorem conditional on divisor location, not a proof of Artin holomorphy.
