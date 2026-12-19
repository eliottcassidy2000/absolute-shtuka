# Random residue-frame failure has a rectangular codimension

In the [random-frame layer model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cb67e7dcea6088d110fbd31c3feb31604352840/research/riemann-fixed-residue-frame-exact-gluing-probability.md), fix a target exponent t. Let L count the target rows strictly below t, r count rows at t, and let d_h and a_h count columns of block h strictly below t and at t. Put A=sum(a_h), D=sum(d_h), and let S be the joint rank projected to the r equal-level rows. Assume each frame has nonempty containment-compatible choices.

For 0≤u<min(A,r), the exact large-q law is

    Pr(S≤u) = 0                             if some d_h+a_h>L+u;
    Pr(S≤u) = q^[-(A-u)(r-u)](1+O(q^-1))  otherwise.

Dimensions are fixed as q grows. If u≥min(A,r), the event is certain. Thus when the first possible failing rank is u=L+r-D-1 in the nontrivial range, the random-frame failure exponent is the rectangle

    (A-L-r+D+1)(D-L+1).

This is the chance that **no lift works for the sampled frames**, not the failure rate of a random lift with prescribed frames. Taking products of the independent layer success probabilities gives the first failing layer law. If no layer fails certainly, the first failing layer conditioned on overall failure is asymptotically uniform among the layers tying for the smallest finite exponent.

## Proof

Adapt the [subspace containment formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6548849a6f0ac3cd408c9ba96ec79dcd42c9b3a/research/gauss-random-residue-frames-subspace-mobius-gluing.md) without needing full Möbius inversion. For a specified u-plane W in the r-space, requiring the projection of every equal-level column to land in W shrinks its allowed ambient space from dimension L+r to L+u. All lower columns of that block already lie there, so the exact likelihood is

    P_W = product_h product_{0≤j<a_h} (q^(L+u)-q^(d_h+j))/(q^(L+r)-q^(d_h+j)).

If d_h+a_h>L+u for some h no frame can satisfy this. Otherwise P_W=q^{-A(r-u)}(1+O(q^-1)). Conditional on this event the equal-level columns use exactly the same nested sampler with r replaced by u. For u>0 the probability that they fail to span W is at most the number of (u−1)-planes inside W times the maximum probability of being in a specified one. The number is O(q^{u−1}) and the probability is O(q^{-A}), or zero if the smaller space is incompatible. The loss is O(q^{-(A-u+1)}). For u=0 no such loss is possible.

The event of spanning exactly W is disjoint over u-planes, whose number is q^{u(r-u)}(1+O(q^-1)); it is a lower bound for Pr(S≤u). A union bound for just containing the joint span in some W gives the matching upper bound. This proves the exponent and leading coefficient with no cancellation argument. The finite formula plus disjointness also distinguishes impossible failures from rare failures.

## Example and distinctions

With two (0,2) inputs and target (0,0), L=0,r=2,D=0,A=2 and u=1, so compatible random frames fail with exponent 1. In fact the exact probability is 1/(q+1), from equality of two independent uniform projective lines. With target (0,1) every compatible frame admits a lift, but success of a random integral lift can still be 1−1/q. The [fixed-frame first-failure law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50d38f0435cb480a2549a50805093cf6aa75940f/research/weil-shared-source-fixed-frame-exact-lift-volume.md#where-a-random-lift-first-fails) measures that second experiment. The [shared-reservoir countercheck](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba34a33e82a26ed3db61e28f8ea7de0d4253b7e8/research/euler-shared-residue-reservoir-two-lift-failure.md) concerns genuinely dependent tests and cannot be folded into this product. No Frobenius or cross-prime gluing follows from either law.
