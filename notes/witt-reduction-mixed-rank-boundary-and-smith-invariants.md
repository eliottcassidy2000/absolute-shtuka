# The mixed rank at a Witt reduction is an exact torsion boundary

The [finite-field tower correction](frobenius-quantile-tower-defect-and-one-mixed-rank.md) asks whether the comparison maps carry the mixed rank. The first integral benchmark already shows what to transport. It applies to actual submodules over truncated unramified Witt rings and does not identify the unknown global geometry or all of the Project 11 reductions.

## Reduction versus a named intersection

Let M be a module, I a submodule, and A,B submodules of M. Bars denote images in M/I. There is a canonical isomorphism
```
(bar A ∩ bar B) / bar(A∩B)  ≅  ((A+B)∩I) / ((A∩I)+(B∩I)).
```
Keep the *same residue vector* on both sides. Lift it to a∈A,b∈B and take a−b. This lies in (A+B)∩I, and changing either lift changes it only by the denominator on the right; conversely write any numerator as a−b. The kernel is exactly the image of A∩B: if a−b splits as a₀−b₀ with a₀∈A∩I,b₀∈B∩I, then a−a₀=b−b₀ is a common lift. This proves the isomorphism, not just equality of counts. It is the distributivity defect `(I∩(A+B))/((I∩A)+(I∩B))` in the same sense as the finite-field tower formula, but now queried at the reduction kernel I itself.

## Complete Smith readout for saturated inputs

Let O be an unramified integer ring (the argument needs only a DVR), M=O^d, I=p^j M. Suppose A,B are saturated: each individual quotient is torsion-free, so A∩I=p^j A and similarly for B. Write S=A+B. Then the right side is (S∩p^j M)/p^j S, naturally isomorphic to (M/S)[p^j] by dividing representatives in S∩p^j M by p^j. In particular if M/S has nonzero finite Smith exponents e_i then
```
b_j = length of the discrepancy at precision j = sum_i min(e_i,j).
b_j − b_(j−1) = number of e_i at least j.
```
Thus the entire sequence of missing ranks recovers the nontrivial Smith exponents exactly. Over a DVR a single residue-level query detects whether S was saturated, but only the full filtration prices its unsaturated directions. No hypothesis about an archimedean norm is needed here.

## A two-chart Frobenius witness at every depth

Take O=W(F₄), ω²+ω+1=0 with Frobenius σ(ω)=ω². In O² mark
```
A=O(1,2^e ω),   B=σA=O(1,2^e ω²),   e≥1.
```
The difference ω−ω² is a unit. These are individually saturated; their sum has elementary divisors 1 and 2^e, and their integral intersection is zero. Nevertheless their reductions intersect at precision j in a module of length min(e,j). In coordinates its low component consists of x divisible by 2^max(j−e,0); for those x the second component vanishes. Any desired e produces identical residue-field lines and an arbitrarily long indistinguishable initial precision range e versus e+1.

The finite submodule lattice uses composition length as a modular mass, so the two-chart quantile of the previous construction is the join for threshold at most 1/2, and the meet thereafter. Reduction always commutes with the join. On the meet half of that flag, the discrepancy between reducing the integral output and computing the output after reduction is exactly the module above. The defect is not an artifact of divided averaging in characteristic 2. In an unramified finite Galois extension of truncated Witt rings the conjugate-basis matrix is invertible, as seen on residue fields. For a Galois-stable submodule, the coefficients of a vector in a base-ring expansion are linear combinations over the extension of the conjugates of that vector, so they stay in the submodule and give actual smaller-ring descent.

This is the integral analogue of keeping a named lift on both sides of a binary comparison. Passing the special-fiber test, even on two saturated inputs, does not certify the mixed integral direction. The mixed quotient gives its exact cost before asking whether a global height inequality controls it.

## Exhaustive first two digits

Use R=(Z/4)[ω]/(ω²+ω+1), M=R². Enumerate all 33 submodules and all 1,089 ordered pairs. The discrepancy in passing to F₄ is zero on 1,029 pairs and length one on 60. The replay checks both expressions for the discrepancy. The index e=1 witness is represented by the two generating vectors with encoded addresses 129 and 161.
```js
const norm=x=>x&3;
const add=(u,v)=>norm((u&3)+(v&3))|(norm((u>>2)+(v>>2))<<2);
const neg=u=>norm(-(u&3))|(norm(-(u>>2))<<2);
const mul=(u,v)=>{let a=u&3,b=u>>2,c=v&3,d=v>>2;return norm(a*c-b*d)|(norm(a*d+b*c-b*d)<<2)};
const veAdd=(u,v)=>add(u&15,v&15)|(add(u>>4,v>>4)<<4);
const veMul=(a,u)=>mul(a,u&15)|(mul(a,u>>4)<<4);
const bits=Array.from({length:256},(_,i)=>1n<<BigInt(i));
const spans=new Map(), line=Array.from({length:256},(_,u)=>[...new Set(Array.from({length:16},(_,a)=>veMul(a,u)))]);
for(let i=0;i<256;i++)for(let j=i;j<256;j++){
 let M=0n;
 for(const x of line[i])for(const y of line[j])M|=bits[veAdd(x,y)];
 if(!spans.has(M))spans.set(M,[i,j]);
}
const mods=[...spans.keys()];
function count(M){let n=0;while(M){n++;M&=M-1n}return n}
const len=M=>Math.log2(count(M))/2;
const el=new Map(mods.map(M=>[M,Array.from({length:256},(_,i)=>i).filter(i=>M&bits[i])]));
const sum=(A,B)=>{let M=0n;for(const i of el.get(A))for(const j of el.get(B))M|=bits[veAdd(i,j)];return M};
const mask=0x55,red=i=>(i&1)|((i>>1)&2)|((i>>2)&4)|((i>>3)&8);
const low=new Map(mods.map(M=>[M,el.get(M).reduce((a,i)=>a|(1<<red(i)),0)]));
const I=Array.from({length:256},(_,i)=>i).filter(i=>!(i&mask)).reduce((a,i)=>a|bits[i],0n);
const cnt=x=>{let c=0;while(x){c++;x&=x-1}return c};
let hist={};
for(const A of mods)for(const B of mods){
 const l=Math.log2(cnt(low.get(A)&low.get(B))/cnt(low.get(A&B)))/2;
 const r=len(sum(A,B)&I)-len(sum(A&I,B&I));
 if(l!==r)throw Error('boundary');
 hist[l]=(hist[l]??0)+1;
}
const a=1+8*16,b=1+mul(2,15)*16; // omega=4, omega^2=-1-omega=15
let A=el.get(mods.find(M=>M&bits[a]&&len(M)===2)),B=el.get(mods.find(M=>M&bits[b]&&len(M)===2));
if(!A||!B)throw Error("witness");
if(mods.length!==33||hist[0]!==1029||hist[1]!==60)throw Error('pair census');
console.log({n:mods.length,hist,a,b});

```
