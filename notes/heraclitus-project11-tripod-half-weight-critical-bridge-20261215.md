# At half weight, a shuffled Project 11 tripod has a square-root residual

**PROVED** for the finite filtration tripod, not for the arithmetic gluing problem. This extends [Weil's equal-count fixed-shuffle limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe5360a9f646c5c65653f806cfff785859b9bc8a/notes/project11-tripod-random-shuffle-parity-limits.md) by going to the boundary where a direction carries exactly half the total weight. The [deterministic median repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b181f3462557f6b4c6cfeaafe09550b043167f1b/sources/heraclitus-project11-three-order-median-repairs-weighted-filtration-20261215.md) still returns the intrinsic average. The source ingredient is the same binary geodesic interpolation as in the original [M99878 w541394 and w823686](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M99878.lean#L19-L30); the stochastic operation is a model experiment, not a Lean theorem or arithmetic call.

## Pathwise bound: one signed walk suffices up to minority excursions

There are N leaves of a common radius ρ on k≥3 rays. Sequential geodesic averaging in equal copy-weight units has the following state: its residual H is raised by a matching color; a different color lowers H by one; from zero start the incoming ray at one. Its physical distance from the center after N letters is ρH_N/N.

Name ray A. Define S_t as the signed count of A (+1) versus all other colors (−1) up to time t. Let X_t be H_t if the chain is on A and −H_t otherwise, with X_t=0 at the center. Let
```
R_t = S_t − min_{0≤s≤t} S_s,
M_t = max_{0≤s≤t} max(0,−X_s).
```
Except on a switch between distinct minority colors when the residual was already negative, X has exactly the step of S. On that exception X increases by one instead of decreasing. Thus X−S is nondecreasing and can increase only when the new X is at most zero. This proves X_t≤R_t by induction using the reflecting update R_t=max(0,R_{t−1}+ΔS_t). At a time s attaining the minimum of S up to t, X_s≥−M_t, so monotonicity gives X_t≥R_t−M_t. Therefore
```
R_t−M_t ≤ X_t ≤ R_t,     |H_t−R_t| ≤ M_t.
```
This is deterministic for every order. It does not replace the full chain transcript: which minority is active was deliberately forgotten.

Assume the counts are fixed and the order is a uniform shuffle. All rays other than A have frequency at most 1/2−ε, uniformly in N. An excursion on a named minority ray reaching height h implies a window ending at that time with excess of that color at least h. For a fixed such window of length ℓ the count C is hypergeometric; E[b^(2C−ℓ)] ≤ (p b+(1−p)/b)^ℓ by expanding b^(2C) and bounding the probability of j specified matches by p^j. Choose b>1 with λ=(1/2−ε)b+(1/2+ε)/b<1. Sum the geometric bound over window lengths, colors and N endpoints to get P(M_N≥h)≤C(k,ε) N b^(−h). In particular E[M_N^j]=O_{k,ε,j}((log(N+2))^j) for every fixed positive integer j.

## Exact bridge tail and the critical window

Write d=2 count(A)−N. S is a uniform simple walk bridge from 0 to d: all placements of the A letters are equally likely. For admissible integers h>max(d,0), reflection at the first hit of d−h gives
```
Pr(R_N≥h) = binom(N,(N+2h−d)/2) / binom(N,(N+d)/2).
```
Indeed reflect the prefix to start at 2(d−h) and still end at d, then translate to start at zero. The transformed endpoint is 2h−d, and the inverse must hit the reflected barrier. At or below max(0,d), the tail is 1.

If d/√N→λ, Stirling's formula in this ratio gives, for x≥max(0,λ), the limiting tail
```
Pr(H_N/√N≥x) → exp(−2x(x−λ)).
```
Below that endpoint the tail is 1. For continuity at x=0 read this as a distributional convergence statement. The deterministic error is O(log N) in each fixed moment, so it disappears on the √N scale. The limit has no mass at zero and the final ray is A with probability tending to one: when X_N≤0 the pathwise estimate forces R_N≤M_N. This is the positive part of the **terminal reflected bridge**, not an independent-step stationary approximation.

At d=0 and N even, the exact mean comparator is
```
E[R_N] = (2^N / binom(N,N/2) − 1)/2.
```
This is obtained by summing the exact tail over h≥1, using binomial symmetry. Consequently
```
E[H_N] = √(πN/8) + O(log N),
E[metric deviation] = ρ√(π/(8N)) + O(ρ log N/N).
```
The intrinsic squared-distance objective still has the center as minimizer. Its mean excess at the chained output is asymptotic to ρ²/(2N): on A the linear term vanishes at half weight, and E[(H_N/√N)^2]→1/2. For the latter, at d=0 the binomial product bounds the exact tail by exp(−h²/N), giving uniform integrability; the logarithmic moment bound transfers it to H. On the minority event X_N<0, H_N≤M_N and R_N≤M_N. Choose M_N≤K log N with complement probability O(N^−4); the bridge formula bounds P(R_N≤K log N) by O(log² N/N). The extra linear penalty on minority rays is then O(ρ² log³ N/N²). For a fixed strict subcritical margin, Weil's suffix bound instead gives O(1) expected residual and O(ρ/N) metric deviation.

**Scope.** Half weight causes a different scale than parity-conditioned stationary bias, though the intrinsic answer is still the same center. No legal local comparison, integral determinant, or compatibility between different places is inferred.

## Integer replay

Check the pathwise inequalities on 265,719 finite ternary path prefixes and check the exact reflected tail for 658 combinations of length, endpoint and threshold.

~~~js
const C=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n+1-i)/i;return Math.round(a);};
let paths=0,bridges=0;
function walk(n,c=0,h=0,i=-1,S=0,m=0,M=0){
 if(n===0)return;
 for(let a=0;a<3;a++){
  let y=h? h+(a===i?1:-1):1,j=h?i:a;
  if(!y)j=-1;
  const X=j===0?y:-y,T=S+(a===0?1:-1),u=Math.min(T,m),R=T-u,G=Math.max(M,-X);
  if(X>R||X<R-G||Math.abs(y-R)>G)throw Error([a,c,X,T,R,G]);
  paths++;walk(n-1,c+1,y,j,T,u,G);
 }
}
walk(11);
for(let n=1;n<=13;n++){
 const H=new Map();
 for(let z=0;z<2**n;z++){
  let S=0,m=0;for(let i=0;i<n;i++){S+=z>>i&1?1:-1;m=Math.min(m,S);}
  const a=H.get(S)||Array(n+1).fill(0);a[S-m]++;H.set(S,a);
 }
 for(const [d,a] of H)for(let h=Math.max(0,d)+1;h<=n;h++){
  if(a.slice(h).reduce((s,e)=>s+e,0)!==C(n,(n+2*h-d)/2))throw Error([n,d,h,a]);
  bridges++;
 }
}
console.log({paths,bridges});
~~~