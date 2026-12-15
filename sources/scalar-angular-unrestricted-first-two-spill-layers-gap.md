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

## All-depth theorem: low-rank words remain no-gain

Write a=(p−1)ρ, q=(p−j)ρ, and δ=(j−1)ρ=a−q. Under the two conditions
```
ρ < p+1−j,     δ ≤ min(p−j,j),
```
the unrestricted joint cost of the **first D−1 spill layers**, for every 2≤D≤b, is exactly (D−2)a+q. In particular this holds for **every nonzero binary quadratic over every p≥5, at all depths**, since its quadratic rank ρ is at most two. The upper bound is the same single-path/terminal-interpolation construction, placing its split at depth D and pushing the chosen reciprocal weights up to any ambient depth b. Only layers up to D are charged.

Induct on D, with D=2 given by the single-layer theorem, and D=3 by the preceding two-layer inequality: min(p−j,j,δ)=δ. For D≥4 assume a total at most (D−2)a+q−1. The prefix bound implies s_D≤a−1=q+δ−1. Exactly the small-support argument on the output-D sibling blocks gives (i) exactly ρ active reciprocal depth-(D−1) parents, one per active root, and (ii) y_D divisible by p^(D−1). Indeed an extra active parent costs p−j, and a block with a lower-order constant costs at least j more than its assigned lower bound. Every preceding level also has one active parent per active root. The contribution from w_b alone has a single nonzero reciprocal child in each active block of every earlier layer, to first order.

Use (ii) and subtract the top contribution, which is already divisible by p^(D−1). In the lower chart, the coefficient at depth D−1 is p^(D−2)F_(D−1) applied to w_(b−1) descended to D−1. All other summands have output depth ≤D−2. Vary the last digit of the lower chart after division by p^(D−2), and the degree-j leading coefficient forces the reciprocal mass at depth D−2 to be divisible by p.

Now work backwards on d=D−1,…,3. Assume every layer already processed between d+1 and D−1 costs at least a. Subtract their costs and the terminal lower bound q from the supposed total, then subtract the induction bound (d−3)a+q on the prefix through d−1. This gives s_d≤q+2δ−1. The lower-input part at layer d has maximal-depth block p^(d−2)F_(d−1) from w_(b−1); its reciprocal masses at depth d−1 are divisible by p (by the previous step or projection). So it is divisible by p^(d−1). All lower input terms besides that block are constant on depth-(d−2) fibers of size p². A nonzero value of their sum below p^(d−1) would cost p² marks, impossible because q+2δ−1 < p²: here δ≤j and, if j>1, ρ≤2, whereas j=1 just has δ=0 and the conclusion already follows by summing single-layer bounds.

Divide the lower part of y_d by p^(d−1), then reduce mod p. In the depth-(d−1) directions under any depth-(d−2) parent it is a polynomial of degree at most j, constant along each output-d child block. It vanishes in every inactive block: a nonzero constant costs p marks beyond the independent q on the active blocks, but 2δ≤p by the hypothesis. There are at least p−1 inactive directions in each parent, because one active path per root leaves at most one active block in that parent. Since j≤p−2, that polynomial is identically zero. Therefore s_d≥a from the top term alone. At the first such step d=D−1, the vanishing leading coefficient also forces the depth-(D−3) masses of w_(b−1) to be divisible by p²: the leading coefficient used the depth-(D−2) child masses just proved divisible by p, divided by p. Those p²-divisibilities persist when summed to the root.

Finally, at d=2 the only lower input is F₁ applied to the root masses of w_(b−1), so its contribution is zero mod p². The top term therefore forces s₂≥a. This contradicts the proposed total and completes the induction. The argument is about the scalar normalized model; there is no assertion of a projective or cross-prime lift.
