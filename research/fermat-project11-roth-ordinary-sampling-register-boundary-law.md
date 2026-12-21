# Ordinary sampling sees a different Roth height register law

[The logarithmic sampling law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57b3eb075ee1e18aaeb78b141b3603f461a9266a/research/heraclitus-project11-roth-third-height-coefficient-joint-register-law.md) gives two independent uniform register phases. If the integer tolerance parameter T is instead sampled uniformly from {1,...,X}, there is **no single limiting law**. Away from a radius threshold the radius phase is frozen at the top-end phase, while near the threshold it is a mixture of the two extremes coupled to the dyadic phase. This describes the concrete unrounded Project 11 source bound, not a candidate definition of absolute shtuka.

## Exact setup and limiting laws

Fix d≥3. Use the [source dimension frontier](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38) and [source height assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109) with the prior notation:
```
alpha=12/11,  g(u)=2 ln(1+u/2)−ln(1+u),
N(T)=ln d/g(1/(alpha T)),  L(T)=log₂ N(T),  c=log₂(1260)+1,
a(T)=3−2{sqrt(L(T)+c)},  b(T)=2−{L(T)}.
```
Let Z(T) be the centered third height coefficient of the cited logarithmic-law note, with the same exact normalization. Put beta=ln(2)/2 and take Y exponentially distributed with rate beta. Along any subsequence with {L(X)} approaching theta on the circle, define B=2−{theta−Y}.

* **Away from a radius jump on a bounded L-scale.** If the distance from L(X)+c to the square thresholds tends to infinity and a(X)→a₀∈[1,3], then (a(T),Z(T)) converges to (a₀,a₀²/4+B).
* **Near the jump.** If L(X)+c−k_X²→lambda with k_X an increasing sequence of integers, then theta=({lambda−c}) on the circle, and
```
A = 3 if Y<lambda, 1 if Y>lambda,
(a(T),Z(T))  =>  (A,A²/4+B).
```
In particular lambda≤0 gives A=1. For lambda>0, the probability of A=3 is 1−2^(−lambda/2). Its coupling with B generally persists: when 0<lambda<1, the event {Y}∈(lambda,1) forbids A=3, while A=3 has positive total probability. The dyadic phase is the *same* Y on both branches, not a new independent sample. Its unrotated fractional Y has density beta·exp(−beta·z)/(1−exp(−beta)) for 0≤z<1, so the dyadic marginal is not uniform even away from the radius jump.

These cases give all subsequential laws: compactify the signed distance to the nearest square, and pass to a convergent dyadic/radius phase subsequence. A finite signed distance gives the second case and infinite absolute distance gives the first. To realize any constant-radius a₀∈(1,3) and any theta, pick L targets within one unit of (k+(3−a₀)/2)²−c with prescribed fractional part theta. Both endpoints a₀=1 or 3 are obtained by replacing the fractional radius by 1−k^(-1/2) or k^(-1/2). To realize a finite lambda use L target k²−c+lambda. In each construction invert continuously to X and round to an integer. The rounding changes L by o(1), because the L mesh is O(1/X). Constant a₀=2 and constant a₀=5/2, for example, yield different marginals; hence a single ordinary-sampling law cannot exist.

## Proof and treatment of the excluded height strips

Use g(u)=ln(1+u²/(4+4u)), so L(T)=2 log₂ T+O_d(1), with derivative asymptotic to 2/(T ln 2). More precisely on T∈[epsilon X,X] with fixed epsilon>0, L(X)−L(T)=−2 log₂(T/X)+o(1) uniformly. Ordinary integer sampling makes T/X converge to uniform on (0,1). Thus the shift tends to Y, and the discarded range T<epsilon X has mass at most epsilon. Fractional part is continuous at theta−Y almost surely. For radius near k_X², the exact square-root difference from k_X is (L(T)+c−k_X²)/(sqrt(L(T)+c)+k_X); its magnitude tends to zero and its sign is that of lambda−Y almost surely. On the two sides that gives fractional part tending to 0 or 1. Away from radius jumps the O(1) top-end shift changes sqrt(L+c) by o(1) without crossing any integer.

The source height coefficient expansion used here is Z(T)=a(T)²/4+b(T)+o(1) outside the thin strips within O(L^−2) below register jumps, as in the linked proof. For T∈[epsilon X,X] the L interval has bounded length, so at most O_epsilon(1) dyadic thresholds and O(1) radius thresholds occur, including strip boundaries. Each strip contains O_epsilon(X/(log X)²+1) sampled integers by the derivative bound. Their total proportion is o(1), uniformly along cutoff subsequences; then let epsilon→0. It follows that arbitrary behavior of the optimized height inside the excluded strips does not change these distributional limits. This reasoning does not assert a pointwise uniform expansion there.

A half-unit offset lambda=1/2 gives the concrete jump probability 1−2^(−1/4)=0.15910358... . A deterministic quantile replay of the limiting phases is included below. For example the estimated post-jump mass is 0.159105 with 200,000 midpoint quantiles. This is a check of the phase model, not a numerical search of the Lean height.

```js
console.log((()=>{
const beta=Math.log(2)/2, c=Math.log2(1260)+1, n=200000, fract=x=>x-Math.floor(x);
let rows=[];
for(const k of [64,256,1024])for(const lambda of [-.5,.5,2.25]){
 const L=k*k-c+lambda,theta=fract(L);
 let mass=0,mz=0,err=0;
 for(let i=0;i<n;i++){
 const y=-Math.log((i+.5)/n)/beta,b=2-fract(theta-y);
 const a=3-2*fract(Math.sqrt(L-y+c)),a0=y<lambda?3:1;
 mass+=+(a>2);mz+=(a*a/4+b)/n;err+=Math.abs(a-a0)/n;
 }
 const p=1-Math.exp(-beta*Math.max(0,lambda));
 rows.push({k,lambda,upper:mass/n,p,observedZ:mz,meanRadiusError:err});
}
return rows;
})())
```
