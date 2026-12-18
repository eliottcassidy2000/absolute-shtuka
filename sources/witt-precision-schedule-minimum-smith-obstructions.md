# Minimum Smith obstructions for a full Witt precision schedule

The [whole-schedule theorem](https://github.com/eliottcassidy2000/math/blob/c8a9f58eb2f7a650da4c291a30d7d3bf67e54695/research/littlewood-witt-projected-pairing-sharp-lifting-depth.md#the-whole-precision-schedule-humps-and-an-exact-realization-criterion) allows any eventually constant sequence t(k) of nonnegative integer extra depths that falls by at most one per digit. Set t(0)=0. **The minimum number of positive-valuation compatibility Smith directions needed to realize the schedule is exactly the number of its strict rises.** This holds even in the faithful square-zero evaluation model.

## Lower bound

A nonzero compatibility Smith factor of valuation a has an evaluated quotient class of order p^b(k) at target precision k. The order exponent b(k) is nondecreasing and grows by at most one per digit, since the kernel of reduction from k+1 to k is killed by p. In the [exact precision formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b08c2db0e650d9b1d3834244a406d4fbf74e960a/sources/riemann-witt-targeted-smith-precision-for-evaluation.md) its contribution is inactive while b=0; once active, max(0,a+b(k)−k) is nonincreasing. A strict rise of the maximum therefore requires a new direction. Unit Smith factors contribute zero.

## Upper bound

Begin a block at each strict rise, at requested depth k_0 and height h_0. The block runs up to the next rise (excluding it), or forever. Give it one obstruction of valuation a=k_0+h_0−1. For each positive constant plateau of height h from l through u in that block, make a target coordinate whose read valuation on this direction is v=a−h, and whose true integral evaluation ideal is p^u R (zero if the plateau is infinite). The coordinate is invisible through depth v, contributes h up to u, and then falls by one per step.

Since the block is nonincreasing, v≥k_0−1, so it cannot come on before the block. Since k+t(k) is nondecreasing, l+h≥a+1, giving v<l. Thus it hits its plateau throughout; before it the value does not exceed the earlier heights in the block, and its later unit descent cannot overshoot any legal future schedule. Taking all blocks gives the exact envelope.

## Faithful realization with precisely one nonunit direction per jump

Use R=Z_p, A=R[x,y]/(x,y)^2. For each jump take A⊕Re with xe=p^a y, ye=0. An ambient map to A is determined on the regular piece by its value on 1 after eliminating unit equations. If c is its augmentation at 1 and d the augmentation at e, the remaining constraints at e become d x=p^a c y and d y=0. Eliminate d using a unit entry. The only nonunit Smith factor is p^a on c. 

For each finite plateau endpoint u, add an independent regular A summand and take the corresponding named vector to be p^v times the obstructed unit plus p^u times the new regular unit. The true image in that coordinate is independently p^u R because the obstructed augmentation vanishes integrally. At an infinite endpoint omit the added term, giving zero ideal there. Different plateau names within the block all read the same false Smith direction, with different scalings. The direct sum over jumps is faithful; an identically zero schedule may use one plain regular module.

For example the extra depths 0,5,5,4,4,3,2,2,1,0,0,... need exactly one obstruction direction, even though the plateaus require several named evaluations in this construction. This is a size theorem for finite comparison charts, not an extraction of the source's integral lattice.
