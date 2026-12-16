# All nine projective types at the ternary degree-12 threshold

In the denominator-one chart over F₃, there are exactly **nine F₃-projective equivalence classes** of degree-12 plane images from primitive triples hitting every point of PG(2,3) at a finite closed parameter. There are 72 primitive dual subspaces giving such affine parametrizations, before parameter changes. [The independent degree-11 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md) proves that this is the minimum. Two inequivalent examples were already [identified by contact at the rational parameters](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5e930db10ad1c9c6a2e489157b80f1a8ae5f38a/sources/heraclitus_project04_ternary_three_trace_degree12_witness.md#the-bracket-is-closed-and-the-two-minimal-curves-are-inequivalent).

## Why the scan is exhaustive

For a degree-12 primitive triple F, the Frobenius determinant has degree at most 59 and is divisible by S² for a factor bank S of degree at least 30. It vanishes identically. The primitive dual W is obtained by extracting the cubes of the ratios of F×F^[3], and F is recovered projectively as W×W^[3]. Importantly, the parameter at infinity is *another* Frobenius-fixed value, even if its image direction duplicates a finite mark. The leading vector of F is an F₃-vector, so the degree-48 terms of the cross product vanish. Consequently 3 deg(W)≤47−30=17, and deg(W)≤5. No degree-six subspaces are needed.

Enumerate the 33,880 three-dimensional subspaces of F₃[T]≤5 in reduced echelon form. Strip the common content of W×W^[3], test degree at most 12 and count finite preimages by the gcd of the two perpendicular coordinates for each point. Finally require W primitive, as the reconstruction does. Of the primitive duals that pass, all 72 have degree four: the 216 passes with degree-five bases have common content and are copies of lower-degree charts. For degree four there is no room for hidden output-degree loss at a successful representative, since degree at most 11 is already excluded. The dual construction is invertible projectively, and basis changes correspond to target projective changes, so one retained subspace records exactly one target-equivalence class of a fixed affine parametrization.

## Why parameter orbits are curves, not just sampled presentations

The normalization of the image has rational function field over F₃ by Lüroth and is P¹. Choose one closed normalization point for each of the thirteen target directions. The choices are distinct, and their total degree is at least 4·1+3·2+6·3=28, even allowing infinity. Every target direction lies on four F₃-lines; intersecting with all thirteen lines shows 13·deg(image)≥4·28, because no such line contains the image. Thus deg(image)≥9. Since the morphism comes from a basepoint-free degree-12 triple, deg(image) times its generic degree equals 12. It is therefore birational. Any F₃-projective equivalence of images lifts to an F₃-automorphism of the normalization, i.e. an element of PGL₂(F₃).

Apply each of its 24 substitutions to the homogeneous dual subspace, record all thirteen normalized projective polynomial members, sort, and use the least resulting key. The table gives one affine representative per orbit, encoded in low-to-high base three. The full orbit includes parameters that place a unique witness of a direction at infinity, so its size need not equal its affine count.

| Numerator tuple | Affine subspaces | Full parameter orbit |
|---|---:|---:|
| 400302, 393720, 1150813 | 6 | 12 |
| 1465614, 1458240, 1150813 | 18 | 24 |
| 1582740, 560121, 551971 | 6 | 24 |
| 210033, 6621, 1105552 | 12 | 24 |
| 1277775, 7440, 1105552 | 6 | 24 |
| 847908, 560121, 1106371 | 6 | 24 |
| 13203, 203451, 1199053 | 6 | 12 |
| 1459053, 1464801, 617491 | 6 | 24 |
| 730782, 1464801, 1171072 | 6 | 24 |

## Exact replay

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
const stats={}, wins=[];
for(let e=2;e<=5;e++){
 let n=0,low=0,best=0,bestG=0,hit13=0,census={};
 for(let i=0;i<=e;i++)for(let j=i+1;j<=e;j++)for(let k=j+1;k<=e;k++){
  const A=Array.from({length:3},()=>Array(e+1).fill(0)),pivots=[i,j,k],free=[];
  for(let r=0;r<3;r++){A[r][pivots[r]]=1;for(let c=pivots[r]+1;c<=e;c++)if(!pivots.includes(c))free.push([r,c]);}
  function visit(z){
   if(z<free.length){const [r,c]=free[z];for(let u=0;u<3;u++){A[r][c]=u;visit(z+1);}return;}
   if(A.every(row=>!row[e]))return;
   n++;
   const C=frob(A),g=gcd3(C),D=C.map(a=>rem(a,g,true)), d=Math.max(...D.map(a=>a.length))-1;
   if(d>12)return;
   low++; census[d]=(census[d]??0)+1;
   const G=gcd3(frob(D)); bestG=Math.max(bestG,G.length-1);
   let hits=0;
   for(const v of dirs){
    const j=v.indexOf(1),ks=[0,1,2].filter(k=>j!==k);
    if(gcd(...ks.map(k=>sub(D[k],D[j],v[k]))).length>1)hits++;
   }
   best=Math.max(best,hits);if(hits===13){hit13++; if(gcd3(A.map(row=>trim(row.slice()))).length===1)wins.push({e,A:A.map(x=>x.slice()),D});}
  }
  visit(0);
 }
 stats[e]={n,low,best,bestG,hit13,census};
}
console.log(JSON.stringify(stats));
const md=x=>(x%3+3)%3;
const mat=[];
for(let i=0;i<81;i++){const a=i%3,b=Math.floor(i/3)%3,c=Math.floor(i/9)%3,d=Math.floor(i/27)%3;if(md(a*d-b*c)&&[a,b,c,d].find(Boolean)===1)mat.push([a,b,c,d]);}
function mul(a,b){const z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=md(z[i+j]+a[i]*b[j]);return z;}
function pow(a,k){let r=[1];while(k--)r=mul(r,a);return r;}
function transf(A,e,[a,b,c,d]){
 const P=Array.from({length:e+1},(_,i)=>mul(pow([b,a],i),pow([d,c],e-i)));
 return A.map(row=>P.reduce((acc,p,i)=>acc.map((x,j)=>md(x+(p[j]??0)*(row[i]??0))),Array(e+1).fill(0)));
}
function key(A,e){
 const vals=[];
 for(let n=1;n<27;n++){
  let vals3=[n%3,Math.floor(n/3)%3,Math.floor(n/9)];
  if(vals3.find(Boolean)!==1)continue;
  const p=Array.from({length:e+1},(_,j)=>md(A.reduce((s,r,k)=>s+(r[j]??0)*vals3[k],0)));const c=p.find(Boolean); vals.push(p.reduceRight((s,a)=>s*3+md(c*a),0));
 }return vals.sort((a,b)=>a-b).join(",");
}
const g=new Map;
for(const w of wins){
 const orb=[...new Set(mat.map(M=>key(transf(w.A,w.e,M),w.e)))].sort();
 const tag=orb[0]; if(!g.has(tag))g.set(tag,{n:0,orbit:orb.length,example:w});
 g.get(tag).n++;
}
console.log(JSON.stringify({pgl:mat.length,groups:[...g].map(([k,{n,orbit,example}])=>({k,n,orbit,A:example.A,F:example.D.map(z=>z.reduceRight((s,x)=>3*s+x,0))}))}));
if(wins.length!==72 || mat.length!==24 || g.size!==9)throw Error('unexpected census');
```

This classifies the first finite-field failure of two traces in this chart. It does not assert that these curve types lift to an integral/global comparison.
