# An integral overlap test for the absolute-shtuka reconstruction

**Result.** Matching the scalar realization at each p-power conductor on every pairwise intersection is not sufficient to lift even a *unit* in the integral cyclotomic model. The extra condition can be computed exactly at each new conductor. This is a falsification test for a proposed linear model, not a construction or obstruction theorem for Scholze's entire geometric category.

## The finite cyclotomic chart

Work over R=ℤ_p[q]. Set P_0=q−1 and P_i=Φ_(p^i)(q) for i≥1. Put F_n=∏_(i=0)^n P_i=q^(p^n)−1, C_n=R/(F_n), and O_i=R/(P_i). For i≥1 let π_i be q−1 in O_i, a uniformizer. Write O_0=ℤ_p. Evaluation gives an injection C_n→∏O_i; over ℚ_p it is an isomorphism, but integral rings remember their intersections.

For each step n≥1 there is an exact additive sequence
```
0 → C_n → C_(n−1) ⊕ O_n → O_n/(π_n^(p^(n−1))) → 0.
```
The last arrow subtracts the two restrictions. To prove it, the principal ideal intersection (F_(n−1))∩(P_n) is their product: the factors are coprime over ℚ_p and division by each monic polynomial remains integral. The two-ideal fiber-product identity then gives overlap R/(F_(n−1),P_n). Evaluating F_(n−1) at ζ_(p^n) gives ζ_p−1, of π_n-valuation p^(n−1). Thus, starting with the already-glued previous coordinates, matching this one accumulated overlap is both necessary and sufficient.

## What pairwise checks miss

At the last conductor n, the overlap with a single earlier m<n has length 1 for m=0, and length φ(p^m) for m≥1. This follows by evaluating Φ_(p^m)=(q^(p^m)−1)/(q^(p^(m−1))−1) at ζ_(p^n): the two valuations are p^m and p^(m−1). For n≥2 the strongest pairwise comparison therefore sees only π_n modulo π_n^φ(p^(n−1)), whereas the accumulated overlap sees π_n modulo π_n^p^(n−1).

Set every earlier value to 1 and the last value to **1+π_n^φ(p^(n−1))**. These are all units and pass every pairwise comparison. They cannot come from C_n: subtracting 1 would require the last difference to be divisible by π_n^p^(n−1). In this old-values-fixed fiber, the missing additive layer has exactly p^(n−2) residue digits, i.e. order p^(p^(n−2)); it is killed by p. For a concrete p=3 example, values 1 at 1 and ζ_3 and value 1+(ζ_9−1)² at ζ_9 agree pairwise; an integral interpolant would force a cubic in ζ_9−1.

The same counterexample also prevents interpolation by a Habiro scalar: at finite level n the usual Habiro inverse limit projects to C_n after base change to ℤ_p, because q^(p^n)−1 divides the finite product of 1−q^j as soon as j runs through p^n.

## Meaning for the proof and geometry audits

The [MIT checks](https://math.mit.edu/~drew/alpoge-anon-claude/) audit theorem proofs. The [Rio survey, §§9–10](https://www.math.uni-bonn.de/people/scholze/Rio.pdf#page=21) puts the diagonal, its infinitesimal thickenings and crystalline/étale comparisons in the proposed geometry. This calculation only tests the most elementary local scalar part of a cyclotomic ansatz. It says a candidate cannot use a list of pointwise Frobenius scalars with only pairwise intersection conditions as its *entire* integral descent datum. One needs the overlap with the already-glued union, or higher descent data encoding it. This is distinct from the fact that ordinary descent for an actual suitable cover uses cocycle conditions, and does not claim the closed cyclotomic components themselves form such a cover in the desired geometry.

Next compare the accumulation map with the q-Frobenius, which sends q→q^p and sends a p-power point down one conductor. Verify whether the proposed leg modification is integral **before and after** passing to the accumulated overlap; a matrix calculation on independent local fibers cannot see this defect. In parallel trace one source-level lemma actually shared by an abc proof and a zeros proof, or record which differently named mechanisms appear instead.
