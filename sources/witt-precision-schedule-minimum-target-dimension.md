# The output dimension of a Witt precision schedule counts downward turns

The [Smith obstruction-size theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bbd0a1e6500bbe09d7e22e036a70fb32a9cdd00/sources/witt-precision-schedule-minimum-smith-obstructions.md) counts the independent compatibility defects: one for each upward jump of the target precision schedule. There is a dual, distinct exact minimum for the **dimension of the evaluation target**.

Let t(k) be any eventually constant nonnegative integer extra-depth schedule with t(k+1)≥t(k)−1, set t(0)=0, and write L for the eventual constant. Define
```
B={ k≥1 : t(k)>0, t(k−1)≤t(k), t(k+1)=t(k)−1 }.
```
These are the first downward steps after a flat or rising step (count a run of consecutive descents only once). The exact minimum target rank is
```
|B| + 1_(L>0).
```
It can be achieved **simultaneously** with the minimum number of nonunit domain Smith obstructions. Thus upward jumps count compatibility directions, downward turns count named output coordinates, and a positive permanent tail costs one genuinely free output direction.

## Lower bound: a turn forces a quotient exponent

Diagonalize the true evaluation image I=E(ker D) inside the target over Z_(p). Coordinate j has quotient exponent u_j, allowing u_j=∞ for a free coordinate. In a nonzero compatibility Smith direction of valuation a, a component of read valuation v in this target coordinate has order exponent max(0,min(k,u_j)−v) modulo I+p^kT. The [finite-depth precision rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b08c2db0e650d9b1d3834244a406d4fbf74e960a/sources/riemann-witt-targeted-smith-precision-for-evaluation.md) therefore takes the maximum over active components of a+min(k,u_j)−v−k, and zero.

At k in B choose a component attaining the positive height t(k). If u_j<k, that component was already active at k−1 and contributed t(k)+1, contrary to t(k−1)≤t(k). If u_j>k, it would still contribute t(k) at k+1. Hence u_j=k. Distinct turns require distinct coordinates; if L>0 at least one coordinate must be free. When L=0 and there are no turns, t is identically zero and a rank-zero target is allowed.

## Construction with both minima

Partition the schedule into nonincreasing blocks, beginning a new block at each upward jump. If a block starts at k_0 and height h_0, assign just one compatibility obstruction with a=k_0+h_0−1, as in the obstruction-size theorem. Within a block, select its initial positive plateau (even if length one), and every later positive plateau of length at least two. Single-height steps in a continuous descent will be supplied by a preceding component, so do not select them separately.

For a selected plateau of height h that ends at e, let u be the index of the first downward step **at or after e** (so t(u+1)=t(u)−1), or infinity if there is none. If finite, u∈B: either the plateau is followed immediately by the drop, or the intervening steps from its end to u were nondecreasing. If u is infinite then L≥h>0. Use that shared target coordinate u, with read valuation v=a−h on this block's obstruction.

For a plateau starting at l, monotonicity of k+t(k) ensures l>v, so the read is active throughout. It also has v≥k_0−1 and is inactive before its block. Where active before the plateau it does not exceed the earlier block heights. It remains flat at h until u, during an interval with no intervening drop after the plateau. Then it decreases by one per step, which cannot overshoot any later legal t. If the plateau is followed by a descending run, u=e, so the component supplies that entire run exactly until the next plateau or upward jump. This covers every positive position. Within one nonincreasing block, distinct selected plateaus have a fall in between, so they use distinct u; across blocks the same output coordinate can be reused.

For an explicit chart take one Smith column of D for each upward jump, with valuation a above. In the output coordinate for each finite u, add one genuine kernel vector evaluating to p^u times that axis. Put the prescribed p^v coefficients in the false directions sharing that coordinate. For free u=∞ add no kernel image. This realizes the formula with precisely the asserted dimensions. It also admits the [faithful square-zero module implementation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bbd0a1e6500bbe09d7e22e036a70fb32a9cdd00/sources/witt-precision-schedule-minimum-smith-obstructions.md): use one obstructed square-zero summand per upward jump and, per finite output exponent, one ordinary summand whose named vector is added to all the specified obstructed components.

For instance 0,5,5,4,4,3,2,2,1,0,… has one upward jump but three distinct downward turns, so one compatibility obstruction and three output coordinates are simultaneously necessary and sufficient. A hump that declines by one all the way to zero has just one of each. The [exact tensor filtration law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a8729be9358fffe157e4c226e28cf936aed231a/sources/witt-targeted-tensor-precision-exact-filtration-law.md) concerns only the eventual extra depth; it cannot see these transient dimensions. The [local normalized depth interpolation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9c0e27a3a61a4e5c495f93cf85f12e82a14f076/sources/witt-normalized-depth-tower-analytic-gap-parameter.md) chooses a single marked scalar instead. Neither supplies source-wide Frobenius transport.
