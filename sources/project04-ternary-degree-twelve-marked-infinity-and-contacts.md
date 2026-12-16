# How the nine minimal ternary curves split with infinity marked

The [simultaneous nine-curve classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5e7b82f5f4e53b45dbc24020ce36ebacc2ea930/sources/project04-ternary-minimal-degree-twelve-nine-projective-types.md) found 72 finite-valid coordinate spans in nine full projective orbits. A separate implementation acting on their quartic Frobenius duals gives exactly **twelve classes** if the point at infinity of the source parameter line must be preserved. All twelve affine orbits have size six. One full curve gives three affine classes, another gives two, and each other curve gives one. This characterizes the loss from forgetting the omitted parameter point; it does not change the degree-12 optimum.

## The refined ledger

Use the same Frobenius dual cutoff of five and mark infinity from the outset. Apply the six substitutions t↦at+b (a≠0) to the dual row spans as homogeneous binary forms. They preserve the finite-direction test; the full 24 substitutions can move the only preimage of a marked direction to infinity. Target projectivity only changes the basis in the dual span. The independent replay computes both orbit counts, and then evaluates the ordinary contact order at the four F₃ parameter points for each full orbit.

| Dual representative (three coefficient rows) | Full orbit | Finite-valid | Distinct images of four rational parameters | Contact orders |
|---|---:|---:|---:|---|
| `10002/01021/00100` | 12 | 6 | 3 | 1,1,1,1 |
| `10002/01021/00110` | 24 | 18 | 3 | 1,1,1,1 |
| `10002/01101/00011` | 24 | 12 | 3 | 1,1,2,2 |
| `10002/01102/00010` | 24 | 6 | 4 | 1,1,1,2 |
| `10002/01102/00011` | 24 | 6 | 4 | 1,1,2,2 |
| `10010/01022/00102` | 24 | 6 | 4 | 1,1,2,3 |
| `10011/01010/00100` | 12 | 6 | 3 | 1,1,1,1 |
| `10012/01001/00110` | 24 | 6 | 4 | 1,1,1,2 |
| `10012/01002/00110` | 24 | 6 | 4 | 1,1,2,3 |


There are three inequivalent image curves with all four rational contact orders one and with three distinct rational images. So even the combined contact-and-image-count mark is not a complete invariant. The number of finite-valid spans in a full orbit, divided by six, gives its number of affine classes (the replay verifies that even the two full orbits of size twelve have no affine stabilizer).

The comparison uses source marks over F₃, not projectivities defined only after base change. For an independent birational check, the rational normalization has at least twelve distinct finite closed preimages for the thirteen rational directions, totaling degree at least 27. Pull back the thirteen lines through the normalization: each selected direction contributes on four lines. Thus the image degree E obeys 13E≥108, so E≥9. The degree-12 homogeneous parametrization then has degree one onto its image.

Old archive transfers: [PGL count](https://github.com/eliottcassidy2000/math/commit/e787a904b363275204f1daec0540da934481b0cd) for the parameter action, [Grassmann cosets](https://github.com/eliottcassidy2000/math/commit/189c7691a9b5bda082d547483ab09dab1a1a5fb6) for replacing presentations by spans, and [Pollock tangent/Frobenius](https://github.com/eliottcassidy2000/math/commit/e107a7b3728b287d0c146d16aa1269f53dbfb689) for retaining contact data through the duality.

```js
function classify(hitsAll,affine=false){
const m=x=>(x%3+3)%3, key=A=>A.map(p=>p.join('')).join('/');
function rref(A){A=A.map(a=>a.slice());let r=0;for(let j=0;j<A[0].length&&r<3;j++){const p=A.findIndex((a,k)=>k>=r&&a[j]);if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];if(A[r][j]===2)A[r]=A[r].map(x=>m(2*x));for(let i=0;i<3;i++)if(i!==r){const z=A[i][j];A[i]=A[i].map((x,k)=>m(x-z*A[r][k]));}r++;}if(r!==3)throw Error('rank');return A;}
const M=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){let f=[a,b,c,d];if(f.find(Boolean)===1&&m(a*d-b*c))if(!affine||c===0)M.push(f);}
function mul(A,B){const C=Array(A.length+B.length-1).fill(0);A.forEach((x,i)=>B.forEach((y,j)=>C[i+j]=m(C[i+j]+x*y)));return C;}
function pow(a,n){let b=[1];for(let i=0;i<n;i++)b=mul(a,b);return b;}
function pull(A,[a,b,c,d]){const e=A[0].length-1, T=Array.from({length:e+1},(_,i)=>mul(pow([b,a],i),pow([d,c],e-i)));return rref(A.map(p=>Array.from({length:e+1},(_,j)=>m(p.reduce((s,x,i)=>s+x*T[i][j],0)))));}
const valid=new Map(hitsAll.map(A=>[key(A),A])), seen=new Set(), orbits=[];
for(const [h,A] of valid){if(seen.has(h))continue;const orbit=new Set(M.map(B=>key(pull(A,B))));if(!orbit.has(h))throw Error('id');for(const k of orbit)seen.add(k);
const good=[...orbit].filter(k=>valid.has(k)).sort();orbits.push({good:good.length,all:orbit.size,rep:good[0],d:A[0].length-1});}
orbits.sort((a,b)=>a.rep.localeCompare(b.rep));if(orbits.reduce((n,a)=>n+a.good,0)!==valid.size)throw Error('orbit total');return orbits;
}const mod=x=>(x%3+3)%3;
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
const stats={},hitsAll=[];
for(let e=2;e<=5;e++){
 let n=0,low=0,best=0,bestG=0,hit13=0,census={};
 for(let i=0;i<=e;i++)for(let j=i+1;j<=e;j++)for(let k=j+1;k<=e;k++){
  const A=Array.from({length:3},()=>Array(e+1).fill(0)),pivots=[i,j,k],free=[];
  for(let r=0;r<3;r++){A[r][pivots[r]]=1;for(let c=pivots[r]+1;c<=e;c++)if(!pivots.includes(c))free.push([r,c]);}
  function visit(z){
   if(z<free.length){const [r,c]=free[z];for(let u=0;u<3;u++){A[r][c]=u;visit(z+1);}return;}
   if(A.every(row=>!row[e]))return;
   n++;if(gcd3(A).length>1)return;
   const C=frob(A),g=gcd3(C),D=C.map(a=>rem(a,g,true)), d=Math.max(...D.map(a=>a.length))-1;
   if(d!==12)return;
   low++; census[d]=(census[d]??0)+1;
   
   let hits=0;
   for(const v of dirs){
    const j=v.indexOf(1),ks=[0,1,2].filter(k=>j!==k);
    if(gcd(...ks.map(k=>sub(D[k],D[j],v[k]))).length>1)hits++;
   }
   best=Math.max(best,hits);if(hits===13){hit13++;hitsAll.push(A.map(a=>a.slice()));}
  }
  visit(0);
 }
 stats[e]={n,low,best,bestG,hit13,census};
}

function contacts(rep){
const A=rep.split('/').map(t=>[...t].map(Number)), U=frob(A), G=gcd3(U), V=U.map(a=>rem(a,G,true));const keys=new Set(),orders=[];
for(const t of [0,1,2,3]){
const P=V.map(p=>t===3?(p[12]??0):p.reduceRight((s,x)=>mod(s*t+x),0)), j=P.findIndex(Boolean), q=P.map(x=>mod(x*P[j]));keys.add(q.join());
const J=V.map((a,i)=>sub(a,V[j],q[i])).filter(a=>a.length);if(J.length===0)throw Error('constant');
const v=a=>{if(t===3)return 13-a.length;let n=0,f=[mod(-t),1];while(!rem(a,f).length){n++;a=rem(a,f,true);}return n;};orders.push(Math.min(...J.map(v)));}
return {dirs:keys.size,orders:orders.sort((a,b)=>a-b)};
}
const summary=classify(hitsAll).map(o=>{const c=contacts(o.rep);return [o.rep,o.all,o.good,c.dirs,c.orders.join("")];});
if(JSON.stringify(summary)!==JSON.stringify([["10002/01021/00100",12,6,3,"1111"],["10002/01021/00110",24,18,3,"1111"],["10002/01101/00011",24,12,3,"1122"],["10002/01102/00010",24,6,4,"1112"],["10002/01102/00011",24,6,4,"1122"],["10010/01022/00102",24,6,4,"1123"],["10011/01010/00100",12,6,3,"1111"],["10012/01001/00110",24,6,4,"1112"],["10012/01002/00110",24,6,4,"1123"]]))throw Error('projective classes');
if(classify(hitsAll,true).length!==12||hitsAll.length!==72)throw Error('affine classes');
if(JSON.stringify(Object.values(stats).map(x=>[x.n,x.low,x.best,x.hit13]))!==JSON.stringify([[1,0,0,0],[39,0,0,0],[1170,308,13,72],[32670,2952,12,0]]))throw Error('census');

```
