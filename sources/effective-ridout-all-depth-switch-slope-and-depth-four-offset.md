# The strict boundary sets the Witt prime switch slope at every depth

This extends the [exact depth-three switch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md) for the dimension gate in the [original integer chart](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M35427.lean#L10-L88). Compare the independent [midpoint nonattainment law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/935d5126b022c3bfeaaeb9af26b976ed270c2808/sources/effective-ridout-midpoint-prime-infinity-all-depths.md). The geometric comparison is not part of this result. The uniform first-order expansion was also obtained independently in [the concurrent all-prime phase diagram](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md), which classifies every odd-prime phase. The new finite-size result here is the depth-four offset, via the coarse carry average. The [near-midpoint escape of the minimizing prime](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b6e86699c8b285158b72adc5dc905d63f8963ff/sources/effective-ridout-near-midpoint-worst-prime-escapes.md) concerns a separate asymptotic regime.

At depth d≥3 put m=d−1, L=p^m, S_p=Σ_(i=0)^m p^(−i), and α=ν/e. Write A_p for the exact-total count and R_p for strict first-slot weight <ν. Let F_d be the Beta(d,d) cumulative distribution. Uniformly over integer bases p≥2, for α in a fixed compact subset of (0,1/2],
```
R_p/A_p = F_d(α) + F'_d(α)/(2e) · [S_p(1−2α) − 1/L] + O_d(e^−2).
```
The implied constant may also depend on the compact set. The strict-boundary term −1/L is essential. Define
```
δ_d = (2^(−m)−3^(−m))/(S_2−S_3),    λ_d = 2/(1−δ_d).
```
On any compact range of e/ν in [2,∞), prime 2 is uniquely worst above e=λ_d ν+O(1), and 3 beats 2 below e=λ_d ν−O(1). This does not identify the worst odd prime below the line. The first slopes are λ_3=11/3 and λ_4=85/33. For d≥3 they strictly decrease to 2: each increment Δ_i=2^(−i)−3^(−i) is positive, and Δ_(i+1)<Δ_i for i≥1.

**Depth four: eventual exact threshold on every fixed compact range of e/ν.** For all sufficiently large ν, prime 2 is uniquely worst within that range exactly when
```
e > 85ν/33 + 1855939/2139280.
```
The first degree is ceil(85ν/33) for residues 7,14,21,28 mod 33 and one later otherwise. The statement is eventual, not an exact finite-cutoff theorem or a claim uniform in depth.

## Proof of the uniform expansion

As in the [exact carry bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3122bdeaac69a30b5a88fbeadbe751a075e978d2/sources/effective-ridout-witt-carry-exact-dimension-gate.md), split exponents by the period L/p^i. Condition the two remainder lists on their weighted residues summing to zero mod L. The residue in each slot is uniform because the weight-one remainder is uniform mod L; moreover each slot still has its original marginal distribution, since the other can match each residue with the same multiplicity. If C,D are the coarse remainder quotients and κ is the cross carry then
```
E[C]=E[D]=(d−S_p−1+1/L)/2,   E[κ]=1−1/L.
```
Indeed the expected normalized remainder sum before taking its floor is (d−S_p)/2; its fractional part has mean (1−1/L)/2. Conditional on a carry group, the product at coarse first-slot index u is binom(u−C+m,m) binom(e−κ−u−D+m,m) on its feasible interval. All three carry variables are bounded in terms of d alone. The first two homogeneous degrees, after averaging and multiplying by (m!)², equal those of
```
(u+a)^m (e−u+b)^m,
a=(S_p+1−1/L)/2,   b=(S_p−1+1/L)/2.
```
The total error after summing over O(e) indices is O_d(e^(2m−1)), uniformly in p. Extending from feasible endpoints to u=0 and e costs O_d(e^m), also covered. The analogous statement for R uses 0≤u<ν. By the first endpoint correction for the sum of a polynomial (or the trapezoid rule with its second-derivative bound), R equals the integral with upper endpoint shifted from ν to ν−1/2, up to the same error. Lower endpoints cost O_d(e^m), so after x=u+a the full denominator is the beta integral on [0,e+S_p], and the numerator ends at ν+a−1/2. Expand their ratio to obtain the formula.

To compare 2 with any p≥3, the first-order sign is that of 1−2α−Δ_m(p)/Σ_(i=1)^m Δ_i(p), where Δ_i(p)=2^(−i)−p^(−i). This last ratio is maximal at p=3 since for each i<m the ratio (1−x^m)/(1−x^i) is increasing in x=2/p. One proof rewrites it as the ratio of the sums of the first m and first i powers of x, which increases by pairing each term of the tail with each term of the initial segment in the derivative. The gap between its values at 3 and 5 is strictly positive. The factor S_2−S_p is bounded away from zero, as is F'_d on the compact range. Thus away from a fixed-width band the sign is already decided, and *within* that band only 3 can threaten 2 for large ν.

## Exact offset at depth four

In the band set ν=33t+r, e=85t+c. The unnormalized comparison Δ=A_3R_2−A_2R_3 is a joint polynomial of degree ≤14 once ν is above the bounded carry indices and e≥2ν. The carry formula gives this via Vandermonde for A and a sum of products of two degree-three binomials for R. Its degree-14 piece cancels identically by the common beta limit. Its degree-13 piece vanishes at (e,ν)=(85,33) by the first-order formula; in the degree-12 term it therefore contributes linearly in (c,r) and vanishes on displacements parallel to (85,33) by homogeneity. The degree-12 piece itself adds only a constant. Hence the coefficient of t^12 is B(c−85r/33−1855939/2139280), B>0, as verified by the two evaluations (r,c)=(0,0),(0,1) below. No integer (c,r) gives equality (33·1855939 is not divisible by 2139280). Only finitely many (c,r) need attention in the bounded band, so the leading sign eventually decides them all. Outside the band the uniform expansion already decides, proving the claimed threshold on compact ranges.

## Archive crosswalk

- [Kotzig reflection residues](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/kotzig_patterned_starter_residue_rewire_kempe_first_loss_20261211.md): separate the uniform marginal from the coupled remainder before collapsing the observation. Here the other slot exactly matches every residue with equal multiplicity; a single slot does not give κ.
- [Hodge leading K-theory lattice](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/hodge_brauer_k_lattice_factorial_defect_20261210.md): the leading object can obscure the first place the integral data differ. Here the obstruction is an endpoint term, not Brauer torsion.
- [Seven-point pencil and converse](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/seven_point_pencil_fano_and_converse_gluck_20261021.md): exact finite-field Gram coordinates suggested retaining the base before normalizing. A common continuous density here is not a common discrete count. The [height-volume card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) likewise motivates comparing only after conditioning.
- [The archived 5/6/7 split](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/hidden_compositions_5_6_7_eleven_20261113/README.md) has a first-order curvature test and a boundary regime. It does not transfer its finite group cutoff to the exact integer shift here.

## Replay (Node.js, exact integers)

```js
function bank(p,d){let f=new Map([["0,0,0",1n]]), a=[1n];for(let h=0;h<d-1;h++){const b=Array(a.length+p-1).fill(0n); let s=0n; for(let u=0;u<b.length;u++){s+=(a[u]??0n)-(a[u-p]??0n);b[u]=s;}a=b; const g=new Map();for(const [key,m] of f){const [x,y,z]=key.split(",").map(Number);for(let u=0;u<a.length;u++)for(let v=(p-(x+y+z+u)%p)%p;v<a.length;v+=p){const l=(x+u)%p,k=(y+v)%p;const t=[Math.floor((x+u)/p),Math.floor((y+v)/p),(l+k+z)/p].join(",");g.set(t,(g.get(t)??0n)+m*a[u]*a[v]);}}f=g;}return [...f].map(([s,w])=>[...s.split(",").map(BigInt),w]);}
function choose(a,k){let b=1n;for(let i=1n;i<=BigInt(k);i++)b=b*(a-i+1n)/i;return a<BigInt(k)?0n:b;}
function count(d,e,v,K){e=BigInt(e);v=BigInt(v);let A=0n,R=0n,m=BigInt(d-1);
for(const [C,D,k,w] of K){A+=w*choose(e-k-C-D+2n*m+1n,2*d-1);const B=v-C;if(B<=0n)continue; const q=Array.from({length:Math.min(2*d-1,Number(B))},(_,i)=>{let j=BigInt(i);return choose(j+m,d-1)*choose(e-k-C-D-j+m,d-1);});for(let i=0;q.length;i++){R+=w*q[0]*choose(B,i+1); for(let j=0;j+1<q.length;j++)q[j]=q[j+1]-q[j];q.pop();}}return [A,R];}
function differences(r,c,K,J){
 let z=Array.from({length:15},(_,i)=>{const t=i+1,v=33*t+r,e=85*t+c;
 const [a,R]=count(4,e,v,K),[b,S]=count(4,e,v,J);return b*R-a*S;});
 const all=[]; while(z.length){all.push(z[0]); z=z.slice(1).map((w,i)=>w-z[i]);}return all;
}
const K=bank(2,4),J=bank(3,4);
const f=(r,c)=>{const D=differences(r,c,K,J);if(D[14]||D[13])throw Error("degree");return D[12];};
const a=f(0,0),b=f(0,1)-a;
if(b<=0n||a*2139280n+b*1855939n!==0n)throw Error("intercept");
const earlier=[];
for(let r=0;r<33;r++){
 const c=Math.ceil(85*r/33), predicted=BigInt(33*c-85*r)*2139280n-33n*1855939n;
 if(f(r,c)*33n*2139280n!==b*predicted)throw Error("offset");
 if(predicted>0n)earlier.push(r);
}
console.log(earlier); // [7, 14, 21, 28]
```
