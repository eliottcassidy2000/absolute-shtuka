# The first blank has a critical noise threshold and a residue-class shift

This concerns the [two-site shared-offset scalar model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md) at exponent 1, not the Artin arithmetic grid. With B reads and common-offset variance λ=c/B:

* For fixed 0<c<3, the optimum eventually takes no blanks. Its limiting positive site x is the unique solution in [sqrt(2)−1,1/2] of (1+x)(x²+2x−1)/(1−x)^3=c.
* For fixed c>3, the optimal fractions of reads at the two signal sites and the blank converge respectively to (1+1/c)/2, (1+1/c)/4 and (c−3)/(4c). The moving signal site tends to 1/2, and B times the minimum variance tends to 64/(1+1/c).
* In the critical window **λ=(3+h/B)/B** with fixed 0≤h≤8, the first blank appears above h=7,5,6 for B≡0,1,2 mod 3 respectively. Below the stated threshold every sufficiently large optimum has zero blanks; above it every sufficiently large optimum has exactly one. The equality cases in h are not decided by the coefficient computed here.

## Continuous crossover

At sites x and 1 the absolute interpolation weights are p=1/[x(1−x)], q=1/(1−x) and the magnitude of their sum is w=1/x. The effective blank quota is z+1/λ and the effective total is T=B+1/λ. Treating the quota fractions as real, the free solution at fixed x allocates in proportion to (p,q,w); it is feasible exactly when c≥(1+x)/(1−x). There the normalized cost is (p+q+w)^2/(1+1/c), and p+q+w=2/[x(1−x)] is minimized at 1/2. If the constraint binds, the cost is (p+q)^2+c/x². Its derivative is 2/x³ times ((1+x)(x²+2x−1)/(1−x)^3−c). The expression before −c rises strictly from zero to 3 between sqrt(2)−1 and 1/2. For c<3 the stationary point lies past the end of the free region, if that region exists: at the free-region boundary, replace c by (1+x)/(1−x) and the derivative is negative when x<1/2. Hence the two regimes are the unique continuous optima. Rounding the optimal positive quotas costs O(B^−3) in variance. For c<3 the normalized marginal cost of assigning a positive blank fraction is strictly positive at the optimum. Any integer blank then costs at least a constant times B^−2 in actual variance near that optimum, so is eventually excluded. For c>3, convergence of integer minimizers follows from the unique continuous optimum and rounding. These steps concern fixed c.

## Critical-window integer calculation

Order the three effective quotas by the small signal site, site 1, and the blank. Let δ be the deviations from (T/2,T/4,T/4). With c=3+h/B they are
```
δ1 = k1−2B/3+h/18+O(B^−1)
δz = z−h/12+O(B^−1),    δ2=−δ1−δz.
```
The exact identity
`sum w_i(x)^2/k_i = A(x)^2/T + sum (w_i(x)−A(x)k_i/T)^2/k_i` with A=p+q+w
holds here for effective quotas. An explicitly rounded candidate costs only O(B^−3) above 64/T. The identity forces x=1/2+O(B^−1) and δ=O(1) for every optimum. Writing x=1/2+u/B, the B^−3 coefficient of the excess above 64/T is
`384u²+54δ1²+3(4u−6δ2)²+3(−4u−6δz)²`.
Minimizing in u gives the form
`108δ1² + (216/5)(δ1+2δz)²`
with O(B^−1) error in that coefficient uniformly on bounded deviations. Up to this order use δ1=i−2r/3+h/18, δz=z−h/12, where B=3m+r and k1=2m+i. This finite comparison is exact for each fixed h away from ties.

On 0≤h≤8, z≥2 is excluded by the lower bound (864/7)δz² after real minimization in δ1, greater than 219. A rounded choice with z nearest h/12 and |δ1|≤1/2 costs at most 124.2. This same comparison restricts i to −3 through 3. The remaining quadratics in h have identical quadratic coefficient. Comparing the affine remainders at 0, the candidate crossing, and 8 proves the following strict winners in the respective open intervals:

| B mod 3 | crossing h | (z,i) before | (z,i) after |
|---:|---:|---:|---:|
|0|7|(0,0)|(1,−1)|
|1|5|(0,1)|(1,0)|
|2|6|(0,1)|(1,1)|

The blank is a physically measured null channel, not an observation with the offset discarded. The residue effect combines the Ferrers null reserve, common-cost quota rounding, and the distinction between a missing report and a deliberately blank read. It neither justifies replacing the Lean grid nor requires that its noise really have a shared mode.
