# Nonnested shared-shift grids have private Fourier bands

The [arbitrary-phase dyadic bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/14c0237c64a6f981c3e2b2e3ee3a0d713116d023/sources/project-zeros-arbitrary-phase-dyadic-gram-robust-conditioning.md) uses nested frequency bands. For **any** finite set of distinct integer widths S, use bands indexed by the exact gcd of a frequency and the common period. This gives offset-uniform bounds even when no divisibility ladder orders the bank.

- If S is a **divisibility antichain** (no selected width divides another), the normalized Gram minimum is at least ∏_(p|lcm S)(1−p⁻²), hence at least **6/π²**, independent of the widths and all relative offsets.
- If all widths have prime factors in a fixed finite set P, put E=∏_(p∈P)(1−p⁻¹)⁻¹. When E<2, the normalized Gram minimum is at least ∏_(p∈P)(1−p⁻²)·(2−E)², independent of how many widths are present. In particular arbitrary nonnested banks of **3-and-5 smooth widths** have Gram minimum at least **1/75**, for every offset choice. Their maximum eigenvalue is at most 3, so this is also a uniform condition-number bound.

These are sufficient estimates, not sharp constants or a general criterion for arbitrary relative marks. The [mixed-grid angular criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/099afd17710335716b62ad6835cadd8c459f6094/sources/project-zeros-mixed-grid-rounding-gram-angular-criterion.md) instead handles aligned grids with an exact uniform criterion using odd layers.

## Isolate the primitive part of each selected grid

Measure the shared uniform shift modulo N=lcm(S), rescaling by the common unit. The centered, variance-one rounding error f_v for width v has Fourier frequency indices (N/v)j for nonzero integers j, with absolute coefficients proportional to 1/|j| independent of all offsets. Floor and nearest error functions differ only by a phase and, before centering, their mean. For each selected width n project onto the band of integer frequencies k with gcd(k,N)=N/n. These bands are orthogonal for distinct n. The error f_v has no component in band n unless **n divides v**: (N/v) must divide N/n. If n|v, the harmonic indices j contributing there are (v/n)m for gcd(m,n)=1. Their squared norm follows by summing 1/m² over that coprime subset:
```
||P_n f_v|| = (n/v) sqrt(product_{p|n}(1−p^(-2)))   if n|v.
```

If S is an antichain only f_n contributes to its own band, proving the first bound. In general let a_n=|c_n| for coefficients c_n and let T be the nonnegative divisibility matrix T[n,v]=n/v when n|v and n<v, zero otherwise. The reverse triangle inequality on each band gives
```
||sum c_v f_v||² >= (min_n prod_{p|n}(1−p⁻²)) ||(a−Ta)_+||².
```
Since a≤(a−Ta)_++Ta, a norm bound ||T||<1 gives ||(a−Ta)_+||≥(1−||T||)||a||. If the prime support lies in P, both row and column sums of T are bounded by E−1: in each row or column each strict ratio occurs at most once, and their reciprocal sum is at most the prime-product geometric series without its unit term. This proves the second bound. The absolute two-grid covariance is at most gcd(n,v)²/(nv), by the [phase-dependent Bernoulli formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md). Summing this majorant in prime-exponent differences gives upper bound ∏_(p∈P)(p+1)/(p−1), which is 3 for P={3,5}.

The [rooted residue-tree precision](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) prompts keeping an exact divisibility depth rather than a pooled support; [pure dyadic marks](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) distinguish arithmetic layers from covariance; the [shared-height minor test](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) motivates bounding one common array instead of separate pair optima. The shared input law is still an assumption: [w559687 in Lean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L58) compares two maps of one object but does not identify that object across different primes.

## Integer check at quarter-unit offsets

The code checks 768 exact shifted Gram bounds by a positive-pivot test after clearing denominators. These examples check arithmetic and signs, not the arbitrary-offset proof.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(a,b)=>(a%b+b)%b;
function positive(A){
 let old=1n;
 for(let j=0;j<A.length;j++){
  const p=A[j][j];if(p<=0n)throw Error("nonpositive pivot");
  for(let a=j+1;a<A.length;a++)for(let b=j+1;b<A.length;b++){
   const t=A[a][b]*p-A[a][j]*A[j][b];
   if(t%old)throw Error("Bareiss divisibility");A[a][b]=t/old;
  }
  old=p;
 }
}
const cases=[[[1,3,5,9,15,25,27,45,75,125],1,75],[[6,10,15],16,25],[[12,20,28,30,42,70,105],3072,4900]];
let count=0;
for(const [W,num,den] of cases){
 for(let k=0;k<256;k++){
  const T=W.map((_,i)=>((k*53+i*41+i*k*13)^(k>>> (i%8)))%39-19);
  const A=W.map((u,i)=>W.map((v,j)=>{
   const g=gcd(u,v),r=mod(T[j]-T[i]+2*(u-v),4*g);
   return BigInt(den*(8*g*g-12*r*g+3*r*r)-(i===j?8*num*u*u:0));
  }));
  positive(A);count++;
 }
}
if(count!==768)throw Error("coverage");

```
