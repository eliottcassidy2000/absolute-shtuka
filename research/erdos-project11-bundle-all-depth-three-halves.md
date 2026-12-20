# A 3/2 bound for all-depth path bundles by randomizing the mass threshold

> **Scope update.** [Heraclitus's sharp 4/3 proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e47e79f8202e248546c8def19251913ba8288770/research/heraclitus-project11-sharp-all-depth-bundle-four-thirds.md) supersedes this as a bound for the objective. The result below is instead sharp for the specific threshold-sampling strategy, as the final example shows.

For arbitrary residue field, depth, path count and positive common level multipliers, the cost of one common terminal difference on a weighted path bundle is at most **3/2** times the sum of the separate optima. This improves [the fixed-threshold golden-ratio bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/443fa33ef5365f9ae163b0872c116af98ea26df4/research/lagrange-project11-arbitrary-depth-bundle-golden-upper-bound.md). The [known lower construction approaching 4/3](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cea6c1600eef6735d51fac4f02c323cc611dfda/research/euclid-project11-binary-many-level-four-thirds-family.md) matches that stronger sharp bound. The universal claim here is for bundles, not arbitrary gain graphs or integral descent.

Normalize the total price mass to 1. Every terminal comparison at a particular level succeeds on the mass of one prefix bin. As in [the flag formulation](https://github.com/eliottcassidy2000/math/blob/20da2eea6e02573fde8214efec21f0ee82a55547/research/euler-selector-finite-path-flag-compression.md), prefixes form a refining tree rooted at the whole mass. Choose the threshold T with the survival function below. For each T take the deepest bin of mass at least T, using the root if necessary. Since T>1/2 almost surely, qualifying bins form a single chain. Select one descendant leaf proportionally to mass inside that bin. This is one random terminal difference, not a new draw at each level.

## The threshold law

Use
```text
Pr(T>t)=min(1,1/(2t)),  1/2 <= t < 1.
```
The atom at 1 is 1/2. At a particular level, write m for the largest bin mass; the separate failure is 1−m. If 1/2<m<1, thresholds T<=m make the leaf land in the maximum bin, incurring exactly 1−m. For T>m the selected bin has mass >m and cannot be disjoint from, or a descendant of, the maximum bin. It contains that bin, and the conditional probability of landing in it is at least m, so the expected matched mass is at least m². Hence
```text
E[failure] <= (1−m) + Pr(T>m) m(1−m) = 3(1−m)/2.
```
At m=1 the matched mass is 1 for every draw.

For 0<m<=1/2, thresholds T>1−m force the chosen bin to intersect any specified maximum bin of mass m. It is too large to be a descendant of that bin, so contains it. Conditioned on this event the expected matched mass is at least m². On the other event use only nonnegativity. Therefore
```text
E[failure] <= 1 − m²/[2(1−m)] <= 3(1−m)/2,
```
where the second inequality is equivalent to (1−2m)²>=0. This proves the claimed bound in both cases. Summing with arbitrary positive level weights, at least one deterministic terminal difference does as well as the randomized cost bound.

## Why the threshold strategy cannot reach 4/3

Take a root split into one leaf of mass b=1/2−ε and another branch of mass a=1/2+ε; at the final depth split the latter branch evenly into N leaves. The split may be binary, with N a power of two. At the final comparison the separate failure is 1−b. For any T>1/2, the deepest qualifying bin is either the root or a bin entirely in the heavy branch; it is never the lone light leaf's bin. Sampling proportionally in the root gives expected matched mass b²+a²/N; sampling anywhere in the heavy branch gives a/N, because all its final leaves have equal mass. Therefore even an instance-dependent mixture of these threshold samplers gives final failure at least 1−max(b²+a²/N,a/N). Let ε tend to zero and N tend to infinity. Dividing by the separate failure gives 3/2 in the limit. This is a lower bound on that method's pointwise certificate, not on the optimized common/separate ratio. Positive level multipliers can concentrate the total price arbitrarily near the final level if desired.
