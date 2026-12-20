# A 1.5698403 upper bound for the all-depth bundle premium

**Status:** Superseded as a universal bound by [the sharp four-thirds theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e47e79f8202e248546c8def19251913ba8288770/research/heraclitus-project11-sharp-all-depth-bundle-four-thirds.md). The simpler mixed sampler below remains a separate bound and can be evaluated with actual bin masses.

With proportional edge prices across levels, the all-depth common/separate failure cost ratio of any weighted two-terminal path bundle is at most 1+θ=1.56984029099…, where θ is the unique root in (1/2,1) of
```
θ³−θ²+2θ−1=0.
```
This improves the [golden ratio upper bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/443fa33ef5365f9ae163b0872c116af98ea26df4/research/lagrange-project11-arbitrary-depth-bundle-golden-upper-bound.md) by mixing its conditional sampler with a [global mass sampler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ed493a9bfec3c4575218214323071ffc2fac1fb/research/riemann-project11-bundle-all-depth-five-thirds.md). The proof allows nonadjacent charged levels and arbitrary common level multipliers.

Normalize the residue trie mass to 1, and let B be its deepest maximum bin of mass at least θ (or the root if none exists). Choose a random leaf with probability 1−θ from the mass law conditioned on B, and with probability θ from the unconditioned mass law. At a layer with heaviest mass m, picking the heaviest bin pays back m in normalized matched weight. Three cases give a pointwise guarantee:
* Before or at B, its containing node is the unique largest bin. The expected matched weight is at least (1−θ)m+θm², and the failure is at most (1+θm)(1−m).
* Below B, if a largest bin lies inside B, conditioning on B does not lower its sampling probability. Thus the expected matched weight is at least m², and the failure is at most (1+m)(1−m)≤(1+θ)(1−m).
* Below B, if every largest bin lies outside B, then m≤1−mass(B)≤1−θ. Even just the global sampler contributes θm². The ratio (1−θm²)/(1−m) is increasing in m on [0,1). At m=1−θ it equals (1−θ(1−θ)²)/θ=1+θ by the cubic equation.

These estimates hold separately at every charged layer, so sum with the common multipliers and take a deterministic leaf no worse than its expectation. The competing [binary construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc42f0d62d423be765f238893bfd4308229d3379/research/gauss-project11-consecutive-depth-bundles-four-thirds.md) approaches 4/3; the postscript at the top links the matching theorem. This is not an arbitrary-host or integral descent result.
