# Two mixed-precision marks: a one-copy frontier with no rounding

This specializes the [mixed-precision subgroup polygon](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e580879d0b7e2aaaa0d194bc4d874689fdef365/notes/ulam-mixed-precision-common-prefix-subgroup-polygon.md). Let G be any finite abelian p-group and X uniform on a supplied affine G-fiber. For two marks f_1,f_2 with nonnegative weights w_1≥w_2, put H_i=im f_i^* inside the Pontryagin dual of G. All lengths below are log_p orders. Write a=length(H_1∩H_2), b=length H_1, c=length(H_1+H_2).

The exact frontier at every integer p-symbol budget t is obtained by a single flag of subgroup reads. It has slopes w_1+w_2 for the first a symbols, w_1 for the next b−a, w_2 for the next c−b, and zero thereafter. No replica splitting or assumption that the two marked groups are direct summands is necessary.

**Converse.** For a dual read subgroup D, put x=length(D∩H_1), y=length(D∩H_2), z=length(D∩H_1∩H_2). Modularity gives x+y−z≤length D=t. Also x≤min(t,b), z≤min(t,a) and y≤length H_2. The weighted overlap is bounded by
```
w_1 x+w_2 y ≤ w_2 t +(w_1−w_2) min(t,b)+w_2 min(t,a).
```
Together with the full mark value cap this is the stated piecewise-linear frontier. The general entropy converse in the cited polygon note then bounds arbitrary randomized/nonlinear reports too, as the same concave frontier bounds every subgroup point.

**Attainment.** Refine the chain 0⊂H_1∩H_2⊂H_1⊂H_1+H_2 into subgroup increments of index p, ignoring repeated equalities. Inside the common space each step gains both marks. Within H_1 it gains only the first. Above H_1 it gains one symbol in H_2 at each step, because R=H_1+(R∩H_2) for every H_1≤R≤H_1+H_2. The corresponding quotient reports on G are nested, with one independent uniform p-symbol at each increment. The argument works even when extracting that symbol requires a higher p-adic digit rather than a linear read on G/pG.

In a supplied divided-seam fiber, this prices any two marked homomorphic observations. The shared block is exactly the intersection of their pullback read groups, not a shared residue alphabet or a claim about changes to source witnesses. It generalizes the two-precision example x=pz in the cited note, not the arbitrary many-mark polygon.
