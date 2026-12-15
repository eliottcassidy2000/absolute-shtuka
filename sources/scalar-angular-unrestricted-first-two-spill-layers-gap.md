# The first two spill layers cannot in general attain their minima together

Take the balanced rank-two terminal transpose chart y=Nw at any ambient depth b≥3. Prescribe a degree-j binary form f on depth one, fix all other leading digits to zero, and allow **every reciprocal input layer**. Put c=p−j and ρ=ρ(f), the minimum number of elementary weighted powers for f. If ρ<p+1−j, the combined actual support s₂+s₃, modulo p^b, satisfies
```
s₂+s₃ ≥ 2cρ + min(c, j, (j−1)ρ).
```
For p=5, j=2, f=XY this gives at least 14 rather than the separate minima 6+6. At ambient depth three the bound is attained by the exact (8,6) lift. At depth four this gives an unrestricted joint bound of 20–22 across the three spill layers; it does not settle whether 20 is attainable.

Use the [terminal block formula](https://github.com/eliottcassidy2000/math/blob/05e412fa50a468d5e0dcb4448d440eb28f943ffe/research/ramanujan_angular_transpose_terminal_mixed_layer_digit.md): block (d,e) is p^(t−1) times the depth-t angular convolution, t=d+e−b, pulled back on output and pushed forward on input. Write F_t for that convolution and use coherent projective representatives. An active reciprocal mark has nonzero descended mass from w_b modulo p.

## Small third-layer support forces a divisibility condition

The [individual-layer proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c9818bde29ef11e9e601f96d346e19dfe90fa4b7/sources/scalar-angular-prescribed-first-digit-each-layer-spill.md) gives s₂,s₃≥cρ: each active parent has a child polynomial of degree j with nonzero leading coefficient, and every lower input contributes a constant on that child block. Assume s₃<cρ+min(c,j); otherwise the desired bound follows already.

There are at least ρ active level-one roots and every such root has an active level-two descendant. Each active level-two mark charges c distinct marks on layer three. Since s₃<c(ρ+1), there are exactly ρ active level-two marks, one apiece under exactly ρ roots.

On every third-layer sibling block, the contribution of lower inputs is constant. If it is nonzero mod p², the entire p-child block is nonzero because the top term is a multiple of p². That costs at least cρ+j if the block is active, or cρ+p otherwise. Thus *all* of y₃ is divisible by p². In particular
```
F₁(w_(b−2)) + p F₂(w_(b−1)) = 0 mod p²
```
on the depth-two quotient, with each input first pushed down to the displayed depth. The first summand is already divisible by p (also from the zero leading digit at layer three). After dividing by p, the first summand depends only on the output root. Vary the child of each output root: the second summand is a degree-at-most-j polynomial in the child label, and it is forced to be constant. Since j<p and j>0, its leading coefficient vanishes. Hence **all** root totals of w_(b−1) are divisible by p.

## Back-propagate to layer two

Divide y₂ by p and reduce modulo p. Its term from w_(b−1) is now a degree-j projective word L, pulled back to all children of each root: apply F₁ to those divisible root totals after division by p. The top input term, in each of the ρ active root fibers, is a single translated power, because there is exactly one active child. It is zero in all other root fibers.

If L=0 the normalized depth-two word has (p−1)ρ nonzero positions. If L≠0 it has at least p+1−j nonzero roots, so at least one is not among the active roots. That entire inactive fiber contributes p marks. Each active fiber still contributes at least c, since adding a constant cannot erase the leading coefficient of its translated power. Thus in the small-s₃ case the excess at layer two is at least min((j−1)ρ,p). Combine with the complementary large-s₃ case for the proof.

The sharp witness at p=5, j=2, b=3 is the [mod-125 replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c9818bde29ef11e9e601f96d346e19dfe90fa4b7/sources/scalar-angular-prescribed-first-digit-each-layer-spill.md#example-and-replay), whose profile including depth one is (4,8,6). Thus the lower bound does not follow from top-input restriction, and the upper bound needs no lower input. Compare [the all-weight exact top-only result](https://github.com/eliottcassidy2000/math/blob/bfc394b0908f6a07d8f43db9954cb4ad997df29f/research/ramanujan_angular_terminal_top_only_joint_spill_optimum.md). These are scalar lattice statements, not a projective Lean lift.
