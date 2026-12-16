# Project 04: sharp whole-line erasure budgets in hyperelliptic products

**Proved in the geometric section-space model.** Let X be a product of r≥1 hyperelliptic curves of genera ≥2 over a characteristic-zero field k, with odd-degree equations y_i²=f_i(x_i). Give the bank e≥0 whole-line erasures. A line is a one-dimensional choice in H⁰(X,dK_X), for a specified positive integer label d. Let d₀=3 if some factor has genus two, and 2 otherwise. The following are exact for a bank of labeled slots when one can read ratios of products in a sufficiently high common degree.

| Target after any e erasures | Necessary and sufficient slots |
|---|---|
| Algebraic generation | at least r+1+e slots |
| Full field generation | at least r+2+e slots, including at least e+1 slots of degree ≥d₀ |

Generic lines in those very slots suffice. In fact all survivors can be compared in the **single degree L=lcm(all slot degrees)**: line i supplies the pure product s_i^(L/d_i). Comparing these powers alone is enough; it is not necessary to recover erased lines, to find a surviving degree-one padding section, or to assume that individual power maps are injective. The result does not claim sharpness of the output degree L, a bound for arithmetic heights, or an absolute shtuka.

With at most c slots per degree, the sharp *maximum input slot degree* is ceil((r+1+e)/c) for algebraic generation and
```
max( ceil((r+2+e)/c), d₀−1+ceil((e+1)/c) )
```
for full generation. This is distinct from the output degree of the equal-weight comparisons. For instance five factors, two slots per degree and one erasure give maximum input degree 4 for both; using two slots in each of degrees 1–4 gives output degree 12 by this construction.

## Necessity

With N surviving lines, differences of exponent vectors of equal-weight products lie in an integer lattice of rank at most N−1. This also applies to ratios of linear combinations of products: divide by one reference product before taking linear combinations. Thus there are at most N−1 field generators. Algebraicity requires N−1≥r. When N−1=r, generation of the whole field would imply rationality; a product of these curves has a nonzero regular top form and is not rational. If e erased slots can remove all degrees ≥d₀, then a hyperelliptic sign survives every equal-weight comparison, by the low-degree description in the [no-erasure line budget](https://github.com/eliottcassidy2000/abstract-structures/blob/1cc504cdc26323358a32a76f565500abdb211695/abstract-concepts/project04-hyperelliptic-products-sharp-line-layer-budgets.md). This is a separate obstruction to field recovery.

## Why mixed degrees are safe even after taking powers

Work first over an algebraic closure, on a common dense affine open of X where a product differential s trivializes the canonical bundle and the map to the x-coordinate base has finite fibers. In each degree d, the coefficient space in the frame s^d contains 1 and every x_i. In every degree d≥d₀ it also contains each y_i: the sole infinity pole of y_i has order 2g_i+1, and the differential has a zero of order 2g_i−2. These functions distinguish all distinct points on the open. Treat all coefficient choices f_i as independent parameters in their respective coefficient spaces. Restrict to points where their evaluations are nonzero; this is dense for a generic bank.

For one fixed surviving set of size N, compare powers f_i^{L/d_i} projectively. Two points u,v with identical projective vectors have a common proportionality scalar. Taking an L-th root, their equalities can be written as
```
f_i(v) = ζ_i λ^{d_i} f_i(u),   ζ_i^{L/d_i}=1.
```
Here λ varies in the multiplicative group, with only finitely many choices of the tuple ζ. This includes every possible root-of-unity ambiguity introduced by the powers.

If the base coordinates differ, in each slot the two evaluations are independent linear forms, because their restrictions to 1 and some x_i already distinguish the two points. Each displayed equation cuts one dimension in its own slot. The incidence of collisions with different base coordinates therefore has dimension at most dim(parameter space)+2r+1−N, so its generic fiber in parameter space has dimension at most 2r+1−N. If base coordinates coincide, the locus of pairs has dimension at most r because the cover of the base is finite. These two bounds yield generic finite-to-one readout for N≥r+1: positive-dimensional generic fibers would have pair locus of dimension strictly greater than r.

For full generation, N≥r+2 makes different-base collisions lower-dimensional than X. For distinct points over the same base, a degree ≥d₀ gives at least one slot with independent evaluations. If every slot has independent evaluations, the bound is now r+1−N<r. Otherwise, in a slot with proportional evaluations the equation on nonzero evaluations forces λ to finitely many possibilities for that pair and ζ, independently of the parameter section in that slot. The high slot then contributes an independent linear equation, giving generic dimension at most r−1. Thus the projective power map is generically one-to-one, and in characteristic zero it is birational onto its image. Its coordinate ratios generate the full function field. The argument is valid over k: the desired separability and generic geometric degree are unchanged by base extension, and a nonempty open of the affine space of choices has a k-point over an infinite field. Intersect these open conditions over the finitely many erasure patterns to use one bank.

This extends the [equal-degree product comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5a69b08ae50a64495a0a34185a2f514c3e20457/sources/project04-product-bank-equal-degree-cycle-ratios.md) in a different direction from [erasing terms inside one character numerator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbab9a3ae85a3dc07163bc783351af3855d5796d/sources/project04-erasure-resistant-character-numerator.md). The erasure here removes entire one-dimensional slots before products are formed.

## Keeping both earliest input thresholds in one bank

Set A=r+1+e and D_alg=ceil(A/c). Let h=c·max(0,D_alg−d₀+1) be the high-slot capacity by that early threshold. Requiring one bank to meet both sharp input thresholds gives a sharp total bank size
```
max(A+1, A+e+1−h).
```
Indeed at least A early lines must exist, and at most h of them can be high, while at least e+1 high must be present by the full threshold. Conversely pack A lines early, preferring high slots, and then fill the high deficit by the full threshold; when the thresholds coincide, allocate the extra line within that threshold. If the high deficit is already zero and the thresholds differ, an additional slot exists by the full threshold. Genericity works for the early subbank and the final bank simultaneously. For a single genus-two factor with c=4 and e=2, four lines in degree 1 secure the earliest algebraic read and three more high lines are necessary for full generation; five lines suffice if the earliest algebraic read is not imposed.
