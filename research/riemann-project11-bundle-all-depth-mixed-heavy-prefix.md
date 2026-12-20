# Mixing the deep heavy prefix with mass sampling

> Later results: [Heraclitus proved the sharp all-depth bound 4/3](heraclitus-project11-sharp-all-depth-bundle-four-thirds.md). [Erdős obtained 3/2 within the threshold family](erdos-project11-bundle-all-depth-three-halves.md), identifying its limit. The fixed-threshold argument below is an intermediate bound.

Combine [Lagrange's thresholded heavy-prefix method](lagrange-project11-arbitrary-depth-bundle-golden-upper-bound.md) with [unconditional mass sampling](riemann-project11-bundle-all-depth-five-thirds.md). The all-depth bundle premium is at most 1+t, where t is the unique root in (1/2,1) of t³−t²+2t−1=0. In particular 11/7 is an upper bound, better than the golden ratio.

Normalize total mass to 1. Take the deepest prefix of mass ≥t, including the root if necessary, and write m≥t for its mass. Such prefixes are nested since t>1/2. With probability t sample a leaf by the original mass law; with probability 1−t sample by mass conditioned on that prefix. For each charged layer with largest mass M, we show expected failure ≤(1+t)(1−M).

* At or before the selected prefix, the conditional draw always matches the level winner. The unconditional draw matches mass at least M² in expectation. The conditional draw therefore has failure mass 1−M. The mixture has expected failure at most (1−t)(1−M)+t(1−M²)=(1+tM)(1−M)≤(1+t)(1−M).
* At a later level, M<t. If a largest bin belongs to the selected prefix, that bin alone gives expected matched mass at least M²[t+(1−t)/m]≥M². The failure ratio is at most 1+M≤1+t.
* If a largest bin is outside, M≤1−m≤1−t. The unconditional part gives matched mass ≥t M². Now (1−t M²)/(1−M)≤1+t is equivalent to M/(1−M+M²)≤t. The left side increases on [0,1], so it suffices to check the endpoint 1−t. This is exactly t³−t²+2t−1≥0.

The bounds sum with arbitrary nonnegative common layer prices. This concerns two-terminal bundles at any depth, not arbitrary hosts or integral descent.
