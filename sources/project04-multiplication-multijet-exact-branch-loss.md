# Actual multiplication on named tubes: exact branch losses

Combine the [residue-orbit specialization budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/984037916ef3b2f441e256964f90b417b4824130/sources/project04-multiplication-smith-exact-residue-orbit-budget.md) with the [quantitative arbitrary-matrix tube theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8b5ba2ae4a08403f0d775a7737199a9a8cdeab71/sources/project04-smith-tube-depth-sharp-closed-point-packing.md). Actual multiplication is stricter: there is one degree bin per coefficient branch, but within each bin **every separately marked Frobenius orbit has an exact attainable valuation rise**.

Keep the same notation for O and for B=∏O_i with ramification e_i and residue degree f_i. Each distinct ground address P of degree s_P has one fixed integral center a_P and depth t_P≥1. Fix the embedding labels of its g_{i,P}=gcd(s_P,f_i) factors on branch i after unramified base extension. Over O_i each orbit has a monic minimal factor F_{i,P,o} of degree c_{i,P}=s_P/g_{i,P} for the particular lift of the center. To see this, the chosen center generates the unramified extension on residue fields, and the residue field degree relative to k_i is c; the corresponding compositum is unramified over O_i. Distinct marked factors have distinct irreducible reductions.

Prescribe any nonnegative integers h_{i,P,o} in units of the uniformizer π_i. There exists Q∈B[T] of component degree ≤D whose rise of branch valuation on every corresponding generic tube is **exactly** h_{i,P,o} if and only if
```
for every i:   sum_{P,o} (s_P/gcd(s_P,f_i)) ceil(h_{i,P,o}/(e_i t_P)) ≤ D .
```
The generic branch valuations m_i may also be prescribed arbitrarily as nonnegative integers.

For necessity, strip the generic π_i-content on each branch. If the residual factor attached to a marked orbit has multiplicity m, its m-th Taylor coefficient at the tube center is a unit, so after substitution the branch valuation rise is at most e_i t_P m. The chosen factors of a branch are distinct and share the single degree budget D. For sufficiency, put q=e_i t_P and write h=q(m−1)+a with 1≤a≤q for every positive h. Multiply the factors
```
F_{i,P,o}^(m−1) (F_{i,P,o}+π_i^a)
```
in component i, taking 1 for each zero demand and multiplying the whole product by π_i^m_i. On the named tube the two factors have Gauss valuations q and a, and all other factors are units. No degree padding is required. Thus zero demands are exact too.

**Read the Smith profile.** At address P, the orbit on branch i with valuation n=m_i+h has residual degree f_i/g_{i,P} over the specialized base. Write n=e_i A+b, 0≤b<e_i. Its exponents are A+1 repeated (f_i/g)b times and A repeated (f_i/g)(e_i−b) times. Union and sort these lists to get the full profile. The determinant rise is sum_{i,o}(f_i/g_{i,P}) h_{i,P,o}. In particular, across a single degree-s address the maximum possible determinant rise is
```
t_P sum_i e_i (f_i/g_{i,P}) floor(D g_{i,P}/s).
```
This follows by using all available degree slots in each branch on one orbit, and achieving the largest possible valuation rise per slot. Ramification does **not** change the address price for positive loss when it suffices to charge one factor, but it does change the number of exact layers bought by that factor.

For a totally ramified quadratic branch at a linear address, degree one and depth one, Q=T−a+π_i has Smith exponents (0,1) on the tube; Q=T−a has (1,1). Both have generic profile (0,0) and the same residue factor. At two different residue addresses in one such branch they cannot both incur positive loss at degree one. Thus the finer read is a valuation allocation over named orbits, not just a conductor, norm-degree or residue-support count.

This is a local theorem with distinct ground addresses; comparing multiple integral centers above the same address needs a clustered interpolation argument and is not covered.
