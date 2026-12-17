# Eight is the sharp dense selector defect count over F₁₁

For a normalized 4×4 matrix A over a field, assume A and A⁻¹ have full support and that the entries in each column of either matrix are distinct. Consider the selector bank x and y=1+Ax. An exact count improves the [general upper estimate from the rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1fdc2782f0ccaa9ba5bc84aeeae3f6907a31f74/research/polynomial-values-selector-rank-distribution-mobius-gluing.md): **over F₁₁ the sharp maximum is eight failed points** in this dense class. A normalized witness is

    [3  3  9  8]
    [2  2  1  7]
    [6  1  7  9]
    [8 10  4  1]

Its rank law over every extension F_q of F₁₁ is **q⁴−8+8u**. The analogous dense F₇ witness below has five failures; it independently attains [the separate small-prime census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7bd576b7566812c405d42027bad92cc61fdec061/research/polynomial-selector-four-coordinate-small-prime-and-height-strata.md), which also treats sparse matrices.

## Exact count from asymmetric complementary minors

Any failure must have exactly two nonzero x entries and two nonzero y entries. If one bank has at least three, full support in the other bank supplies a missing direction unless that bank is identically zero; then the first bank is −1 or +1 in every coordinate. A bank supported at one entry cannot produce two zeros in the other bank because its normalized column entries are distinct. For the reverse direction use `x=A⁻¹y−1`.

Write I for the two available x indices and J for the two available y indices. A failure at these supports means det A[J,Iᶜ]=0. The equations giving the requested y zeros are A[Jᶜ,I] x_I=−1. If this second minor vanishes, the two restricted rows are proportional; consistency would make them equal and violate column distinctness. If it does not vanish, the solution is unique. It has both x coordinates nonzero by forward distinctness and both required y coordinates nonzero by reverse distinctness (y=0 implies x=−1). Thus each **zero minor whose complementary minor is nonzero gives exactly one bad point**, and vice versa. Each has corank one because the singular 2×2 projected block has full entry support. These points and their counts persist exactly over extensions. This refines the [marked-minor criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/725aff9d7a2878cc3ee342e8300351d79d2a0b19/research/polynomial-values-all-dimensional-marked-minor-unit-selector.md) from pass/fail to a concrete extremal statistic; there is no imported height conclusion.

## Finite upper bound without reciting all normalized frames

A and A⁻¹ having full support implies every 3×3 minor is nonzero. For a fixed pair of rows, partition the four columns by the ratio of their entries. No triple can agree, because a third row on those columns would then have zero 3×3 minor. Thus at most two 2×2 minors vanish in any row pair. If no row pair has two, there are at most six bad points. Otherwise row/column permutations and nonzero row/column scales, which preserve all minor zero patterns, put the first two rows in the form `[1,1,1,1]`, `[1,1,t,t]` with t≠0,1, and the remaining two start with 1. The scales need not preserve the affine frame for the upper bound: we only need to bound its asymmetric-minor count. These dephased arrays suffice to check. Among 1,229,589 such arrays with both invertibility and nonzero 3×3 minors (keeping the remaining two rows unordered), the maximum is eight; 128 arrays reach eight before requiring the column marks. The displayed matrix satisfies both column tests and is one normalization of an attaining array.

As in [Athanasiadis's finite-field arrangement method](https://www.sciencedirect.com/science/article/pii/S0001870896900596/pdf#page=2), the count belongs to exact affine strata; here every failed stratum is a single marked point, so no generic-reduction approximation is needed.

## Exact replay

```js
function search(p){
 const m=x=>(x%p+p)%p,I=Array(p).fill(0);for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(x*y%p===1){I[x]=y;break;}
 const idx=[0,1,2,3],pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],opp=[5,4,3,2,1,0],trip=idx.map(i=>idx.filter(j=>i!==j));
 const det3=(a,b,c,i,j,k)=>m(a[i]*(b[j]*c[k]-b[k]*c[j])-a[j]*(b[i]*c[k]-b[k]*c[i])+a[k]*(b[i]*c[j]-b[j]*c[i]));
 const good3=(a,b,c)=>trip.every(([i,j,k])=>det3(a,b,c,i,j,k));
 const rows=[];for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++)rows.push([1,a,b,c]);
 let count=0,geo=0,max=0,wit=[],hc={},testedScale=0;
 const top=[1,1,1,1];let terminals=[];
 function caseOf(B,C,sub){
   for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++){
    const v=[1,a,b,c],l=B.map(row=>m(row.reduce((s,x,j)=>s+x*v[j],0)));if(l.includes(0))continue;
    const A=B.map((row,i)=>row.map((x,j)=>m(x*v[j]*I[l[i]])));
    if(idx.some(j=>new Set(A.map(row=>row[j])).size!==4))continue;
    if(idx.some(j=>new Set(C.map((row,i)=>m(row[j]*I[v[i]]))).size!==4))continue;
    testedScale++;
    const hit=[];
    for(const [z,w] of sub){const T=pairs[opp[z]],J=pairs[z],S=pairs[w],F=pairs[opp[w]]; // A[J,S] singular, solve zeros on T
     const R=A[T[0]],B=A[T[1]], [f,g]=F, det=m(R[f]*B[g]-R[g]*B[f]);
     if(!det)throw Error("unexpected");
     const x=m((R[g]-B[g])*I[det]),y=m((B[f]-R[f])*I[det]);
     if(x&&y&&J.every(j=>m(1+A[j][f]*x+A[j][g]*y)))hit.push([T,F,x,y]);
    }
    if(hit.length>max){max=hit.length;wit=[A,hit,B,v];}
    if(max===geo)return;
   }
 }
 for(let t=2;t<p;t++){
  const next=[1,1,t,t],D=rows.filter(r=>good3(top,next,r));
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){
   const a=D[i],b=D[j];if(!good3(top,a,b)||!good3(next,a,b))continue;
   const B=[top,next,a,b];
   const C=idx.map(i=>idx.map(j=>{const [u,v,w]=trip[i],[x,y,k]=trip[j];return m((i+j)%2?-det3(B[x],B[y],B[k],u,v,w):det3(B[x],B[y],B[k],u,v,w));}));
   if(!m(top.reduce((s,x,j)=>s+x*C[j][0],0)))continue;
   count++;let M=pairs.map(([i,j])=>pairs.map(([a,b])=>m(B[i][a]*B[j][b]-B[i][b]*B[j][a]))),sub=[];
   for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(!M[i][j]&&M[opp[i]][opp[j]])sub.push([i,j]);
   hc[sub.length]=(hc[sub.length]??0)+1;
   if(sub.length>geo){geo=sub.length;terminals=[];}
   if(sub.length===geo)terminals.push([B,C,sub]);
  }
 }
 for(const [B,C,sub] of terminals){if(max===geo)break;caseOf(B,C,sub);}
 return {p,count,geo,max,wit,hc,testedScale,term:terminals.length};
}
const q=search(11);
if(q.count!==1229589||q.geo!==8||q.max!==8||q.term!==128)throw Error("F11 maximum");
const A=[[3,3,9,8],[2,2,1,7],[6,1,7,9],[8,10,4,1]];
if(JSON.stringify(q.wit[0])!==JSON.stringify(A)||q.wit[1].length!==8)throw Error("attaining frame");
const q7=[[5,1,4,5],[4,5,5,1],[2,4,6,3],[6,3,2,4]];
```
Using `count` from the rank-law note gives `count(A,11)[0]=["14633","8","0","0","0"]` and `count(q7,7)[0]=["2396","5","0","0","0"]`.
