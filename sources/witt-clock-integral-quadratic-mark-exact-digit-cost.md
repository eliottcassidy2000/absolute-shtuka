# An integral quadratic mark costs one digit parameter per free column

The [symplectic repair count and its residue Arf holdout](https://github.com/eliottcassidy2000/absolute-shtuka/blob/373fc705b8fd3eff1505c96d57d837034c45f485/sources/marked-symplectic-witt-clock-repair-exact-lift-count.md) keep an alternating form at all digits, and optionally a quadratic form at the first digit. Keeping a **specified integral quadratic polynomial** at every digit is a different repair space. In particular a split residue convention alone does not remove any of the subsequent symplectic parameters, whereas the integral quadratic constraint does.

Let R=W(F_(p^m)) and H be a subgroup of coefficient Frobenius with fixed ring S=W(F_(p^f)). On R^n, n=2g, fix a quadratic polynomial Q defined over S whose polar bilinear form has unit determinant. This includes the hyperbolic polynomial Q=Σ_i x_i y_i over a dyadic Witt ring. Fix r ordered, residue-independent, totally singular integral marks. An input semilinear H-action at precision k≥1 preserves Q modulo p^k and fixes the marked vectors there. To talk about a frame of the **same quadratic type** as Q, its descended residue form over S/p must have that type and the named singular marks must extend to a basis of that convention.

Subject to that residue condition, there are
```
p^((m−f) l binom(n−r,2))
```
distinct exact quadratic repairs visible at precision k+l, with the specified marks kept exactly. Without the residue condition there is no Q-frame of the selected convention, irrespective of higher-digit choices. We count clock actions, not frames. In the binary rank-four example W(F₄) over Z₂, the next-digit counts are **64, 8, 2** for zero, one, or two named singular columns, respectively; the symplectic counts were 1024, 64, 8. In particular the gap can persist even when the Arf test passes.

## Lift an actual polynomial, including square coefficients

Descend first at precision k by the finite unramified coefficient torsor. Given the matched residue type, choose a residue isometry keeping the ordered marks, and lift it to an isometry over the fixed ring modulo p^k by the following argument. Use it again to lift that frame to the full ring, keeping the actual integral marks. Equivalently, first put the desired marked columns in their chosen positions in the source and target; their quadratic restrictions agree *exactly* because both are totally singular.

Suppose C is an isometry modulo p^j. Consider the quadratic error E(x)=(Q_target(Cx)−Q_source(x))/p^j modulo p, using polynomial coefficients (not merely equality of functions on points). Its marked by marked coefficients vanish. If B is the polar form of Q_source, correcting by I+p^j X on the right adds B(x,Xx) to the error modulo the next digit. Put Y=B X in matrix notation. The first r columns of X vanish to keep the actual marks, so the same columns of Y vanish. To hit any remaining coefficient of E on x_a x_b with a≠b, use an entry in any available unmarked column for that pair. For x_a² with a unmarked, use Y_aa. This solves the correction at every prime, with no division by two.

For a homogeneous gauge (zero error) the equation xᵗYx=0 as a polynomial is precisely Y_aa=0 and Y_ab+Y_ba=0. Hence Y is alternating, both marked rows and columns vanish, and its space has dimension binom(n−r,2). Compare the symplectic linear equation at p=2, which allows the diagonal of Y: it has binom(n−r+1,2) parameters. The missing n−r parameters per digit are the named quadratic square coefficients. This explains why keeping only a quadratic residue convention cannot charge the same price.

## Quotient by the fixed-ring gauge

Fix one exact repaired marked frame. The congruence gauge preserving the integral quadratic polynomial and fixing the marks acts on the possible lifts over R; its stabilizer is the same marked gauge over S, since commuting with all named coefficient powers means entrywise descent. The preceding construction lifts every intervening gauge digit without moving the marks. The two per-digit counts are therefore p^(m binom(n−r,2)) and p^(f binom(n−r,2)); the ratio gives the claimed count. Matching the prescribed action modulo p^k means that preliminary invariant frames differ only by a fixed-ring isometry, which lifts by the same correction. Thus this orbit counts all compatible repairs, not just a selected subfamily.

For a direct dyadic linear check in rank four, let J exchange each of the two hyperbolic pairs. At any j≥1 the gauge digit is X=J^(-1)Y, where Y is alternating and has the designated rows and columns zero. Over F₄ there are 4^6, 4^3, 4^1 such matrices; over F₂ there are 2^6, 2^3, 2^1. Taking ratios gives 64, 8, 2. The argument counts polynomial isometries and does not rely on reducing the quadratic map to a Boolean sign type.

The [pinned Witt completion and its original caller](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) give no additional quadratic constraint; the count applies if such a form is separately specified, not as a claim about the released Lean data or global descent.
