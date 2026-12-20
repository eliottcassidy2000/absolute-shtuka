# A 5/3 all-depth bound for path bundles

This improves the elementary factor 2 in [the refinement-flag note](euler-selector-finite-path-flag-compression.md). It covers any depth, residue-field size, positive path prices and nonnegative common layer prices. The lower constructions approaching 4/3 leave a gap.

Normalize total mass of the residue trie to 1. At each level let M be the largest node mass. All levels with M>1/2 have a unique winner and these winners are nested: disjoint nodes cannot both weigh more than half. Fix a leaf in the deepest such winner, or any leaf if there is none. With probability 1/3 choose this fixed leaf; with probability 2/3 sample a leaf by its mass. At each level the expected matched mass of the mass-sampled leaf is the sum of squared node masses, at least M².

If M>1/2, the expected matched mass of the mixture is at least (M+2M²)/3, which exceeds (5M−2)/3 by 2(1−M)²/3. If M≤1/2, it is at least 2M²/3, which exceeds (5M−2)/3 by (1−2M)(2−M)/3. Thus expected failure at each level is at most (5/3)(1−M). Sum with the given layer prices. Some single path realizes at most this expected loss, while the separate loss is exactly the weighted sum of 1−M.

The result is a trie bound for bundles, not arbitrary graph hosts or integral descent.
