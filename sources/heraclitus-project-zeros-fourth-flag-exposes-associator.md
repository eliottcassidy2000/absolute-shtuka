# Project Zeros: one further flag exposes the rank-hidden associator

[The three-flag associator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7533f81301a7aa60cc46d5f56a6efe449182c9bf/sources/heraclitus-project-zeros-exact-three-subspace-associator.md) changes the actual middle subspace while leaving every step rank and moment unchanged. Those identical scalar laws are **not substitutable inside another convolution**. Appending a rank-q one-jump probe exposes a sharp rank defect of min(q,δ,N−q) in an N-dimensional ambient space, where δ is the original associator defect.

## Pinned definitions and scope

The original [M99878, w823686 and w773403](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M99878.lean#L34-L47) defines the binary convolution on lattice steps and also says its scalar law is the pushforward of the *canonical joint law* by addition, not the product of its two scalar laws. The joint survival rule is [M81603, w076839](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M81603.lean#L21-L23), which uses the meet of the actual named steps. [M77897, w523642](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M77897.lean#L28-L47) conditions associativity on distributivity. The unchanged parallel main is [fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6); the declarations above are from the original archive, not new Lean verification.

## The fourth input moves rank in opposite directions at adjacent cuts

Let the three-input outputs have steps S,A,T and S,C,T at levels 1,2,3, respectively, in common N-space E. Here T⊂A∩C, A+C⊂S, and dim A=dim C, with δ=dim A−dim(A∩C). Append a fourth flag F_X that has step X at level 1, ambient E at level 0 and zero thereafter. For integer jumps w823686 reduces to the finite sums of meets of named subspaces. The new steps for the first output are:
```
level 1: S + X
level 2: A + (S ∩ X)
level 3: T + (A ∩ X)
level 4: T ∩ X
```
The other output replaces A with C. Put Δ=dim(A∩X)−dim(C∩X). Rank changes first minus second are (0,−Δ,+Δ,0), by dimension of a sum and T⊂A∩C. In the scalar law the mass changes at weights 1,2,3 are (+Δ,−2Δ,+Δ). Thus the first moment agrees (as guaranteed by [M65838, w115079](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L106-L108)), but the unnormalized second moments differ by 2Δ. The Wasserstein-1 distance of the two *scalar laws* is 2|Δ|, since each of the two adjacent unit intervals has cumulative gap |Δ|. This is not a claim about optimality of the original canonical coupling.

## Sharp budget, including a literal fourth copy

If dim X=q, then |Δ|≤q and |Δ|≤N−q (each codimension of intersection in A or C is at most N−q). Also |Δ|≤δ by quotienting both intersections by A∩C∩X. These bounds are attained simultaneously. Split
```
E = (A∩C) ⊕ A' ⊕ C' ⊕ R
```
and pair bases of the two δ-dimensional private spaces A',C'. With a=min(q,δ,N−q), put one A' vector from each of the first a pairs in X, using none of their C' mates. Fill the remaining q−a slots from the rest. In a remaining paired plane, choose dimension zero, the diagonal line, or the full plane: each choice contributes equally to the two intersections. In the common and exterior summands every subset of a basis also contributes equally. Such choices realize all dimensions from 0 to N−2a, so the fill exists and Δ=a.

In Q² take the three lines U=<e₁>, V=<e₂>, W=<e₁+e₂>. The two associations putting U or W last have middle step U or W and the same scalar law. Append a literal copy of W as the probe. The four-input step ranks at 1,2,3,4 become (2,2,0,0) and (2,1,1,0); the scalar weights become (2,2) and (1,3), respectively. Both have total weight 4, but second moments 8 and 10. This identifies a minimal rank-one observer for a hidden associator, not four pair laws that fail to glue and not an absolute-shtuka construction.
