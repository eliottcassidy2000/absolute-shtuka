# Exact high-rank tail for the next projective omission diagonal

Continue [the slack r+2 omission result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc5b8ff2cd11f5504e0a5559577535437c3aaadc/sources/project04-projective-near-ceiling-next-diagonal.md). For sign rank r, one unknown common scale, and required distance 2^(r−1)−(r+3), let M(r) be the maximum number of distinct unread labels. Then **for every r≥20** the exact answer is:
```
r       20  21  22  23  24  25  26  27 and higher
M(r)    26  28  28  29  29  32  32  r+5.
```

## Distance and the only possible check ranks

Put s=r+3. If the omitted set has n>s, it must affinely span: otherwise one hyperplane contains all n labels. As in the previous diagonal, its affine evaluation code has dimension r+1, contains the all-one word, has dual distance at least 3, and needs minimum distance at least d=n−s. Conversely any such binary code gives distinct labels by taking the all-one vector as its first generator row. The original sheet-distance condition is exactly that either side of each affine hyperplane contain at most s omitted labels.

By the Griesmer bound the candidate range is **d≤6**: at d=7, the first two floors are 3+1=4. At d=6 the check rank is 8, so simply rejecting rank 7 caps would not suffice. To handle d=6 in the high-rank tail, apply the binary Hamming sphere bound **to the primal omitted-label code**. Since its distance is at least 6, radius-two balls are disjoint. With check rank 8, this gives 1+n+binom(n,2)≤256, hence n≤22. Thus d=6 is impossible throughout r≥20 (n=r+9≥29).

At d=5 the check rank is 7; the same sphere bound gives 1+n+binom(n,2)≤128, hence n≤15. Thus d=5 is also impossible here. At d=4 the check rank is 6. Its columns form a sum-free set of distinct nonzero vectors in F₂⁶. The [Davydov–Tombak large-cap theorem](https://math.haifa.ac.il/seva/Papers/SFF5n.pdf#page=2) puts every such set of more than 20 columns in a nonzero hyperplane coset. Total XOR zero then forces even n. The rank-six check space has 32 columns available in that coset; the maximum is not enough by itself to rule out d=4 at even n≤32.

For the distance-four rail, n=r+7 is even at r=21,23,25, and n=28,30,32 respectively. The size 30 case would require omitting two distinct columns from a full affine coset, which breaks the total XOR condition. Accordingly r=23 falls back to 29. 

For n=28 remove any affine plane of four points from the full 32-column coset; for n=32 keep all. Both have total XOR zero. Every functional other than the defining one hits 16 points before removal, so at least 12 remain. Distinct nonzero columns and sum-freeness ensure primal distance at least four. Conversely, a full affine coset has zero XOR, so deleting two distinct points cannot retain it, excluding n=30.

## Distance-three fallback

For d=3, the check rank is 5 and the distinct nonzero columns lie in all 31 nonzero vectors. At n≥26 their total XOR can be zero precisely for n=26,27,28,31: take complements of zero-XOR sets of sizes 5,4,3,0. Sizes 1 and 2 are impossible. Examples for sizes 5,4,3 are {3,4,6,8,9}, {2,3,4,5}, {1,2,3}. The full bank has 16 hits under each nonzero functional; these deletions leave at least 11, so the dual-distance condition holds. For n=29 and n=30 this is exactly the one- and two-column XOR obstruction. For all remaining ranks take d=2 using repeated rank-four check columns: for even lengths use at least four copies of each unit column and pad with pairs of one; for odd lengths use the same bank plus the three-column circuit e₁,e₂,e₁+e₂ before adding the remaining pairs. This gives XOR zero and every nonzero linear functional sees at least four columns. The repetition does not repeat the omitted labels.

This is a local binary sign-reader model with the rational base already known.
