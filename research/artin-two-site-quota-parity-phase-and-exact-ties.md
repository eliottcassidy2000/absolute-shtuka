# The two-quota phase changes at 7/18 and 11/18

In the two-positive-site x(1,x) shared-offset model, suppose q=1/λ>0 is fixed and B→∞. Put S=B+q, m=floor(S/2), and r=S/2−m. The [two-quota fence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f8c9012db4c5d4ab1983787fe39da00836c4929e/research/artin-common-mode-two-quota-global-localization.md) applies eventually. The complete eventual rule for the winning interior quota is:
* If m is even: choose m for r≤7/18; otherwise choose m+1.
* If m is odd: choose m for r≤11/18; otherwise choose m+1.

Each inequality includes the exact threshold because the first nonzero retuned correction favors the lower quota there. Individual blank/end allocations may still have the [reflection tie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f291eb9f62f8e69f5c528050a20d1523fc71d920/research/artin-common-mode-exact-blank-balancing-log-budget.md); the rule selects the interior quota only.

## Retuned coefficient

For a tested quota k write t=k−S/2 and take the optimally rounded split of the end quotas M,N, so Δ=M−N has magnitude at most 1. Define T=t/S, d=Δ/S, K=1/2+T, L=1/2−T. The normalized loss as a function of x is
```
SV = [1/x+1/(1−x)]²/K
     + 2/( L+d )/x² + 2/( L−d )/(1−x)².
```
The minimizer is analytic near the symmetric point by the implicit function theorem (positive site Hessian). Its cost is even in d by reflection; at d=0 the minimizing site is exactly 1/2 and the cost is 64/(1−4T²). For fixed T near zero, expand the displayed loss in d and y=x−1/2. The y², yd, d² coefficients are respectively A=128/K+192/L, H=64/L², C=16/L³. Minimizing gives the d² coefficient C−H²/(4A), of value 512/5 and derivative 14336/25 at T=0. Thus
```
min SV = 64 + [256t²+(512/5)Δ²]/S² + [(14336/25)tΔ²]/S³ + O(S⁻⁴).
```
The remainder is uniform for bounded t,Δ. Expanding after moving the site is essential; the unretuned coefficient of Δ² would be 128.

## Which candidate wins

For the lower quota k=m, the balanced magnitude is the distance from S+m to the even integers. It is 2 min(r,1−r) if m is even and |1−2r| if m is odd. Call it a. Increasing k by one changes that magnitude to 1−a. The quadratic gap (upper minus lower) is 256(1−2r)+(512/5)(1−2a). For even m its only zero is r=7/18; for odd m its only zero is r=11/18. It is positive on the lower side in each case. At either zero the cubic gap is (14336/25)[(1−r)(1−a)²+ra²]>0; the bracket equals 43/162. More precisely, when continuously tuning q with m parity fixed, the nearby boundary occurs at its nominal r plus 602/(3645 S)+O(S⁻²), by the slope −4608/5 of the quadratic gap. This agrees with the general principle that [finite jets distinguish exact from numerical ties](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9465ad09aea9275feea81cfa2cec8e84c926c820/research/artin-common-offset-all-order-quota-periodicity-finite-jet-ties.md), but here three orders suffice to select the interior counts at every fixed λ.

The [parity chart](https://github.com/eliottcassidy2000/abstract-structures/blob/9b9e9fcadb567b3d0cdf963841850378d8f10966/abstract-concepts/effective-count-reflection-balancing-convex-parity-charts.md) supplies the alternating endpoint imbalance; the two-sided retuning calculation determines whether the cheaper endpoint balance outweighs rounding the interior count. This concerns continuous sites and integer counts only.
