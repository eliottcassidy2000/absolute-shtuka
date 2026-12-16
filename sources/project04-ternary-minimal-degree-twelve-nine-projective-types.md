# The minimal ternary three-trace numerators give nine projective curves

The [exact ternary threshold is 12](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba0161fa668e3761375bb7b8f1d8296ee70460f2/sources/project04-ternary-three-trace-numerator-exact-degree-12.md). There are exactly **72** distinct degree-12 polynomial coordinate spans passing all thirteen **finite** direction tests, and exactly **nine projective-equivalence classes over F₃** of their image curves. All 72 parametrizations are birational. This extends the [two known inequivalent examples](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5e930db10ad1c9c6a2e489157b80f1a8ae5f38a/sources/heraclitus_project04_ternary_three_trace_degree12_witness.md#the-bracket-is-closed-and-the-two-minimal-curves-are-inequivalent). No claim is made about equivalence under projectivities defined only over the algebraic closure.

## Why the Frobenius dual search is exhaustive at degree 12

Use [the Frobenius tangent and dual certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md). The determinant of V, V^[3], V′ has degree at most 5·12−1=59, yet the thirteen marked places contribute at least 2·30=60, so it still vanishes. The primitive representative of V×V^[3] is W^[3], and V is the primitive representative of W×W^[3]. Choose a basis for V with distinct degrees (at most 10,11,12), which does not change the classification under constant target coordinates. Then each component of V×V^[3] has degree at most 3·12+11=47. Its common content contains the marked factors of total degree at least 30. Thus 3 deg W≤17 and deg W≤5. The dual basis has three independent polynomials because a constant dependence would make V projectively constant.

Enumerate primitive row spans of the dual up to degree 5. There are 1,053 primitive spans of exact degree 4 and 29,160 of exact degree 5. Only exact dual degree 4 supplies successful primals, giving 72. If common content is left in the dual, 216 apparent degree-5 hits are just the same duals multiplied by one of three linear factors. Removing common content is essential before counting.

## Counting curves, not parametrizations

For each successful primitive V, form the homogeneous fiber over each named target direction. Its degree equals the degree of the affine gcd of the two defining linear forms evaluated on V, plus the order of their simultaneous zero at infinity. The gcd of the thirteen fiber degrees is 1 in every case. The generic covering degree onto the image divides each of those degrees: factor through the normalization of the image, then pull back the effective divisor of the fiber from its normalization. Hence every parametrization is birational. A projectivity of images over F₃ therefore corresponds precisely to a source automorphism in PGL₂(F₃) combined with an invertible target basis change. The latter just preserves the coordinate span. Enumerate all 24 source transformations, clear their homogeneous degree-12 denominators, and intersect each orbit with the successful set. Some reparametrizations move the only preimage of a direction to infinity and are genuinely absent from the finite list.

| Size of full source orbit on coordinate spans | Members still passing the finite tests | Number of classes |
|---:|---:|---:|
| 12 | 6 | 2 |
| 24 | 18 | 1 |
| 24 | 6 | 5 |
| 24 | 12 | 1 |

The following replay gives both the exact census and a representative for each class.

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
const stats={}, solutions=[];
for(let e=2;e<=5;e++){
 let n=0,low=0,best=0,bestG=0,hit13=0,census={};
 for(let i=0;i<=e;i++)for(let j=i+1;j<=e;j++)for(let k=j+1;k<=e;k++){
  const A=Array.from({length:3},()=>Array(e+1).fill(0)),pivots=[i,j,k],free=[];
  for(let r=0;r<3;r++){A[r][pivots[r]]=1;for(let c=pivots[r]+1;c<=e;c++)if(!pivots.includes(c))free.push([r,c]);}
  function visit(z){
   if(z<free.length){const [r,c]=free[z];for(let u=0;u<3;u++){A[r][c]=u;visit(z+1);}return;}
   if(A.every(row=>!row[e]))return;
   if(gcd3(A).length!==1)return;
   n++;
   const C=frob(A),g=gcd3(C),D=C.map(a=>rem(a,g,true)), d=Math.max(...D.map(a=>a.length))-1;
   if(d!==12)return;
   low++; census[d]=(census[d]??0)+1;
   const G=gcd3(frob(D)); bestG=Math.max(bestG,G.length-1);
   let hits=0;
   for(const v of dirs){
    const j=v.indexOf(1),ks=[0,1,2].filter(k=>j!==k);
    if(gcd(...ks.map(k=>sub(D[k],D[j],v[k]))).length>1)hits++;
   }
   best=Math.max(best,hits);if(hits===13){hit13++;solutions.push({A:A.map(row=>row.slice()),D});}
  }
  visit(0);
 }
 stats[e]={n,low,best,bestG,hit13,census};
}

const sols=solutions;
function rref(A,n=13){A=A.map(a=>Array.from({length:n},(_,j)=>a[j]??0));let i=0;
for(let j=0;j<n&&i<A.length;j++){let p=A.findIndex((a,t)=>t>=i&&a[j]);if(p<0)continue;
 [A[i],A[p]]=[A[p],A[i]];const z=A[i][j];A[i]=A[i].map(v=>mod(v*z));
 for(let t=0;t<A.length;t++)if(t!==i&&A[t][j]){const q=A[t][j];A[t]=A[t].map((v,k)=>mod(v-q*A[i][k]));}
 i++;
}return A.map(a=>a.join("")).join(",");}
function mul(a,b){const C=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)C[i+j]=mod(C[i+j]+a[i]*b[j]);return C;}
function powers(a){const p=[[1]];for(let i=1;i<=12;i++)p.push(mul(p[i-1],a));return p;}
const mob=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
 const q=[a,b,c,d];if(q.find(Boolean)!==1||!mod(a*d-b*c))continue;
 const U=powers([b,a]),V=powers([d,c]);mob.push(Array.from({length:13},(_,i)=>mul(U[i],V[12-i])));
}
function act(D,K){return D.map(a=>{const z=Array(13).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<=12;j++)z[j]=mod(z[j]+a[i]*K[i][j]);return z;});}
const gZ=(a,b)=>b?gZ(b,a%b):a;
function degFibers(D){
 return dirs.map(v=>{const j=v.indexOf(1),L=[0,1,2].filter(k=>j!==k).map(k=>sub(D[k],D[j],v[k]));
 return gcd(...L).length-1+12-Math.max(...L.map(t=>t.length-1));});
}
const all=new Set(sols.map(p=>rref(p.D))), lookup=new Map(sols.map(p=>[rref(p.D),p]));let partition={},deg={},groups=[];
for(const p of sols){let g=degFibers(p.D).reduce(gZ);deg[g]=(deg[g]??0)+1;}
const seen=new Set;
for(const p of sols){
 const a=rref(p.D);if(seen.has(a))continue;
 const image=new Set(mob.map(K=>rref(act(p.D,K))));
 const allowed=[...image].filter(k=>all.has(k));
 const key=[image.size,allowed.length].join("/");partition[key]=(partition[key]??0)+1;
 for(const k of allowed)seen.add(k);
 groups.push({bucket:key, rep:p.D});
}

if(sols.length!==72||all.size!==72||seen.size!==72||Object.keys(deg).join()!=="1"||
 stats[4].hit13!==72||stats[5].hit13!==0||mob.length!==24||
 partition["12/6"]!==2||partition["24/18"]!==1||partition["24/6"]!==5||partition["24/12"]!==1||groups.length!==9)
 throw Error(JSON.stringify({stats,partition,deg}));
console.log(JSON.stringify({stats,partition,deg,groups}));

```

This is a finite coefficient-chart classification, not a claim about absolute shtuka descent.
