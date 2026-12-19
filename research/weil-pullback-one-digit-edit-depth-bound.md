# One coupling edit can move the pullback peak arbitrarily far

The [two-pullback correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/15fe7bd674491b6ee188ac073b78f76688532be7/research/weil-two-pullback-defect-saturation-and-extension-splitting.md) records interactions between F and the restriction H of G to its true kernel. A single coupling edit can shift the peak precision of the correction arbitrarily, even though F and H do not change. Yet its effect at each individual precision has an exact bound.

Write M=(F,G), M'=(F,G') and suppose their generic ranks are the same and G' agrees with G on ker F. Suppose the edit M'−M is divisible by π^d and has rank at most one. At depth h the difference between the two correction *lengths* is at most
```
max(0,h−d).
```
This also holds when the images or kernels before reduction are not full rank, under the stated equal-generic-rank condition.

Indeed the finite images of M and M' modulo π^h both lie in the sum of the other image and the image of the edit. A rank-one edit divisible by π^d has an image of length at most max(0,h−d), by Smith form. Thus the two finite image lengths differ by at most that amount. Clipped defect for a map of generic rank r is hr minus its finite image length. Subtracting the same F and H contributions proves the correction bound. For multiple independent edits, sum their finite-image length bounds; the number of edited digits alone does not capture the depths.

## Sharpness and moving peaks

The elementary square block with F(x,y)=π^a x and G(x,y)=u x+π^a y has fixed F and H. For u=0 its correction is zero. For u=π^d with 0≤d<a its two Smith exponents are d and 2a−d, so the correction is
```
2 min(h,a) − min(h,d) − min(h,2a−d).
```
At every h≤a this is exactly max(0,h−d), attaining the bound. The correction is maximal only at h=a and vanishes for h≥2a−d.

Now take a direct sum of two blocks. Fix the first block at a=1,u=1. In the second take a=N≥4 and start with u=0. The first board has peak at precision 1, height 1. Change just the second coupling entry to π². The second block has correction supported at depths strictly between 2 and 2N−2, with unique peak at N, height N−2. These supports are disjoint, so the new board's unique global peak moves from 1 to N. The separate Smith lists, generic joint rank, and total unclipped determinant defect are unchanged. One cannot simultaneously fix the *entire joint Smith list* and still move the correction, because the three lists together determine it.

This is the precision-sensitive counterpart to the [marked direction edit bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6b3d731f1d9c9734a63083889ba4f54155a7ff0/research/frobenius-horizon-edit-directions-sharp-lipschitz-bound.md). The [marked-data atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) and [observer-boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) motivate retaining the depth of a physical edit. The result is ordinary DVR algebra, not a statement about the abstract reduction functor or Frobenius descent.
