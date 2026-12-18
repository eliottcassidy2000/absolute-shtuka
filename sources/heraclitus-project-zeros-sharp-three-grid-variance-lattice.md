# Project Zeros: the sharp three-grid shared-origin loss

This extends [Littlewood's replica law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ae04095d9671a3af353856d062963d6b0a67c45/sources/littlewood-project-zeros-nested-rounding-replica-law.md) in a different direction: one independently marked unit atom at each width. Replicating gives an upper bound, but its unconstrained equality conditions need not respect the phase relations between grids. Here the constrained worst case is exact.

## Source edge

The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) records verification of the released statements. The alternate [reading edition at fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6) was rechecked; its head change is the Number-field abc guide, not an added Project Zeros transport rule. The original [Project Zeros M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L78) has the dependency chain w559687 (two monotone outputs) → w850398 (identity on one side) → w387374 (exact squared clipping loss). The separate w996392 → w743507 chain gives scalar Lipschitz functoriality. The [M12300 pooling declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L55-L72) check the actual mean and shift identities w931324 and w318305. The theorem below is an ordinary mathematical extension of the finite scalar model, not a formal theorem from those files. We allow independent marks at different widths, rather than requiring the same atoms in every grid.

## Variance converts origin choice to lattice distance

Let widths be 1/q_i, where q_i are positive integers with q_0=1. Let positive masses w_i sum to W. With marks x_i, choose t to minimize the sum of w_i times the squared distance from t to x_i+(1/q_i)Z. Minimizing over t and choices u_i in those cosets can be done in either order. For fixed u_i the best origin is Σ w_i u_i/W, with loss

    (1/W) Σ_(i<j) w_i w_j (u_i−u_j)^2.

Translate u_0 to 0: its integer register can be absorbed in every other grid since q_i is integral. The remaining marked difference vector is a point on the quotient by the rectangular lattice of coordinate widths, but its squared norm is this positive definite variance form. The worst over independent marks is the squared covering radius in that form. This is the same covering-radius operation as the [Project 13 planar argument](https://github.com/eliottcassidy2000/math/blob/ac6cc48afc0df4e2bebbe3bb059d5ebb5b9b2370/research/heraclitus_project13_dual_tail_planar_rounding_sharpening.md), on a different lattice. For two atoms with widths 1 and 1/k this directly gives exact worst loss w_0 w_1/(4Wk²).

## Three equal unit masses at widths 1, 1/k, 1/(rk)

Write x,y for the two lifted differences from u_0. The norm is

    (x²+y²+(x−y)²)/3 = x²/2 + (2/3)(y−x/2)².

Set H=1/(2k²), V=2/(3r²k²), h=√H and b=√V. In Euclidean coordinates (horizontal,vertical) = (√(2/3)(y−x/2),x/√2), one basis vector is (b,0), and the other is (−rb/2,h). Reducing the latter modulo the former leaves horizontal offset zero for even r and −b/2 for odd r. Thus the exact worst losses are

    even r: (H+V)/4 = 1/(8k²) + 1/(6r²k²),
    odd  r: (H+V/4)²/(4H) = 1/(8k²) + 1/(12r²k²) + 1/(72r⁴k²).

In the even case the farthest point is the rectangular cell center, and the original marks 0,1/(2k),0 give it modulo the lattices. In particular r=2 gives exactly 1/(6k²). In the odd case tile by congruent triangles of base b and altitude h with the opposite vertex above the midpoint. A circumcenter, measured from the left base endpoint, is (b/2,(H−V/4)/(2h)); its squared radius is the stated formula. Every point in a triangle is within that radius of some vertex: the barycentric weighted sum of the three squared distances equals the squared radius minus the square of the distance to the circumcenter. At the stated center the three nearest vertices are indeed the triangle vertices. In its first two rows these are horizontally nearest, and all other rows have vertical distance at least h, greater than the radius since H>=3V/4. Arbitrary independent marks attain the center by the inverse coordinate map. The phase parity changes the shape of the covering cell, not just the number of tie points. Raw total unit-mass error is reported; divide by three for per-atom mean.

As a numerical check, 21,600 pairs of marks across 54 grids agreed with direct replay of lifted integer representatives; the proof does not use the check. No joint cross-prime transport, geometric Frobenius, or reconstruction of the unpublished shtuka definition follows.
