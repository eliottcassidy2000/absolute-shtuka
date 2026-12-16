# Project 03: joint incompatible-lag energy beats the best single pair

This extends the [two-lag inequality](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b4d9ec33908c7f3f963e79a5be7f1b692929aa5/sources/heraclitus_project03_skolem_characteristic_radius_and_two_lag_gap.md). I checked its source boundary against [M65044, w978222 and w616460](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L9-L61): the source uses a geometric majorant to get H+1 and repeats the same argument after each embedding. The monic integrality witness is unaffected. This note sharpens only that root-radius inequality, not the zero-set cutoff or the downstream Lean theorem.

For a nonzero root write z=r exp(iθ), take $B(r)=\sum_j |b_j|r^{-j}$, and let ρ be the positive solution of B(ρ)=1. Put $t_j=|\operatorname{sign}(b_j)e^{-ij\theta}-1|$ and $W_j=|b_j|\rho^{-j}$ for supported j. Then
```
B(r)−1 = (1/2) ∑ |b_j| r^(−j) t_j² ≥ (1/2) ∑ W_j t_j².
```
For each incompatible pair e=(j,l), with h=gcd(j,l), let its row $A_e$ have entries l/h at j and j/h at l. The two-lag telescoping inequality says $A_et\ge2$. Minimize the weighted quadratic over all of these constraints at once. For any nonnegative coefficients λ on these rows, completing squares gives the certified lower bound
```
B(r)−1 ≥ 2∑_e λ_e − (1/2)∑_j ((Aᵀ λ)_j)²/W_j.
```
Equivalently, rescale any nonzero nonnegative λ optimally to get $2(\sum_e\lambda_e)^2/\sum_j((A^T\lambda)_j)^2/W_j$. A single nonzero coordinate recovers the previous bound. The costs at a shared lag must be added **before squaring**; adding the separate pair bounds would double-spend its phase energy. A rational upper bound on ρ may be used in the denominators as before. At the optimal nonnegative multiplier this is the exact solution of the pair-constraint **relaxation**, not of the original angular problem: its strict feasibility follows by taking all t large, and equality in the square completion plus complementary slackness is independently checkable.

## Exact strict improvement with overlapping pairs

Use $z^4=z^3-z^2+z-2$. Here ρ=2 exactly, $W=(1/2,1/4,1/8,1/8)$, and the incompatible pairs are 12,14,23,24,34. The largest individual bound is 1/6 from pair 12. The joint certificate uses just 12,24,34, with multipliers $(22,4,1)/148$. The vector $t=(22,30,8,14)/37$ satisfies all five inequalities, with equality on the three named pairs, and is exactly $W^{-1}A^T\lambda$. The pair-constraint optimum is therefore $27/148>1/6$. Direct integer arithmetic gives
```
7/6 < B(46/25) = 5255900/4477456 < 175/148.
```
Consequently the joint certificate excludes every root of radius at least 46/25, whereas no individual pair certificate gives that cutoff. This example has a shared-lag certificate and cannot be reproduced just by adding disjoint pair bounds.

```js
const W8=[4,2,1,1],t=[22,30,8,14],d=37;
const rows=[[2,1,0,0],[4,0,0,1],[0,3,2,0],[0,2,0,1],[0,0,4,3]];
const lam=[22,0,0,4,1]; // denominator 148
for(let j=0;j<4;j++)if(8*rows.reduce((s,r,i)=>s+r[j]*lam[i],0)!==4*W8[j]*t[j])throw Error("stationarity");
for(let i=0;i<rows.length;i++){
 const a=rows[i].reduce((s,c,j)=>s+c*t[j],0);
 const D=rows[i].reduce((s,c,j)=>s+(8/W8[j])*c*c,0);
 if(a<2*d||lam[i]&&a!==2*d||D<12||i===0&&D!==12)throw Error("pair");
}
if(148*W8.reduce((s,w,j)=>s+w*t[j]*t[j],0)!==27*16*d*d)throw Error("optimal energy");
const p=46n,q=25n; const b=[1n,1n,1n,2n].reduce((s,w,i)=>s+w*q**BigInt(i+1)*p**BigInt(3-i),0n);
if(6n*b<=7n*p**4n||148n*b>=175n*p**4n)throw Error("strict radius");
```

Archive draws: [staircase OFDM](https://github.com/eliottcassidy2000/math/commit/834df1effe025ada8468e214b50c1be2386ae2af) suggests keeping named frequency coordinates rather than reducing the bank to one total; unlike orthogonal bands these lag constraints share coordinates. [Cubic Hermitian gain gate](https://github.com/eliottcassidy2000/math/commit/03d5d225e40c0b2d028ee84f64d783c677a919bb) suggests checking phase compatibility before discarding signs; here the conflict lives on unequal powers, not a triangle gain. [Graceful edge-sum factorization](https://github.com/eliottcassidy2000/math/commit/47b525bb9347e92a5ec64be7e5254a0c599e5fe8) motivates aggregating edge payments at their incident vertices; no graceful labeling is claimed. The contemporaneous thirteen-wheel shadow calculation has the same accounting issue, though there the shared constraints come from rank shadows, not complex phases.
