# Choosing a rank-one substitute costs more if its small bank is pinned

Answer the scalar-reader question for [the last-lift rank-metric bank](https://github.com/eliottcassidy2000/abstract-structures/blob/43e748643aafee1b0f39434d8b9849d9e0671b45/abstract-concepts/last-lift-rank-cover-two-by-two.md) and [the ternary/quaternary covering comparison](https://github.com/eliottcassidy2000/math/blob/651f8bac139c07b89ce6bfe8efc0bf1e2c247d23/research/ramanujan_project11_two_by_two_rank_cover_ternary_quaternary.md). The target is an unknown 2-by-2 graph matrix X in one fixed old pivot prefix. Return a center C with rank(X−C)≤1. The output need not identify X. Take this observer at the marked precision only.

If the center may be chosen anywhere in M₂(F_q), the price is **two scalar reads**: read the first column and use it as the first column of C, with second column zero. No single linear read works. A one-read fiber is an affine hyperplane; if it could all choose C, its translate by −C would consist entirely of singular matrices. By invertible row and column changes, any affine hyperplane normal can be reduced to the equation X_11=c or trace(X)=c. For the first use an invertible off-diagonal matrix with its prescribed corner, and for the second use [[0,1],[1,c]]. This works in every finite field.

If the output must come from a **given minimum three-center binary cover**, the sharp comparison is different:
```
pairwise ranks of centers   covers   adaptive named entries  adaptive linear   fixed linear
111                         32              3                       3                4
111                         64              4                       3                4
122                         64              3                       3                4
122                         80              4                       3                4
```
So arbitrary adaptive linear combinations always save one read, but named entries save it for only 96 of the 240 banks. The pairwise-rank type alone does not fix that entry-read cost; it also depends on the marked coordinate frame. Fixed linear forms do not save it on either. These are selection costs for a supplied bank, separate from how small that bank can be.

## Why three fixed linear reads never suffice

If a fixed bank has rank at most three, its query fibers contain the pairs in some direction v≠0. Suppose the righthand output assigned a center to every such pair. Over F₂, let Q(X)=det X and let B(X,v)=Q(X+v)−Q(X)−Q(v) be its polar form. For a pair {X,X+v} to be covered by C, the two determinants of its differences from C must both vanish, so B(X,v)=Q(v)+B(C,v). Thus a center's covered pairs all lie in one of the two halves of the eight cosets of span(v); B(·,v) is a nonzero form and constant on cosets. It covers exactly three of the four pairs in its half: direct computation gives six matrices in the intersection of the radius-one ball with its translate by v, whether v has rank one or two. The ranks are the only cases up to invertible left and right multiplication. Three centers leave at least one half with at most one contributing center, which cannot cover all its pairs. Reading all four entries attains four.

## Adaptive census

At a leaf the remaining set of matrices must share at least one covering center. Otherwise try a query and require both of its nonempty answer branches to admit a tree. This exact recursion over sixteen matrices verifies the table and every minimum bank, with no sampling or approximation. It also makes the distinction between a projection that is allowed everywhere and an observer that chooses a different form after the first answer.

```js
const M=[...Array(16).keys()],named=[1,2,4,8],linear=M.slice(1);
const bit=x=>x.toString(2).replace(/0/g,"").length%2;
const rank=x=>{const a=x&3,b=x>>2;return !x?0:a&&b&&a!==b?2:1;};
const hit=(B,S)=>B.some(c=>S.every(x=>rank(x^c)<=1));
function depth(B,P){
 const mem=new Map;
 function go(S,d){
  if(hit(B,S))return true;
  if(!d)return false;
  const k=[d,...S].join();if(mem.has(k))return mem.get(k);
  const z=P.some(q=>{const A=S.filter(x=>bit(x&q)),B=S.filter(x=>!bit(x&q));return A.length&&B.length&&go(A,d-1)&&go(B,d-1);});
  mem.set(k,z);return z;
 }
 for(let d=0;d<=4;d++)if(go(M,d))return d;
}
const out={};
for(let x=0;x<16;x++)for(let y=x+1;y<16;y++)for(let z=y+1;z<16;z++){
 const B=[x,y,z];if(!M.every(v=>hit(B,[v])))continue;
 const k=[ [rank(x^y),rank(x^z),rank(y^z)].sort().join(""),depth(B,named),depth(B,linear)].join();
 out[k]=(out[k]??0)+1;
}
if(out["111,3,3"]!==32||out["111,4,3"]!==64||out["122,3,3"]!==64||out["122,4,3"]!==80||Object.keys(out).length!==4)throw Error(JSON.stringify(out));
for(const v of [1,9])if(M.filter(x=>rank(x)<=1&&rank(x^v)<=1).length!==6)throw Error(v);
```

The [two-axis quotient comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) supplies a similar distinction between separate solutions and one allowable output; the [punctured spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) covers repairability, not how a center is selected after observing data; and the [unsafe-subspace card](https://github.com/eliottcassidy2000/abstract-structures/blob/23814e0d7dac0fe4c1b88c6a191bf1c7571f37fa/abstract-concepts/unsafe-subspace-sharp-noisy-certificate.md) is a different observer where the safe response is one fixed reference. No connection to the released pivot or the full prime wall is assumed.
