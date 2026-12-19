# Agreement of all brackets can still miss the simultaneous filtration

[Euler's two-bracket recovery at three inputs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0757b8bbea84568f66feca98a2852b3c031bf6b3/research/euler-sum-filtration-three-brackets-common-core.md) does not extend to four, even if one takes the intersection of *every* bracket. This is the converse test to the [five-different-vertices example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3e026798930d63c684e730d50502386f003129a/research/riemann-filtration-pentagon-five-distinct-ranks.md).

Take n distinct lines in a plane over a field with at least n lines, for example over Q. Every leaf flag has grades 0 and 1, with the line at 1. The simultaneous n-input convolution is the join of each intersection of chosen individual steps whose weights reach the threshold. Two distinct high lines have zero intersection. Thus, for n≥2, the flat output is the full plane through threshold 1 and zero above: the available single high lines span the plane.

In contrast, on a binary tree:
- An even subtree with m leaves gives the constant flag of weight m/2.
- An odd subtree with m leaves gives grades (m−1)/2 and (m+1)/2, carrying a named high line from one of its leaves.

This follows by induction. Merging with a constant shifts all weights. Merging two odd subtrees adds their low weights and reduces to two distinct high lines with normalized grades 0 and 1. At threshold 1 their sum spans the plane, whereas at 2 their intersection is zero. The high lines are distinct because the child leaf sets are disjoint. These three cases prove the claim for every binary tree.

In particular, at n=4 all five brackets are the **same marked constant flag**, at weight 2, while the flat read at threshold 2 is zero. Combining every bracketing by intersection, and checking all five pentagon edges for agreement, still recovers none of the true flat distinction. For every even n, the equal brackets disagree with the flat filtration by full rank at every threshold in (1,n/2]. Their first moments differ by n−2. This finite example uses no closure correction and asserts no cross-prime conclusions.
