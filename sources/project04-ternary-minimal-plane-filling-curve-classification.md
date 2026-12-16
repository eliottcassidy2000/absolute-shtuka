# Ternary rational plane filling: degree 11 projectively, degree 12 in the affine trace chart

Over F₃, the minimum degree of a geometrically integral rational plane curve through all thirteen rational directions is **11**, with exactly **two** projective types. If every direction must have a finite closed parameter preimage, as in the three-trace numerator problem, the minimum is **12** and there are exactly **nine** underlying projective curve types admitting such a chart. Thus the omitted normalization point is mathematically decisive.

This extends [Euclid's exact affine threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba0161fa668e3761375bb7b8f1d8296ee70460f2/sources/project04-ternary-three-trace-numerator-exact-degree-12.md) and [Euler's degree-eleven Frobenius-dual check](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md). The classification is over F₃ and concerns rational projective curves and their local trace representations, not general smooth plane-filling curves or absolute shtuka existence.

## Sharp cutoffs for the small-dual census

Let V be the primitive coefficient tuple, change its target basis to obtain distinct coordinate degrees, and write D for their maximum. Let S be the product of one finite preimage irreducible for every required finite direction. Allowing infinity leaves at least twelve finite directions, so deg S≥27; the affine trace condition has all thirteen, giving deg S≥30.

At those finite places the local Frobenius determinant det(V,V^[3],V') vanishes to order at least two, by the tangent cancellation in Euler's proof. With distinct coordinate degrees its degree is at most **5D−4**, rather than 5D−1: the degree-D coordinate can supply the cubed column and the other two degrees are at most D−1,D−2. Thus it is identically zero when D≤11 projectively (51<54) or D≤12 in the affine chart (56<60). The primitive cross product of V and its cube is then the cube of a primitive dual W; conversely V is the primitive cross product of W and its cube. The degree of W is at most floor((4D−1−deg S)/3), because the two different coordinates in each cross-product term have degrees at most D and D−1. Both searches therefore need only dual degree at most **five**.

The replay enumerates reduced bases of these dual subspaces, forms the primitive cross products, and checks all thirteen directions by gcd. The projective check adds the direction of the leading coefficient vector, the image of infinity. Deduplicate by the reduced basis of the **primal** coefficient span before grouping by all 24 Möbius transformations over F₃. For the affine count, intersect a full orbit with the successful affine charts; a Möbius transformation can move a unique preimage to infinity.

## Census

- Projective: no tuples through degree 10; at degree 11, 144 dual bases yield **36 distinct primal spans**. Orbit sizes **12,24**, giving two types. Example masks in increasing least-significant-trit convention: (132759,218949,132679) and (393741,393720,88480).
- Affine: no tuples through degree 11; at degree 12, 288 dual bases yield **72 distinct primal spans**. The nine orbits contain **6,6,6,6,6,6,6,12,18** affine charts, respectively (charts counted as coefficient spans).

Lüroth identifies the normalization of a nonconstant rational image over F₃ with P¹. The projective minimum forces every degree-11 or degree-12 filling parametrization here to be birational, since a proper multiple cover would have parameter degree at least 22. Thus the orbit grouping is also a geometric classification, not only a count of parametrizations.

## Replay

```js
const mod=x=>(x%3+3)%3;
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
function rem(a,b,quot=false){
 const R=a.slice(),Q=Array(Math.max(0,a.length-b.length+1)).fill(0);
 for(let j=a.length-b.length;j>=0;j--){
  const c=mod(R[j+b.length-1]*b.at(-1));Q[j]=c;
  if(c)for(let k=0;k<b.length;k++)R[j+k]=mod(R[j+k]-c*b[k]);
 }
 return trim(quot?Q:R);
}
function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a;}
const gcd3=A=>gcd(gcd(A[0],A[1]),A[2]);
function cross(a,b){
 const D=Array(Math.max(a.length+3*b.length,b.length+3*a.length,4)-3).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){D[i+3*j]+=a[i]*b[j];D[j+3*i]-=b[j]*a[i];}
 return trim(D.map(mod));
}
const frob=A=>[cross(A[1],A[2]),cross(A[2],A[0]),cross(A[0],A[1])];
const dirs=Array.from({length:26},(_,i)=>i+1).map(n=>[n%3,Math.floor(n/3)%3,Math.floor(n/9)]).filter(a=>a.find(Boolean)===1);
const sub=(a,b,c)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]??0)-c*(b[i]??0))));
function enumerate(cap, projective){
 const stats={};
for(let e=2;e<=5;e++){
 let n=0,low=0,best=0,bestG=0,hit13=0,census={},wins=[];
 for(let i=0;i<=e;i++)for(let j=i+1;j<=e;j++)for(let k=j+1;k<=e;k++){
  const A=Array.from({length:3},()=>Array(e+1).fill(0)),pivots=[i,j,k],free=[];
  for(let r=0;r<3;r++){A[r][pivots[r]]=1;for(let c=pivots[r]+1;c<=e;c++)if(!pivots.includes(c))free.push([r,c]);}
  function visit(z){
   if(z<free.length){const [r,c]=free[z];for(let u=0;u<3;u++){A[r][c]=u;visit(z+1);}return;}
   if(A.every(row=>!row[e]))return;
   n++;
   const C=frob(A),g=gcd3(C),D=C.map(a=>rem(a,g,true)), d=Math.max(...D.map(a=>a.length))-1;
   if(d>cap)return;
   low++; census[d]=(census[d]??0)+1;
   const G=gcd3(frob(D)); bestG=Math.max(bestG,G.length-1);
   let hits=0;
   for(const v of dirs){
    const j=v.indexOf(1),ks=[0,1,2].filter(k=>j!==k);
    const lead=D.map(z=>z[d]??0);
    const atInfinity=lead[j]&&ks.every(k=>lead[k]===mod(v[k]*lead[j]));
    if(gcd(...ks.map(k=>sub(D[k],D[j],v[k]))).length>1||(projective&&atInfinity))hits++;
   }
   best=Math.max(best,hits);if(hits===13){hit13++;wins.push({D,d,A:A.map(z=>z.slice())});}
  }
  visit(0);
 }
 stats[e]={n,low,best,bestG,hit13,census,wins};
}
return stats;
}

function mul(a,b){const o=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)o[i+j]=mod(o[i+j]+a[i]*b[j]);return o;}

const pow=(v,n)=>{let r=[1];for(let i=0;i<n;i++)r=mul(r,v);return r;};
function basis(G,D){let M=G.map(g=>Array.from({length:D+1},(_,i)=>g[i]??0));let r=0;
 for(let c=D;c>=0;c--){const p=M.findIndex((a,j)=>j>=r&&a[c]);if(p<0)continue;[M[r],M[p]]=[M[p],M[r]];
 const b=M[r][c];M[r]=M[r].map(x=>mod(b*x));for(let i=0;i<M.length;i++)if(i!==r){const u=M[i][c];M[i]=M[i].map((x,j)=>mod(x-u*M[r][j]));}r++;}
 return M.flat().join('');
}
function action(G,a,b,c,d,D){
 const L=Array.from({length:D+1},(_,i)=>mul(pow([b,a],i),pow([d,c],D-i)));
 return G.map(x=>Array.from({length:D+1},(_,k)=>mod(x.reduce((n,w,j)=>n+w*(L[j][k]??0),0))));
}
function orbit(G,D){
 const S=new Set();let n=0,fix=0;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
 if(!mod(a*d-b*c)||[a,b,c,d].find(Boolean)!==1)continue;
 const f=basis(action(G,a,b,c,d,D),D);S.add(f);if(f===basis(G,D))fix++;n++;}
 return {S,n,fix};
}


function classes(rows,D){
 const L=Object.values(rows).flatMap(o=>o.wins.map(w=>w.D)), S=new Map(L.map(v=>[basis(v,D),v])), n=S.size,out=[];
 for(const [key,v] of [...S])if(S.has(key)){
  const g=orbit(v,D);let live=0;
  for(const k of g.S)if(S.delete(k))live++;
  out.push([live,g.S.size,g.fix]);
 }
 return {n,out:out.sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
}
const P=enumerate(11,true), A=enumerate(12,false);
if(Object.values(P).some(z=>z.wins.some(w=>w.d!==11))||Object.values(A).some(z=>z.wins.some(w=>w.d!==12)))throw Error("lower bound");
const p=classes(P,11),a=classes(A,12);
if(JSON.stringify(p)!=='{"n":36,"out":[[12,12,2],[24,24,1]]}'||
JSON.stringify(a)!=='{"n":72,"out":[[6,12,2],[6,12,2],[6,24,1],[6,24,1],[6,24,1],[6,24,1],[6,24,1],[12,24,1],[18,24,1]]}')throw Error(JSON.stringify({p,a}));
console.log({p,a});
```

## Independent affine cross-check

I extended the four-sector CRT enumeration to cap 12 independently of the Frobenius dual. It leaves 3,486,912 ordered pairs, 3,487,029 choices of the two marked sector triples and 123,120 short CRT representatives before the final direction checks. After deduplicating ordered tuples it gives 3,888 successful tuples. Row reduction recovers exactly the **same 72 spans**, not just the same count. Each occurs 54 times: the lowest monic basis element is unique, the middle monic element has three choices after adding a lower row, and the top has two leading scalars and nine lower-span shifts. The positive results include the two original degree-12 constructions linked above.
