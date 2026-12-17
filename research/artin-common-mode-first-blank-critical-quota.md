# The first blank in the two-site sine experiment has a three-phase quota threshold

This extends [Euler's shared-offset saturation and exact loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md), with his coordinate x (squared frequency). This is a result about the scalar noise experiment, not the arithmetic Artin grid.

Let B be the number of reads, λ the variance of the common offset, and let c=Bλ. Use k₁ reads at x, k₂ at 1, and z blanks at 0. By saturation these are all the sites to optimize. With a=1/[x(1−x)], b=1/(1−x), and s=1/x, the exact variance is
```
V = a²/k₁ + b²/k₂ + s²/(z+1/λ),      k₁+k₂+z=B.
```

## The continuous transition is c=3

Relax the quotas to real numbers. For fixed x, the absolute weights in the three buckets are (a,b,s), and the effective count is N=B+1/λ. Unrestricted proportional allocation has a feasible blank exactly when c≥(1+x)/(1−x), and otherwise the optimal blank count is zero. In the former region BV=(a+b+s)²/(1+1/c); in the latter BV=L²+c/x² with L=a+b=1/x+2/(1−x). For 0<c<3 the constrained-blank region, when nonempty, ends at x=(c−1)/(c+1)<1/2 and its objective decreases to that endpoint. The two expressions have equal first derivatives there, so the optimum lies strictly in the no-blank region. There L²+c/x² is strictly convex, with minimum x_c∈(√2−1,1/2); the derivative at 1/2 is 16(3−c). For c≥3 the global Cauchy lower bound is attained at x=1/2 and z/B=(c−3)/(4c).

For fixed c<3 the strict one-sided derivative in the blank fraction is positive at the optimizer. Rounded no-blank quotas cost only O(B⁻³) above the real optimum by stationarity. Any design with at least one blank costs Ω(B⁻²) above it locally, and compactness covers the complement. Thus actual minimizers use no blank for all sufficiently large B at fixed c<3. For fixed c>3, their blank fraction converges to (c−3)/(4c), by uniqueness and rounding.

## Integer critical window

Fix κ real and set c=3+κ/B, r=B mod 3. Write k₁=2B/3+u, where u∈Z−2r/3, and z∈Z≥0. Then
```
min V = 64/(B+1/λ) + B⁻³ min_{u,z} Qκ(u,z) + Oκ(B⁻⁴),
Qκ(u,z) = 108(u+κ/18)² + (216/5)(u+2z−κ/9)².
```
Here the O term is locally uniform in κ. In a neighborhood of κ=7,5,6 for r=0,1,2 respectively, every optimizer uses z=0 strictly below the corresponding threshold and z=1 strictly above it, for sufficiently large B at each fixed κ on the indicated side. At equality the cubic term alone does not select the integer optimum.

Proof: let w=(s,a,b) and K=(z+1/λ,k₁,k₂) so ΣK=N and W=Σw=2a. Use the exact identity
```
V = W²/N + Σ_i (w_i−WK_i/N)²/K_i.
```
Choosing bounded quota errors at x=1/2 gives excess Oκ(B⁻³) over 64/N. The first term then forces x=1/2+y/B with y bounded. The squared deviations force K_i=w_i N/W+Oκ(1), so u,z are bounded as well. This justifies Taylor expansion on the full bank of possible optimizers, not just on a guessed local support.

The errors in K relative to N(1/4,1/2,1/4) are d=(z−κ/12,u+κ/18,−u−z+κ/36)+Oκ(B⁻¹). The ideal allocations drift by (−2y/3,0,2y/3) from those proportions. The coefficient of B⁻³ is
```
384y² + 108[(d₀+2y/3)² + d₁²/2 + (d₂−2y/3)²].
```
Minimizing gives y=−3(d₀−d₂)/20 and the stated Q. At the three ties, the respective pairs (u,z) are (0,0) and (−1,1); (1/3,0) and (−2/3,1); (−1/3,0) and (−1/3,1). To check exhaustiveness, divide Q by 216/5 and bound the first term (5/2)(u+κ/18)² by the displayed candidates' loss; at each tie this leaves exactly two u for r=0,1 and one for r=2. For each, take the nearest nonnegative integer z to (κ/9−u)/2. The two candidates in each tie have distinct slopes in κ, with the blank winning on the higher side. A strict gap to the remaining quota patterns persists locally.

Archive connections, by mechanism rather than number: [observation/gluing atlas B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) keeps a shared direction that marginal variance hides, [unclipped translated profiles](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/unclipped-translated-profile-exact-start-count-cancellation.md) cancel the actual shared normalization before bounding, and the [rectangular residue fence](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/rectangular-gap-fence-unique-negative-slope.md) keeps a signed discrete choice after passing a continuous feasibility window. None transfers the noise model to arithmetic.
