# Project 11 can share proportional integer marks, not just equal marks

The [Project 11 shared-register reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ea09b5fed1f1f7af3533910e3d8aaea22ed577ef/sources/project11-quotient-sharing-and-explicit-joint-envelope.md) merges ordinary variables with the same marked integer. In the rational-type selector the correct more general operation is **integer scalar substitution on the entire formal Witt vector**. Marks of opposite signs or different magnitudes may share one register, and the common scale need not exceed the biggest original scale merely because a rescaled weight might exceed 1/4. These are source-checked transport statements, not a Lean rebuild or a certified common prime for the published abc and Roth instances.

## Transport of the actual recurrence

Partition old coordinates into classes C. Choose integer marks w_C and integer coefficients c_i with z_i=c_i w_C. For a class containing a nonzero mark choose w_C positive and equal to gcd_{i∈C}|z_i|. Specialize zero coordinates to zero; if every mark is zero, one may keep an unused zero coordinate when an ambient nonempty register is wanted. Ordinary substitution sends X_i to c_i Y_C, preserving degree and the original evaluations.

At common Witt depth n set the formal old vector to c_i times the formal target vector, via integer multiplication in the Witt ring, **not** coordinatewise multiplication by c_i. For example the second Witt digit is cX₁ + (c−c^p)X₀^p/p, in addition to first digit cX₀. Every j-th digit of the scalar map is an integral weighted-homogeneous polynomial of weight p^j for digit weights p^a. To see the weight, over the universal torsion-free polynomial ring its j-th ghost is c times the old ghost, homogeneous of weight p^j. The triangular ghost formula inductively forces homogeneity of the j-th output coordinate over the rationals, hence also in the integral Witt polynomial. This verifies the weights of [M36453](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36453.lean#L34-L72), whose common factor p^(1−n) is harmless. For c_i=0 a coordinate is zero and the affected monomials are deleted.

The [null recurrence M56484](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L70-L101) transports as follows:

1. For a relation ρ, the formal Witt evaluation of ρ(X) becomes formal evaluation of ρ(cY), because Witt multiplication and addition perform the ordinary ring substitution. Keep the renamed relations, merging exact repeats and removing zero images as before. The auxiliary relation window has uniform weights on its formal relation labels, so that inclusion follows exactly as for equality sharing.
2. The original [multiplier map w199037](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L13-L25) uses the first Witt digit raised to p^(n−1). The first digit of the scalar map is c_i Y_(C,0); since c_i lies in the prime field after reduction, it is fixed by that power. Therefore multiplier images are precisely those of the ordinarily renamed polynomials, including the chosen powers.
3. Evaluation at the marked Witt integers commutes with the substitution c_i w_C=z_i. Uniform truncation weights are unchanged in each nonzero monomial. With target label weight no larger than its original label's weight at the same scale, every upper weighted window maps into its joint upper window. The other recurrence operations preserve inclusions, as in the disjoint serialization.

The [mixed-depth lift](https://github.com/eliottcassidy2000/math/blob/7ac34ac4f17d4a65ebe350b8e95f2766dc8b0c8b/research/project11-common-prime-mixed-depth-and-scale.md) also commutes with multiplication by c_i, since the characteristic-p Witt Frobenius is a ring map fixing integers. One may therefore share proportional marks after lifting all charts to the largest retained depth. None of this identifies the old and new null spaces; the sufficient direction is inclusion and commutation of evaluation.

## The sharp scale check for this transport

Let each old chart have scale J_i and stage bounds γ_ij. Set the joint stage threshold to J_iγ_ij/J in serial stages, or the maximum of those values when identical renamed rules merge. Instead of imposing J≥max_i J_i, take the joint label weight directly as
```
τ'_C = log(max(1,|w_C|))/J .
```
It is no larger than each J_i τ_i/J in its class: |w_C|≤|z_i| for every nonzero mark the register actually substitutes, and zero-coordinate monomials have already been deleted. Let L_w be the largest log height of the surviving marks, L_u the largest log height of any **evaluated** active multiplier, C' the largest log house of an actual renamed coefficient, and A the least old unnormalized stage slack Σ g log u(z)−J_iγ_ij. Use the actual enlarged or reduced rational selector parameters and write B for the [M95433 envelope](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M95433.lean#L18-L20) (here J₀=Q=B).

For these fixed thresholds and transport the allowed positive scales are exactly
```
max(B, B C', 4 L_w, 4 L_u) ≤ J ≤ k A .
```
The lower terms come respectively from the selector cutoff, renamed ordinary coefficient bound, the cap τ'≤1/4, and the source's evaluated multiplier cap. The upper term is the rescaled stage slack condition. Any fixed externally imposed avoidance integer contributes its additional floor log|M|/k when nonzero. This is exact **for this choice of transported thresholds**, not optimal over arbitrary possible new source windows. Old evaluations, positivity, and stage coprimality are unchanged. If the interval is nonempty the shared terminal pool has the source log-prime-mass guarantee >kJ. Reducing the number of coordinates can lower B while introducing coefficient growth; neither improvement is automatic.

## Exact ordinary coefficient cost of a scaled class

For target exponent α_C, the exact worst coefficient bound from old house H is
```
H ∏_C h_(α_C)( |c_i| : i∈C ),
Σ_j h_j(c) T^j = ∏_i (1 − |c_i|T)^−1 .
```
Indeed the sum is over weak exponent compositions with a factor ∏|c_i|^(exponent_i); choosing old coefficient signs to align with ∏c_i^(exponent_i) attains the bound on that fiber. For given polynomials use the signed sum over their actual occupied fibers. Choosing the greatest positive gcd as target mark minimizes **each actual renamed coefficient's absolute value** among nonzero common divisors: changing w_C rescales all source terms contributing to any one target exponent by the same common power. A smaller divisor may nevertheless help the point-height floor 4L_w.

The [equal-mark ordinary-degree greedy rule](https://github.com/eliottcassidy2000/math/blob/2165a0413aa057b27e878a42580120d1b7aba65d/research/project11-shared-selector-sharp-house-coefficient-growth.md) still applies. Each geometric sequence (1,a,a²,…) extended by zero to negative indices has a two-by-two totally nonnegative upper triangular Toeplitz matrix: whenever the product on the negative diagonal is nonzero, all four entries are nonzero and the minor is zero. Convolution is matrix multiplication, so two-by-two Cauchy–Binet preserves this property. Hence h_j²≥h_(j−1)h_(j+1); the positive marginals decrease, and selecting the largest available marginals maximizes the product at fixed ordinary degree. This does not claim the same greedy rule with several weighted budgets.

For example marks (6,−10,14) share the mark 2 with multipliers (3,−5,7). Both relations 5X+3Y and 7X−3Z become zero. The multiplier X²+Y²−Z+1 renames to 34T²−7T+1 and still evaluates to 123. House-only degree-two data give a worst fiber multiplier of 154, showing why the occupied signed fiber matters. The replay also checks the scalar Witt homogeneity at three digit levels, including residue characteristic 2.

```js
function scalar(p,c,x){
 const Y=[];
 for(let j=0;j<x.length;j++){
  let g=0n;
  for(let i=0;i<=j;i++)g+=c*p**BigInt(i)*x[i]**(p**BigInt(j-i));
  for(let i=0;i<j;i++)g-=p**BigInt(i)*Y[i]**(p**BigInt(j-i));
  const d=p**BigInt(j);if(g%d)throw Error("scalar digits not integral");Y.push(g/d);
 }
 return Y;
}
for(const p of [2n,3n,5n])for(const c of [-5n,0n,3n,7n]){
 const x=[2n,1n,-1n],lam=3n;
 const a=scalar(p,c,x),b=scalar(p,c,x.map((v,j)=>v*lam**(p**BigInt(j))));
 if(b.some((v,j)=>v!==a[j]*lam**(p**BigInt(j))))throw Error("weight homogeneity");
}
const H=[3,5,7].reduce((s,x)=>[s[0],s[1]+x*s[0],s[2]+x*s[1]+x*x*s[0]],[1,0,0]);
if(H[2]!==154||6**2+(-10)**2-14+1!==34*2**2-7*2+1)throw Error("house fixture");
```

The preserved structure is the marked point and its polynomial evaluations, not algebraic independence of the old coordinates. This is a one-prime comparison transport; it supplies neither an abc/Roth parameter audit nor an absolute-shtuka definition.
