# Smith specialization over a named jet: exact depth budgets

The [joint Hessenberg realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85c3778cf7019a04e87d382079c6ce98f0680b3c/sources/project04-sharp-smith-specialization-budget-hessenberg-realization.md) settles whether a closed point preserves the whole Smith profile. It also gives an exact quantitative statement for the higher-order test, provided the integral lifts of the centers are fixed.

Let O be a complete DVR with uniformizer π and residue field k. Take distinct finite separable closed points f of the residue line, with degrees d_f. Choose a center a_f in the degree-d_f unramified DVR whose residue is the named root of f, and a positive integer depth t_f. Compare a degree-≤D, full-rank polynomial matrix A over the Gauss DVR with its generic tube substitution
```
T = a_f + π^(t_f) X.
```
The latter valuation is again Gauss, now in X. Write Δ_{f,j} for the rise of the minimum valuation of the j-minors. These are cumulative determinantal divisors, not the changes of the individual Smith exponents.

**Exact theorem.** Given nonnegative integer lower demands h_{f,j}, a single full-rank r-by-r matrix of entry degree ≤D can satisfy all Δ_{f,j}≥h_{f,j} if and only if, for every j,
```
sum_f d_f ceil(h_{f,j}/t_f) ≤ jD.
```
In particular, to ask whether some address must keep every loss below its specified positive threshold h_{f,j}, assign each failed address to one failed size j. Its price in bin j is d_f ceil(h_{f,j}/t_f). A universally successful address exists exactly when there is no such assignment.

**Necessity.** For each j choose a Gauss-minimizing j-minor and divide out its π-content, obtaining a polynomial M with nonzero residue and degree at most jD. At f let m be the multiplicity of f in the reduction of M. Since f is separable, the coefficient of (T−a_f)^m in the Taylor expansion is a unit (use the polynomial Taylor coefficient, so the argument also works in positive characteristic). After tube substitution the coefficient of X^m therefore has valuation exactly t_f m. The minimum over all minors can rise by at most that number. Thus a demand h requires m≥ceil(h/t_f), simultaneously for all named f in that same M.

**Sufficiency, including intermediate losses.** Let F_f be the monic minimal polynomial of the *chosen* lift a_f. It is integral, reduces to f, has degree d_f, and its derivative at a_f is a unit. Its Gauss valuation on its own tube is exactly t_f; on the other named tubes it is zero. For h>0 write h=t_f(m−1)+s with 1≤s≤t_f. Use the local factor
```
F_f^(m−1) (F_f + π^s)
```
in P_j. It costs exactly d_f m and gives loss exactly h on its own tube, by Gauss multiplicativity. Pad the product to monic degree jD with powers of T (any extra tube losses from this padding help the lower demands). Realize all these P_j as leading determinants by the same Hessenberg division, now over O. Set A_{i,j}=π^{W(i+j)}H_{i,j}, taking W larger than every prescribed loss h_{f,j}. The leading j-minor uniquely minimizes the generic valuation; on the tube its rise is at least the demand. Every nonleading j-minor already starts at least W higher and cannot fall under an integral substitution. Thus the whole j-minor minimum meets the demand in one matrix. Where padding is a unit at a named point, the demand there is attained exactly. This uses a generic tube, not a single X-value at which extra cancellation might occur.

Example: over residue F₃, let D=1,r=3, and use quadratic addresses with tube depth 2. If the thresholds for sizes 1,2,3 are 1,2,3 respectively, their bin prices are 2,2,4 vs capacities 1,2,3. Thus any two distinct quadratic tubes guarantee a successful address; one quadratic tube can fail via the size-two bin. For size two, choosing its leading determinant F_f+π supplies exactly one unit of loss on that depth-two tube, so integer rounding cannot be replaced by “losses are multiples of the depth.”

The exact characterization is local, assumes distinct residue addresses, and depends on fixing the integral centers for depths >1. It is not a global height or absolute-shtuka compatibility assertion.
