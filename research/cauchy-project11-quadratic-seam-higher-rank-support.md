# Higher-rank support weights of three quadratic Witt seams

[Euclid's two-bit support calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/58835828c4a89cb587ce3d9ad05113f22b2de7a9/abstract-concepts/witt-quadratic-seam-two-bit-joint-support.md) extends to any prescribed output rank by keeping the **kernel subspace** of each coefficient block. For images spanning three or four binary dimensions, the exact minimum number of edited quotient squares is as follows. Parentheses count ordered minimizing coordinate patches.

| Clock | Rank 3 | Rank 4 |
|--|--:|--:|
| 7 | 49 (504) | 77 (846720) |
| 9 | 228 (3528) | 255 (60480) |
| 11 | 924 (78120) | 990 (1874880) |
| 15 | 13440 (7560) | 14400 (60480) |

These are Boolean degree-(m+1) seam-only patches, not costs for a whole repair. For clock 9 the rank-three minimum 228 is above (7/4)·120=210; even the rank-two result alone does not give the exact rank-three answer.

## Kernel-subspace recurrence

Let the output be F₂^k and identify a character with a dual vector l. On a quadratic block of coefficient dimension b each ordered family of coefficients determines a linear map from the dual output space into F₂^b. If the kernel is K of codimension d, the number of maps with this kernel is

    Π_(i=0)^(d−1) (2^b−2^i).

This follows by choosing independent images for a basis of the quotient by K, and includes zero weight when d>b. Each character in K has block bias factor 1; every other character has the signed scalar active-block factor from the [scalar enumerator](https://github.com/eliottcassidy2000/abstract-structures/blob/a65e33282c0070cb1c6886ad3c15d156d16ceac2/abstract-concepts/witt-composite-clock-quadratic-seam-enumerator.md). Multiply the character factors across blocks and start each at Q=2^(m−1). For seam constant c multiply each resulting bias T_l by (−1)^(l·c). Fourier inversion gives the punctured support Q−2^(−k)Σ_l(−1)^(l·c)T_l−1[c≠0]; the sum includes l=0.

The characters with signed bias Q are exactly the ones vanishing on the punctured seam. The reverse implication uses the fact that a degree-two function cannot be supported only at the origin in dimension ≥6. Thus for each fixed c and vanishing subspace store only the cheapest seam and its multiplicity. Combine three such entries with constants c,d,c+d and intersect the three vanishing subspaces. Keep only trivial intersection, equivalent to full image span. Counts multiply within choices and add across ties. The recurrence reproduces Euclid's rank-one and rank-two distances and the rank-two counts before computing the new columns.

```js
function run(k,blocks){
 const q=1<<k, parity=x=>x?1^parity(x&(x-1)):0;
 const subspaces=[];
 for(let s=1;s<1<<q;s+=2){
  const a=Array.from({length:q},(_,i)=>i).filter(i=>s>>i&1);
  if(a.every(x=>a.every(y=>s>>(x^y)&1))) subspaces.push([s,k-Math.log2(a.length)]);
 }
 const Q=1<<blocks.reduce((s,x)=>s+x[0],0);
 const local=Array.from({length:q},()=>new Map());
 function put(m,key,c,w){
  const z=m.get(key);
  if(!z||z[0]>c)m.set(key,[c,w]);else if(z[0]===c)z[1]+=w;
 }
 function rec(i,b,w){
  if(i===blocks.length){
   for(let c=0;c<q;c++){
    let sum=0,h=0;
    for(let l=0;l<q;l++){
     const t=parity(c&l)?-b[l]:b[l]; sum+=t; if(t===Q)h|=1<<l;
    }
    put(local[c],h,Q-sum/q-+(c!==0),w);
   }
   return;
  }
  const [r,e,M]=blocks[i];
  for(const [s,d] of subspaces){
   if(2**d>M)continue;
   let z=1n;for(let j=0;j<d;j++)z*=BigInt(M-(1<<j));
   rec(i+1,b.map((x,l)=>s>>l&1?x:x*e/(1<<(r/2))),w*z);
  }
 }
 rec(0,Array(q).fill(Q),1n);
 const ans=new Map();
 for(let c=0;c<q;c++)for(let d=0;d<q;d++)
  for(const [h,[a,w]] of local[c])for(const [g,[b,v]] of local[d])
   for(const [f,[e,u]] of local[c^d])
    if((h&g&f)===1)put(ans,0,a+b+e,w*v*u);
 return ans.get(0);
}
for(const [m,B] of [[7,[[6,1,8]]],[9,[[2,-1,2],[6,-1,8]]],
 [11,[[10,-1,32]]],[15,[[2,-1,2],[4,-1,4],[8,1,16]]]])
 console.log(m,[1,2,3,4].map(k=>run(k,B).map(String)));
```

## Archived parallels

- [Plane pass](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/01-canon/theorems/THM-968-t5-plane-pass.md): a kernel discards coordinates but retains which linear tests vanish. The retained subspace, not only its dimension, is crucial when intersecting three seam reports.
- [Hexagonal bounded ledger](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/research/erh-three-bounded-ledger-integer-packing-hexagonal-constant.md): multiplying local budgets requires a common lattice frame. Here all three seam kernels are intersected in the same dual output frame.
- [Markoff weighted flags](https://github.com/eliottcassidy2000/math/blob/11f1d0ad790a308ef97f048ea17b17356d734e4b/research/markoff-weighted-flags-hypergraph-transversal-decoder.md): keep named support incidence rather than totals; here observing only rank or only scalar support would miss the higher-rank surcharge.
