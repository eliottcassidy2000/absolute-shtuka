# Adaptive Artin envelope: the first term that prices mandatory walls

[Finite-bin envelope](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md) · [Second-order result](https://github.com/eliottcassidy2000/math/blob/a524b07a6098df998c29d1e48fb4d1b4807c4ef3/research/hardy-artin-adaptive-bin-sharp-second-order-cost.md) · [Original assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean#L41-L106).

## Statement

Minimize the left-bin scalar sum C = sum (x_(i+1)-x_i)^2 f(x_i) on a fixed interval with R bins, with f positive, decreasing and C^3. Use y=integral_0^x sqrt(f), total length L, and write g(y)=sqrt(f(x(y))), b=−(log g)', c=7b²/12−b'/6, B=integral b. All subsequent integrals are in y. With μ=L/R and bbar=B/L, the sharp answer is

    C_min = L μ + B μ² + μ³ [ ∫c − ∫(b−bbar)² ] + O(μ⁴).

Exactly equal sqrt(f)-mass bins miss the third coefficient by ∫(b−bbar)². Equidistributing the corrected density 1+μ(b−bbar) in y attains all three terms.

If fixed internal cuts are mandatory, let L_j be the mass of segment j and bbar_j the average of b there. Add to the displayed minimum the quantity

    μ³ min_{integer r_j≥1, sum r_j=R}
        sum_j (r_j − L_j/μ − L_j(bbar_j−bbar))² / L_j + O(μ⁴).

In particular integer walls never affect the first two coefficients; the third can oscillate with R, even for one wall, and can vanish on some subsequences.

## Proof

Write d_i for a cell's mass and y_i for its left endpoint. Its cost is [∫_0^d g(y_i)/g(y_i+s) ds]². Taylor expansion gives d²+b(y_i)d³+(b'(y_i)/3+7b(y_i)²/12)d⁴+O(d⁵). Equivalently it is d²+d²∫cell b+d³∫cell c+O(d⁵); this explains the changed derivative coefficient.

A minimum exists on the closed partition simplex; any zero cell can be replaced by splitting a positive cell, strictly decreasing cost by monotonicity and strict positivity. Write e_i=d_i−μ, V=sum e_i². The equal-mass upper bound and the pointwise lower bound by d_i² first give V=O(μ²), hence max d_i=O(μ). Subtract the equal-mass cost, using |sum(d_i²−μ²)∫cell b| ≤ const μ² sqrt(RV) and sum d_i³∫cell c=O(μ³). It follows that V ≤ const(μ^(3/2) sqrt(V)+μ³), hence V=O(μ³) and sum |e_i|=O(μ). Expanding the cell formula now yields, uniformly in all such partitions,

    C = L μ+B μ²+μ³∫c + sum e_i² + 2μ² sum e_i b(y_i) + O(μ⁴).

For example the errors in the b term are O(μV+μ³ sum|e_i|). Since sum e_i=0, center the linear term at the unweighted sample average of b. For b and b², replacing μ sum by the integral has error O(μ): use ∑|e_i|=O(μ) and cell Lipschitz error O(∑d_i²). Completing the square therefore subtracts μ³∫(b−bbar)² and leaves a nonnegative square sum. Equidistribute the corrected density on [0,L]: its total is L and each mass obeys e_i=−μ²(b(y_i)−bbar)+O(μ³). This attains the lower bound through order three.

Apply the same formula on fixed segments with μ_j=L_j/r_j. Let δ_j=r_j−L_j/μ. A near-proportional rounding gives the leading and second orders, so at any optimum r_j/R tends to L_j/L by strict minimization of the leading term (the pointwise mass bound prevents r_j/R tending to 0). The excess first-order cost over proportional allocation is exactly μ²∑δ_j²/r_j, by expansion and ∑δ_j=0. The second-order change is O(μ³∑|δ_j|), while the third-order term stays O(μ³). Comparison with the rounded allocation shows δ_j=O(1) uniformly. Expanding at bounded δ gives the additional coefficient before completing the square:

    ∑ δ_j²/L_j − 2 ∑ δ_j bbar_j + ∑ L_j(bbar_j−bbar)².

The last summand is the part of the global variance lost when the segments are optimized independently. Since ∑δ_j=0 this is exactly the displayed weighted lattice distance. A closest lattice point always has bounded δ, as shown by the same rounded candidate. This proves both directions, including the order of the remainder.

## Concrete controls

* If f(x)=(a+x)^−2 with a>0, b=1. The exact cell cost is (exp(d)−1)². Jensen gives equal y-mass at every R, not only asymptotically. The third coefficient is 7L/12. With mandatory walls the shifted target inside the lattice distance has no b shift.
* For f(x)=1/(1+x) on [0,3], L=2 and b=1/(y+2); the free third coefficient is (log 2)²/2−1/16. Insert a cut at x=5/4 (y=1). The extra coefficient is twice the squared distance from log(3/2)−(log 2)/2 to integers if R is even, and to half-integers if R is odd. At R=800-scale the corrected-density constructions reproduce the respective coefficients (about 0.18466 or 0.56688, including the free term; convergence was checked numerically). The exact per-cell formula for replay is (d+d²/[2(y+2)])², so no quadrature is needed in this control.

## Transfer boundaries and archive scan

The source floor lemma uses uniform 1/m bins, and assembly also uses a single normalization B (a different symbol from the endpoint integral above). Compulsory integer walls are a scalar model of the first issue, not a repair of the second. No Lean theorem, prime bound, or absolute shtuka is claimed. A genuinely arithmetic continuation must rederive normalization and discretization together, rather than insert a scalar optimum by analogy.

Three prior mechanisms sharpen this distinction:
1. [Paired Pollock Hellinger transfer](https://github.com/eliottcassidy2000/math/commit/9390362450e0546bf087d284a94883c7bff6a161): a square-root read leaves an explicit full-length remainder beyond bulk residue components. Here the square-root coordinate likewise leaves a computable remainder, but not a probabilistic affinity.
2. [Hamilton bias via discrete Gaussian quadrature](https://github.com/eliottcassidy2000/math/commit/767413bd6c4e92084973f4bce4211d0d3920c4d4): real quadrature reaches a rank threshold only when its roots are on the allowed parity grid. Here the relaxed optimum and the admissible integer allocation also differ, but the penalty is an exact asymptotic distance rather than binary feasibility.
3. [Mixed-depth signed holonomy fork](https://github.com/eliottcassidy2000/math/commit/bbd0923f51b317bcdd91cb8c966c9882a1e0b6d6): local choices must satisfy a shared signed dyadic register. Here the shared register is sum r_j=R: independently rounding each real segment need not produce a feasible partition. The two obstruction groups are not identified.
