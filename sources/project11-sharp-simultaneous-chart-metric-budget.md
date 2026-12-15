# A sharp common prime-pool price for multiple metric charts

In the [pinned variable-precision source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4493744cd16e3d4197e83516cafa105aa9440aba/sources/heraclitus-project11-variable-precision-common-lift-pool-20261215.md), one admitted carrier and its chosen lifts give nonnegative errors e_i(p) with sum_p e_i(p) log p ≤ S_i. The metric excess is at most B₀√e_i(p). For several nonnegative chart weights a_{ji} and positive tolerances u_j, set b_{ji}=B₀ a_{ji}/u_j and x_i(p)=√e_i(p). A prime passes all the metric demands if b_j·x(p)≤1 for every j. For this test one may choose one simultaneous price instead of a union of independently optimized bounds.

## Exact joint bound

Discard zero-budget coordinates (zero almost everywhere) and unused coordinates. Choose λ_i>0 with sum_i b_{ji}²/λ_i≤1 for every chart j. Cauchy–Schwarz gives (b_j·x)²≤sum_i λ_i x_i². Thus the failed primes beyond bad reduction have total log p mass at most
```
Q = min_lambda sum_i S_i lambda_i
    subject to sum_i b_(j,i)^2/lambda_i <= 1 for every chart j.
```
Use the smaller of Q and the total available mass. The same lifts are used throughout. Larger exact Witt precision does not follow.

The bound is sharp as a **supremum over arbitrary positively weighted points with the stated marginal budgets**, not necessarily on a specified prime window with indivisible log p weights. Indeed the convex program has an interior strict feasible point and attains its minimum: the objective bounds each λ_i above, and some nonzero coefficient bounds it away from zero. Multipliers μ_j≥0 for the active charts satisfy
```
S_i = sum_j mu_j b_(j,i)^2 / lambda_i^2.
```
Use an atom of mass μ_j at x_i=b_(j,i)/λ_i for each active chart. The moments are S_i exactly; that atom lies at threshold 1 for chart j and inside all the other weak inequalities, by Cauchy–Schwarz. Also sum_j μ_j=Q by multiplying the stationarity equations by λ_i and summing. Scale the locations by 1+ε and the masses by (1+ε)^−2 to obtain strict failure while preserving the budgets. If a smaller total mass cap is specified, scale all atom masses down. This gives the claimed sharpness.

Equivalently, optimizing the Lagrangian first over each λ_i and then over the total multiplier mass gives
```
Q = max_(theta in the chart simplex)
      (sum_i sqrt(S_i sum_j theta_j b_(j,i)^2))^2.
```
For one chart this is the previous squared ℓ² triangle bound. Taking the constraints one at a time and adding the feasible λ vectors shows Q is no larger than the sum of those bounds. It can be strictly less: for S=(1,1,1) and charts (1,1,0),(0,1,1), the union bound is 8 while the shared optimum is (1+√2)². By symmetry the minimizing vector is (a,b,a), with 1/a+1/b=1 and 2a+b minimized by a=1+1/√2, b=1+√2.

## Scope and archive

This sharpens only the fixed-carrier approximate comparison in the original lift chain. It says nothing about changing the carrier or proving source-controlled integral transport. In the Gilbreath ramp analogy, separate bad-label budgets also compete for a common named meter, but actual discrete seam matching cannot be certified by this continuous price: it needs the full endpoint state (as in the [exact joined wheel count](https://github.com/eliottcassidy2000/math/blob/d04fafb2f5081c352236d2d0f75ee4bf404c1fb9/research/gilbreath-wheel-105-exact-periodic-joined-seam-tax.md)). Neither statement produces a consecutive-prime ramp.

The [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) warns that marginal coordinate controls need not reconstruct the joint lift. Three fresh historical tests:
- [Contiguous versus disconnected survival](https://github.com/eliottcassidy2000/math/blob/1e79315c5717f838cdb5cff62d884c5b2f135f80/05-knowledge/results/lrc14_route1_exact_F_and_proof_opus_0621.out): the two exact extremizers do not automatically agree. Price the union of chart failures itself, not the extrema of its separate summaries.
- [Observable Hankel clock](https://github.com/eliottcassidy2000/math/blob/951dfeafe94865ebd360e40e97136a863d07bc86/05-knowledge/results/observable_hankel_clocks_20261020/OBSERVABLE_HANKEL_CLOCKS.md): a small read is valid only when the forgotten part is stable under the operation. The omitted weights here are arbitrary only within one fixed carrier, not after moving carriers.
- [Triangular dimer fibers](https://github.com/eliottcassidy2000/math/blob/6f89fbf9fbad50ecf23524459d9778d2dfd03e59/05-knowledge/results/chanpak_core_offsets_and_fiber_grammar_20261114/TRIANGLE_DIMERS.md): response counts can coincide before a marked geometry is restored. Here two error distributions can share every second moment while differing in their true discrete prime exceptions.
