# Skolem source crosswalk: characteristic-root house, equality, and a two-lag gap

The [reading-edition Skolem update](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/01e0d5964b858cd02704927fc1410769167eddba) traces the recurrence root bound. The independent source check is [original Project 03, M65044](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean): `w978222` bounds the complex roots ([9–34](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L9-L34)); `w088483`, `w792503`, and `w838937` put the characteristic polynomial into reversed monic form and evaluate it at a root ([36–52](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L36-L52)); and `w616460` applies that inequality after every embedding ([54–61](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L54-L61)). The matching edition theorem is [recurrence_root_integral_bounded](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/01e0d5964b858cd02704927fc1410769167eddba/Edition/P/Roth/R/RecurrenceRootIntegralityBound.lean#L60-L67). The downstream [EffectiveAlgebraicDataBound input](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/01e0d5964b858cd02704927fc1410769167eddba/Edition/P/Roth/E/EffectiveAlgebraicDataBound.lean#L131-L144) uses `IsIntegralWithHouseBound (H + 1)` for each distinct nonzero base and then invokes the interpolation theorem with the original parameter H.

The original proof is unchanged. The following exact sign test and quantitative strengthening are consequences in the same characteristic-root chart, not independent recompilation or a solution of Skolem.

## A sharp unsigned radius and its equality cases

Write the defining equation as
```
z^k = sum_{j=1}^k b_j z^(k-j)
```
with real b_j, and let S be the nonempty support of the lags, namely the indices with b_j nonzero. If S is empty, all roots are zero. Otherwise set B(r)=sum_{j in S}|b_j| r^(−j), and let ρ be its unique positive solution B(ρ)=1. Dividing by z^k at a nonzero root gives B(|z|)≥1. Thus every root has modulus at most ρ. For the original coefficient cap H>0 the exact uniform radius at fixed k is the positive root of sum_{j=1}^k H r^(−j)=1: equality is attained by the recurrence with every lag coefficient +H. This radius is strictly below H+1, since the finite geometric sum there gives 1−(H+1)^(−k). The original degree-independent bound does not retain this finite-length improvement.

Put g=gcd(S), and write σ_j=sign(b_j). A root lies on the outer circle if and only if there is ε∈{+1,−1} with σ_j=ε^(j/g) for every supported lag. Indeed equality in the complex triangle estimate means σ_j e^(−ijθ)=1 at every lag. By Bézout on the supported lags, e^(igθ) is then a sign, giving the stated gate; the reverse construction is immediate. When the gate passes, the outer-circle roots are exactly the g solutions to z^g=ερ^g. Each is simple: differentiating the defining equation at such a root produces a nonzero multiple of sum_j j|b_j|ρ^(−j). The other roots are strictly inside the circle. The support also shows separately why the recurrence splits by index modulo g, whatever the signs.

Failure always has a **two-lag certificate**. Choose a supported lag j of minimal 2-adic order. If another lag l has that same order, compatibility requires σ_l=σ_j; higher order requires σ_l=+1. In any failure there is a pair j,l with h=gcd(j,l) and σ_j^(l/h)≠σ_l^(j/h). Conversely such a pair cannot occur if the gate passes. Pair certificates need not name all delays or the whole matrix.

## A quantitative gap that uses the two named lags

For a root z=r·exp(iθ) with r>0, let w_j=|b_j|r^(−j), q_j=σ_j exp(−ijθ), and L=B(r)−1. The real part of the recurrence gives
```
2L = sum_j w_j |q_j−1|².
```
For an incompatible pair, q_j^(l/h) and q_l^(j/h) are negatives of one another. Since both have unit modulus, telescoping and Cauchy–Schwarz give
```
2 <= (l/h)|q_j−1| + (j/h)|q_l−1|
  <= sqrt(2L * ((l/h)^2 / w_j + (j/h)^2 / w_l)).
```
As r<=ρ, every weight here is at least its value at ρ. For each incompatible pair this gives
```
delta(j,l) = 2 / ((l/h)^2 ρ^j/|b_j| + (j/h)^2 ρ^l/|b_l|),
B(r) >= 1 + delta(j,l).
```
Use the largest available delta. The best radius supplied by this test is the unique positive solution of B(R)=1+delta. In particular r<=ρ(1+delta)^(−1/k) since B(r)<= (ρ/r)^k. The same argument uses a rational upper bound for ρ in the denominator of delta if one wants a certificate using only rational operations.

For z²−z+1, the pair of lags (1,2) is incompatible. Taking ρ<=5/3 gives delta≥18/85. Since B(3/2)=10/9<1+18/85, both roots have modulus strictly less than 3/2 without evaluating them. Their actual modulus is one, so the gap certificate is not claimed optimal. In the compatible example z^4−2z²−1, g=2 and the outer roots are ±sqrt(1+sqrt(2)); replacing the coefficient of z² by +2 changes ε and moves the outer roots to the imaginary axis without changing the unsigned radius.

## Transfer back to the Lean call

The new half of the statement is a bound valid for all complex roots and hence for all embeddings in `w616460`; the integrality witness stays exactly the original monic polynomial. The downstream interpolation statement currently uses a **natural** H+1 bound tied to its coefficient and initial-value budget, so replacing it by ρ requires separating parameters in that lemma (or rounding up, which can lose the gain). In particular a sharp archimedean radius does not certify an effective zero-set cutoff and does not replace the valuation or zero estimates elsewhere in Project 03.

The sign obstruction and its two-lag form were exhaustively compared for all 59,048 nonzero signed support patterns on ten lags. The replay checks the finite sign fixtures and the rational example; the analytic inequality above proves the general statements.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let tested=0;
for(let v=1;v<3**10;v++){
 const a=[];for(let s=v,j=1;s;s=Math.floor(s/3),j++)if(s%3)a.push([j,s%3===1?1:-1]);
 const g=a.reduce((r,[j])=>gcd(r,j),0);
 const good=[1,-1].some(e=>a.every(([j,s])=>e**(j/g)===s));
 const noVeto=a.every(([j,s])=>a.every(([l,t])=>s**(l/gcd(j,l))===t**(j/gcd(j,l))));
 if(good!==noVeto)throw Error('sign gate');tested++;
}
if(tested!==59048)throw Error('test count');
// z^2-z+1: use rho <= 5/3, then the two-lag gap is >= 18/85.
if(!(3*3+3*5<5*5)||!(85<18*9))throw Error('rational certificate');
console.log(tested);
```
