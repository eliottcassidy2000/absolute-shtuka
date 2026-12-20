# Across prime-power copy counts, the Witt pivot stabilizes at an exact quadratic rate

The [tail valuation law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/32869168270449131f66c31169a339f913f0858c/research/heraclitus-project11-witt-prime-power-iterate-tail-precision.md), [Neményi's scalar limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291db12fd69981ec7dd26455975bfd5c3e16e067/research/nemenyi-project11-witt-tail-unique-p-adic-limit.md), and [Euclid's fourth-order unit mode](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c67090f63f135fa6937a97a42efdbeab004dbc23/research/euclid-project11-witt-tail-fourth-unit-mode.md) fix the number of copies p^a and vary the tail depth. Here keep the distance from the pivot fixed and vary a instead.

## Exact base layer and all pre-pivot distances

For 0≤d≤a write u_d(a)=(p^a)_(a−d)/p^d, with the numerator meaning the Witt coordinate. Subtract consecutive copy-count charts. The exact valuation is
```
v_p(u_d(a+1)−u_d(a)) = (p−1)[(a+1)(a+2)−d(d+1)]/2 + a−d.
```
All deeper changes in a have strictly larger valuation at fixed d. Thus the same right hand side is exactly the distance in valuation from u_d(a) to its limit as a tends to infinity. For d=0 the pivot rate is J(a)=(p−1)·binom(a+2,2)+a. The rate describes identification of the same named coordinate across copy counts, not equality of the full charts.

**Proof.** Every u_d(a) is a unit congruent to 1 mod p. Rewriting the integer ghost equations gives
```
u_d(a)=1−Σ_(1≤h≤a−d) p^((d+h)(p^h−1)) u_(d+h)(a)^(p^h).
```
At d=a the difference is exactly −p^((a+1)(p−1)). Descend. Once two unit inputs agree modulo p, raising them to p^h gains h digits of agreement for odd p. At 2 use agreement mod 4, which holds since the initial difference starts at valuation a+1≥2 and the subsequent valuations only increase. This is the usual binomial lifting rule.

For an existing summand of gap h the valuation cost is (d+h)(p^h−1)+h in addition to the deeper coordinate's valuation. Gap one is cheaper than every gap h≥2: the sum of the h consecutive one-step costs is (p−1) Σ_(j=d+1..d+h)j+h, strictly below the direct cost. The new last summand has gap t=a+1−d. For d<a, its valuation (a+1)(p^t−1) strictly exceeds the proposed path cost (p−1) Σ_(j=d+1..a+1)j+t−1: p^t−1−t(p−1)≥t−1, and a+1≥2. Hence the one-step term is uniquely smallest at every stage. Summing its costs and the boundary valuation proves the exact difference, with no cancellation.

## Propagate the measured digits to the two dynamical invariants

The pivot logarithms differ at exactly J(a): their difference is the logarithm of a ratio in 1+p^J(a) Z_p, where log preserves valuation (and the signed binary convention gives the same ratio logarithm). In the scalar fixed-point equation x+Σ_(s≥1)p^(−s)x^(p^s)=−log(c_a), the series contracts on p²Z_p. Subtract the two equations: its nonlinear difference has strictly greater valuation than x(a+1)−x(a). Thus the scalar tail limits also differ at exactly J(a), including the zero one-double limit at p=2.

For p=2 and a≥2 both limits have valuation four. Euclid's unit root λ obeys λ=−Σ_(s≥1)A_s(x) λ^(1−s), with A_s(x)=x^(2^s−1)/2^(4s). The difference of the s=1 terms has valuation J(a)−4, since A_1=x/16. For s≥2, changing x at fixed λ gives valuation at least J(a)+4(2^s−2)−4s≥J(a). Changing the unit λ at fixed x is strictly contracting, since v₂(A_s)≥4 there and negative powers of units are 1-Lipschitz. The first term therefore fixes the exact valuation of the root difference: v₂(λ(a+1)−λ(a))=J(a)−4. This proves an exact quadratic rate of cross-chart agreement for the *unit root*, not for its amplitude or for the whole normalized error. The root equation and its role come from Euclid's cited scalar analysis.

The [original Project 11 interface](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L271) licenses composition and truncation of the translation. This is a separate scalar calculation, not a checked declaration about the unpublished global object.

## Replay

675 independent pre-pivot comparisons via the ghost recurrence. Modulo p^K is sufficient for earlier coordinates because p^(i−j)-th powering gains at least i−j digits before the current division.

```js
const mod=(a,m)=>(a%m+m)%m;
function pow(a,n,m){let z=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function v(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){n++;a/=p}return n}
function pivots(p,a,K){
 const m=p**BigInt(K),x=[];for(let j=0;j<=a;j++){
  const q=p**BigInt(j),Q=q*m;let t=p**BigInt(a);
  for(let i=0;i<j;i++)t-=p**BigInt(i)*pow(x[i],p**BigInt(j-i),Q);
  t=mod(t,Q);if(t%q)throw Error('nonintegral');x.push(t/q)
 }return x;
}
let count=0;
for(const p of [2n,3n,5n,7n,11n])for(let a=1;a<=15;a++){
 const K=Number(p)*180+30,A=pivots(p,a,K),B=pivots(p,a+1,K);
 for(let d=0;d<=a;d++){
  const D=p**BigInt(d),u=A[a-d]/D,w=B[a+1-d]/D;
  const expected=(Number(p)-1)*((a+1)*(a+2)-d*(d+1))/2+a-d;
  if(v(w-u,p)!==expected)throw Error([a,d,p,v(w-u,p),expected]);count++;
 }
}
if(count!==675)throw Error(count);
```
