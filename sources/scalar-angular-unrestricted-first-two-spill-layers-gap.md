# The first two spill layers cannot in general attain their minima together

Take the balanced rank-two terminal transpose chart y=Nw at any ambient depth b≥3. Prescribe a degree-j binary form f on depth one, fix all other leading digits to zero, and allow **every reciprocal input layer**. Put c=p−j and ρ=ρ(f), the minimum number of elementary weighted powers for f. If ρ<p+1−j, the combined actual support s₂+s₃, modulo p^b, satisfies
```
s₂+s₃ ≥ 2cρ + min(c, j, (j−1)ρ).
```
For p=5, j=2, f=XY this gives at least 14 rather than the separate minima 6+6. At ambient depth three the bound is attained by the exact (8,6) lift. At ambient depth four the exact unrestricted total is **22**, as proved below.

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

## The unrestricted depth-four test: exactly 22

Set b=4, p=5, j=2 and f=XY (ρ=2). Suppose s₂+s₃+s₄≤21. The first two layers cost at least 14, so s₄≤7. The small-support argument applied to layer four gives exactly two active depth-three parents, one under each of two active roots; their depth-two ancestors are the only active depth-two parents. It also gives y₄ divisible by p³: if a child block has a constant term nonzero mod p³, its p occupied marks, in addition to the other occupied blocks, force at least eight marks. This yields
```
F₁(w₁)+p F₂(w₂)+p² F₃(w₃) = 0 mod p³
```
on depth-three marks, with all the indicated pushforwards. The first two terms are constant within each depth-three sibling block. Their sum is divisible by p² by this congruence. Divide by p² and vary the last digit. The degree-two leading coefficient of F₃(w₃) must vanish. Hence the depth-two totals of w₃ are multiples of p. Write those totals as p times a vector m.

Now s₃≤9 because s₂,s₄≥6. The depth-three read is a sum of its top term, p²F₃(w₄), and the lower term
```
F₁(w₂) + p² F₂(m).
```
The first summand is constant on an entire root fiber, of size 25. A nonzero value mod p² there would occupy 25 marks, which is impossible. Thus divide the lower term by p²; modulo p it is the sum of F₂(m) and a function constant at each root. In each depth-two child block of layer three on which w₄ has no active depth-three descendants, this normalized lower term must vanish: otherwise it costs five marks in addition to at least six from the two active blocks. In each root there are at least four such depth-two directions. The lower term is a degree-at-most-two polynomial in those five child directions, so it vanishes identically for every root. Its leading coefficient proves that the root totals of m are divisible by p, or that the root totals of w₃ are divisible by p².

The normalized depth-three output therefore has only the top term, modulo p after dividing by p². Exactly one participating reciprocal child lies in each of its two participating parent blocks. Two translated powers cost eight marks. At depth two the lower term F₁(w₃) is divisible by p², so dividing by p again shows just two translated powers, costing eight. Together with s₄≥6 this contradicts the total 21. The (8,8,6) top-only lift gives equality. The reasoning allows every reciprocal input and also bounds the same initial three spill layers in higher ambient depth, by shifting reciprocal indices; in higher ambient depth it does not price the later layers.

The numerical depth-three case was also independently obtained by [Ramanujan](https://github.com/eliottcassidy2000/math/blob/c95041bd3dbb09a81f5918cd21ae7a690aa6df12/research/ramanujan_angular_quadratic_joint_spill_depth_three_unrestricted.md).
