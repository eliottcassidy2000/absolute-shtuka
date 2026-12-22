# Four-input addition law: all reciprocal admissible degree vectors at the original embedding

A companion to Hardy's ternary result and high-power all-arity result. For an arbitrary projectively normal embedding by symmetric very ample L, no power-up assumption is needed through arity four. Work over an algebraically closed field.

Let d=(d_1,...,d_r), all positive integers. The exceptional bundle for a sum law is M_d=⊗p_i^*L^{d_i}⊗μ^*L^{-1}. A section implies Q=diag(d)−J positive semidefinite (restrict to a translate of any integer-vector curve through a nonvanishing point). Equivalently Σ1/d_i≤1. For r=4 this is sufficient for global generation: all componentwise-minimal admissible sorted degree vectors are the following twenty, and every one satisfies Q=V V^T with V an integer matrix. Consequently M_d is *literally* the tensor product of pullbacks of L by the integer linear maps defined by columns of V. The quadratic identity in Pic for symmetric L follows from the theorem of the cube and [n]^*L=L^{n²}; equality of integer Gram matrices is equality of these line bundles, not only numerical equivalence. Tensor with additional p_i^*L to treat every dominated vector. Pullbacks of globally generated L and their tensor products are globally generated.

```
2,3,7,42 : [[1,0,0],[-1,1,0],[-1,-2,1],[-1,-2,-6]]
2,3,8,24 : [[1,0,0,0],[-1,1,0,0],[-1,-2,1,1],[-1,-2,-3,-3]]
2,3,9,18 : [[1,0,0,0,0],[-1,1,0,0,0],[-1,-2,1,1,1],[-1,-2,-2,-2,-2]]
2,3,10,15 : [[1,0,0],[-1,1,0],[-1,-2,2],[-1,-2,-3]]
2,3,11,14 : [[1,0,0,0,0,0,0],[-1,1,0,0,0,0,0],[-1,-2,1,1,1,1,1],[-1,-2,-2,-1,-1,-1,-1]]
2,3,12,12 : [[1,0,0,0,0,0,0,0],[-1,1,0,0,0,0,0,0],[-1,-2,1,1,1,1,1,1],[-1,-2,-1,-1,-1,-1,-1,-1]]
2,4,5,20 : [[1,0,0,0],[-1,1,1,0],[-1,-1,-1,1],[-1,-1,-1,-4]]
2,4,6,12 : [[1,0,0],[-1,1,1],[-1,-2,0],[-1,1,-3]]
2,4,7,10 : [[1,0,0,0],[-1,1,1,0],[-1,-2,0,1],[-1,0,-2,-2]]
2,4,8,8 : [[1,0,0,0,0],[-1,1,1,0,0],[-1,-2,0,1,1],[-1,0,-2,-1,-1]]
2,5,5,10 : [[1,0,0,0,0],[-1,1,1,1,0],[-1,-1,-1,0,1],[-1,0,0,-2,-2]]
2,5,6,8 : [[1,0,0,0],[-1,1,1,1],[-1,-2,0,0],[-1,1,-2,-1]]
2,5,7,7 : [[1,0,0,0,0,0,0],[-1,1,1,1,0,0,0],[-1,-1,-1,0,1,1,1],[-1,-1,0,-1,-1,-1,-1]]
2,6,6,6 : [[1,0,0,0,0],[-1,1,1,1,1],[-1,-2,0,0,0],[-1,1,-1,-1,-1]]
3,3,4,12 : [[1,1,0,0],[-1,0,1,0],[0,-1,-1,1],[0,-1,-1,-3]]
3,3,5,8 : [[1,1,0,0,0],[-1,0,1,0,0],[0,-1,-1,1,1],[0,-1,-1,-2,-1]]
3,3,6,6 : [[1,1,0],[-1,0,1],[-1,0,-2],[1,-2,0]]
3,4,4,6 : [[1,1,0,0],[-1,0,1,1],[-1,0,-1,-1],[1,-2,0,0]]
3,4,5,5 : [[1,1,0,0,0,0],[-1,0,1,1,0,0],[0,-1,-1,0,1,1],[0,-1,0,-1,-1,-1]]
4,4,4,4 : [[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]]
```

The list is exhaustive without a search cutoff. For sorted minimal degrees and prefix reciprocal debt a/b>0 with k entries remaining, next d≥previous and d≤floor(kb/a)+1: otherwise decreasing the last denominator by 1 still leaves the remaining sum ≤k/(d−1)<a/b. The final entry is max(previous,ceil(b/a)); then test minimality under lowering each entry by 1. Recursing with exact rationals yields the displayed list. The 14 equality types are distinct kernel rays (1/d_i), yielding 215 labeled critical vectors; the other six minimal strict vectors are ample already. (Some critical Gram matrices have more columns than the rank; no assumption about a minimal square representation is used.)

Every nonzero admissible bundle has rank r at strict inequality or r−1 at equality. At equality the kernel is a rational primitive integral line, so a GL_r(Z) coordinate change splits a product A factor, and the bundle is pulled back from the quotient, by the cube identity. Distinct critical types have distinct kernel rays; combined rank r. By the same mixed-intersection proof as [graph partition defect](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3450ab2c7748ca5c4ab9a80f02d4a81a63cd330/research/gauss-project03-graph-bundle-partition-defect-robust-chart-cover.md), now using the vector matroid of the columns of V instead of a graphic matroid, and determinant expansion by Cauchy–Binet, the exact cover defect is
```
max(0, max_critical_type k_type−3g, total−4g).
```
It must exceed the number of erased slots. Thus at g=2, after binary 3→5 and ternary 5→7, the actual unpowered quaternary law gives 7→9, with the same robust threshold. For all arities a high power of a symmetric ample L already suffices by Hardy's result; this note removes that assumption for four inputs.

Replay (first list, then factor check):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function minimal(r){
const out=[];
function walk(ds,a,b){ // residual a/b positive
 const k=r-ds.length,lo=ds.at(-1)??2;
 if(k===1){let d=Math.max(lo,Number((b+a-1n)/a));let x=[...ds,d],P=x.reduce((u,v)=>u*BigInt(v),1n),S=x.reduce((u,v)=>u+P/BigInt(v),0n);if(S<=P&&x.every(v=>(P-S)*BigInt(v-1)<P/BigInt(v)))out.push(x);return}
 const hi=Number(BigInt(k)*b/a+1n);
 for(let d=lo;d<=hi;d++){let A=a*BigInt(d)-b,B=b*BigInt(d);if(A<=0n)continue;let g=gcd(A,B);walk([...ds,d],A/g,B/g)}
}walk([],1n,1n);return out}
console.log(minimal(4))
function solve(ds){
const norm=v=>v.reduce((s,x)=>s+x*x,0);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*(b[i]??0),0);
function* tails(n,a=1){if(!n){yield [];return}for(let x=a;x*x<=n;x++)for(let t of tails(n-x*x,x))yield[x,...t]}
let visited=0;
function go(rows){
 if(rows.length===ds.length)return rows;
 let k=rows[0]?.length??0, need=ds[rows.length]-1, v=[];
 function assign(i,left){
  if(i===k){if(rows.some(w=>dot(w,v)!==-1))return null;for(let t of tails(left)){let R=rows.map(w=>[...w,...t.map(()=>0)]);R.push([...v,...t]);let ret=go(R);if(ret)return ret}return null}
  for(let x=-Math.floor(Math.sqrt(left));x*x<=left;x++){v[i]=x;let ok=true;for(let w of rows){let cur=0,rest=0;for(let j=0;j<=i;j++)cur+=w[j]*v[j];for(let j=i+1;j<k;j++)rest+=w[j]*w[j];if((cur+1)**2>rest*(left-x*x)){ok=false;break}}if(ok){let ret=assign(i+1,left-x*x);if(ret)return ret}}
  return null
 }
 visited++;return assign(0,need)
}
const rows=go([]);if(rows){for(let i=0;i<ds.length;i++)for(let j=0;j<ds.length;j++)if(dot(rows[i],rows[j])!==(i===j?ds[i]-1:-1))throw Error("bad");}return{ds,rows,visited}}
const D=[[2,3,7,42],[2,3,8,24],[2,3,9,18],[2,3,10,15],[2,3,11,14],[2,3,12,12],[2,4,5,20],[2,4,6,12],[2,4,7,10],[2,4,8,8],[2,5,5,10],[2,5,6,8],[2,5,7,7],[2,6,6,6],[3,3,4,12],[3,3,5,8],[3,3,6,6],[3,4,4,6],[3,4,5,5],[4,4,4,4]];
console.log(D.map(solve))
```

The search normalizes unused column signs and permutations, assigns integer coordinates with exact row norms and inner products −1, and uses Cauchy–Schwarz pruning on the residual dot product. The printed explicit factors are the proof certificates. Five-input original-embedding sufficiency is not asserted here.
