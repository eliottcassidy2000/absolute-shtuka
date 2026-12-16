# First fiber census for complex Frobenius trace boxes

Extend the [complex cyclotomic box rank theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9c76aa2a883c7acd3d5f12b5b53bfd7f5722716/sources/heraclitus_artin_complex_trace_orbit_erasure_product_threshold_20261216.md) from a minimum rank to the exact number and sizes of its ambiguous fibers. Notably, **one binary and one ternary prime-power axis can produce binary and three-way fibers at the very same first rank**. This is not a global Artin or absolute shtuka realization, nor an arbitrary-erasure claim.

## Census rules

Let the erased Fourier conductors have prime exponents in a Cartesian product of sets H_p. Write h=max H_p on each axis and work first modulo p^h, removing the forced repetitions from the ambient order. A complete axis has H_p={0,…,h}; all other axes are incomplete. Write s for the number of incomplete axes, T for the product of p^h over complete axes, and g_p for the largest absent level in [0,h_p] on an incomplete axis. Rank is retained, so some H_p omits 0 and s≥1. At the first ambiguous rank each complete axis contributes a fixed address, chosen in T ways overall.

For an incomplete axis, the ordinary pair count is
```
C_p = p^g binom(p^(h−g),2).
```
There is also a special dyadic possibility: if H_2 has exactly one absent level t and t>0, define
```
J = 2^(2h−t−1).
```
Here J counts pairs whose difference has valuation t−1. If there is no such dyadic axis set J=0.

* **s=1.** At its incomplete axis p, there are T·p^g ambiguous fibers of size p^(h−g).
* **s≥2.** The ordinary boxes give T·∏ C_p distinct binary fibers.
* **s=2 and J>0.** In addition to the ordinary binary fibers, there are T·J·q^g_q fibers of size q^(h_q−g_q), with q the other incomplete prime.
* **s≥3 and J>0.** All special fibers are binary, and add T·J·∏_(p≠2, incomplete) C_p fibers.

At m=24 with H_2={0,2}, H_3={1}, the first rank is 4. There are **six binary fibers and four three-way fibers**. The latter use a dyadic sum, not an ordinary signed difference. For comparison, erasing only the primitive conductor at m=30 gives 30 binary fibers at rank 4.

## Why the census is exact

At equality in the support proof, an incomplete axis has exactly two coordinates in the projection of the nonzero support; a complete axis has exactly one. Indeed each nonzero slice perpendicular to that axis itself has at least the product support minimum on the other axes. The same bound holds with each axis taken first. Their product equals the attained support size, so the support is the entire coordinate box and all nonzero entries are ±1. There is no common summand: the positive and negative masses already use up the first rank.

On a pair of coordinates a,b, the minus sign removes every Fourier level ≤v_p(a−b), giving the C_p choices. The plus sign could remove a whole level only when the local phase quotient equals −1; this forces p=2, that level to be v_2(a−b)+1, and it cannot remove any other level. That gives J choices, and on such a pair the sign rule is uniquely determined (a minus pair instead has valuation at least t). Thus the entire sign pattern is the tensor product of its line signs, up to a global sign.

For s=1, the single incomplete axis necessarily omits level 0, so only minus pairs are possible. Candidates are spikes in a class mod p^g, yielding the stated cliques. For an ordinary box with s≥2, a single spectrum projects to both coordinates on every incomplete axis, hence determines the box and identifies its complementary spectrum. It cannot also be a special box spectrum. When the dyadic sign is plus and s≥3, at least two other axes still alternate, so the same determination holds. The support is independent of the dyadic bit; in contrast an ordinary half changes over that bit. When the dyadic sign is plus and s=2, the two dyadic addresses are visible but the other coordinate is a spike. All spikes in its class mod q^g_q collide, and no others do. Forced repetitions multiply the rank and leave this counting argument unchanged.

## Exact replay

For each named conductor d, reduce the characteristic power trace polynomial modulo the monic cyclotomic polynomial Φ_d. Thus the following census is over exact integers and counts entire fibers, not just pairs.

```js
function census(m, H, R, want){
 function ord(n,p){let j=0;while(n%p===0){n/=p;j++}return j}
 const D=Array.from({length:m},(_,i)=>i+1).filter(i=>m%i===0), phi={};
 for(const d of D){
  let a=Array(d+1).fill(0);a[0]=-1;a[d]=1;
  for(const e of D.filter(e=>e<d&&d%e===0)){
   const b=phi[e],q=Array(a.length-b.length+1).fill(0);
   for(let i=q.length-1;i>=0;i--){q[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=q[i]*b[j]}
   if(a.some(Boolean))throw Error("not exact");a=q;
  }phi[d]=a;
 }
 const V=Array.from({length:m},(_,x)=>D.filter(d=>!H.every(([p,S])=>S.includes(ord(d,p)))).flatMap(d=>{
  const b=phi[d],a=Array(Math.max(x%d+1,b.length-1)).fill(0);a[x%d]=1;
  for(let i=a.length-1;i>=b.length-1;i--){let z=a[i];for(let j=0;j<b.length;j++)a[i-b.length+1+j]-=z*b[j]}
  return a.slice(0,b.length-1);
 }));
 for(let r=1;r<=R;r++){
  const A=new Map(),v=Array(V[0].length).fill(0);
  function dfs(x,k){
   if(!k){const s=v.join();A.set(s,1+(A.get(s)??0));return}
   for(let j=x;j<m;j++){for(let i=0;i<v.length;i++)v[i]+=V[j][i];dfs(j,k-1);for(let i=0;i<v.length;i++)v[i]-=V[j][i]}
  }
  dfs(0,r);const sizes={};for(const n of A.values())if(n>1)sizes[n]=(sizes[n]??0)+1;
  if(JSON.stringify(sizes)!==JSON.stringify(r===R?want:{}))throw Error(JSON.stringify({m,r,sizes,want}));
 }
}
census(12,[[2,[2]],[3,[1]]],2,{2:6});
census(18,[[2,[1]],[3,[2]]],2,{2:9});
census(12,[[2,[0,2]],[3,[0,1]]],1,{2:6});
census(12,[[2,[0,1,2]],[3,[1]]],1,{3:4});
census(24,[[2,[0,2]],[3,[1]]],4,{2:6,3:4});
census(30,[[2,[1]],[3,[1]],[5,[1]]],4,{2:30});
```

## Exact order at the same first rank

Requiring order exactly m means that for every ambient prime p, some exponent in the spectrum is nonzero modulo p. A full repetition in an axis of reduced height zero always supplies this. For other axes, the reduced supports decide:

* A complete axis of positive height keeps only φ(p^h) spike addresses.
* An axis where a spectrum sees both endpoints keeps pairs with at least one endpoint prime to p. For ordinary pairs with g>0 this replaces p^g by φ(p^g) in C_p. With g=0, subtract binom(p^(h−1),2) from C_p. A special dyadic pair keeps all J choices if t=1, and J/2 if t>1.
* On a varying spike axis (s=1, or the odd axis in the s=2 special case), if g>0 keep φ(p^g) classes of the original size. If g=0 keep its single class with size reduced to φ(p^h). A resulting singleton no longer counts as ambiguous.

These rules are independent under CRT. In the order-24 example, **the six binary fibers shrink to three, and the four triples each shrink to a pair**. The exact-order census is therefore seven binary fibers at rank 4, with no triples. Among all boxes the only case with no pair left at the first rank is s=1 on the 2-axis with H_2={1}. Its original clique has two spikes and only one is prime to 2. One common primitive eigenvalue raises the rank by one and restores exact order, so this surcharge is sharp.

Exact-order replay (same cyclotomic computations, now also requiring the exponent gcd with m to be 1):

```js
function census(m, H, R, want, exact=false){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 function ord(n,p){let j=0;while(n%p===0){n/=p;j++}return j}
 const D=Array.from({length:m},(_,i)=>i+1).filter(i=>m%i===0), phi={};
 for(const d of D){
  let a=Array(d+1).fill(0);a[0]=-1;a[d]=1;
  for(const e of D.filter(e=>e<d&&d%e===0)){
   const b=phi[e],q=Array(a.length-b.length+1).fill(0);
   for(let i=q.length-1;i>=0;i--){q[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=q[i]*b[j]}
   if(a.some(Boolean))throw Error("not exact");a=q;
  }phi[d]=a;
 }
 const V=Array.from({length:m},(_,x)=>D.filter(d=>!H.every(([p,S])=>S.includes(ord(d,p)))).flatMap(d=>{
  const b=phi[d],a=Array(Math.max(x%d+1,b.length-1)).fill(0);a[x%d]=1;
  for(let i=a.length-1;i>=b.length-1;i--){let z=a[i];for(let j=0;j<b.length;j++)a[i-b.length+1+j]-=z*b[j]}
  return a.slice(0,b.length-1);
 }));
 for(let r=1;r<=R;r++){
  const A=new Map(),v=Array(V[0].length).fill(0);
  function dfs(x,k,g){
   if(!k){if(exact&&g!==1)return;const s=v.join();A.set(s,1+(A.get(s)??0));return}
   for(let j=x;j<m;j++){for(let i=0;i<v.length;i++)v[i]+=V[j][i];dfs(j,k-1,gcd(g,j));for(let i=0;i<v.length;i++)v[i]-=V[j][i]}
  }
  dfs(0,r,m);const sizes={};for(const n of A.values())if(n>1)sizes[n]=(sizes[n]??0)+1;
  if(JSON.stringify(sizes)!==JSON.stringify(r===R?want:{}))throw Error(JSON.stringify({m,r,sizes,want}));
 }
}

census(12,[[2,[2]],[3,[1]]],2,{2:3},true);
census(18,[[2,[1]],[3,[2]]],2,{2:6},true);
census(12,[[2,[0,2]],[3,[0,1]]],1,{2:2},true);
census(12,[[2,[0,1,2]],[3,[1]]],1,{2:2},true);
census(24,[[2,[0,2]],[3,[1]]],4,{2:7},true);
census(30,[[2,[1]],[3,[1]],[5,[1]]],4,{2:30},true);

```
