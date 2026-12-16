# Seven marked-infinity types at the ternary projective minimum

Over F₃, the minimum degree for a primitive triple giving a morphism P¹→P² whose image contains all thirteen F₃-directions is **11** when a closed preimage at infinity counts. There are exactly **two F₃-projective equivalence classes** at degree 11. If all thirteen directions must have a *finite* closed preimage, the minimum instead is 12, with [exactly nine classes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d74982149110e34f4595626fa3a8d258c9363dba/sources/project04-ternary-degree12-all-nine-projective-types.md). Here the morphisms and their image curves have the same degree. [The projective and affine minima and unmarked census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63b99c2d04883c51c0c42295bf0a79b9092eed03/sources/project04-ternary-minimal-plane-filling-curve-classification.md) were previously computed. The new marked result is that the projective minimum has exactly **seven** types once the parameter at infinity is part of the data, and in all seven types that mark erases a direction.

## Bounds and exact classification

With infinity included, the cheapest total degree for thirteen distinct closed points is 4+6+18=28: there are four rational points, three quadratic places, and thereafter cubics. When the degree L is at most 11, the Frobenius determinant of (F,F^[3],F') again vanishes. As a section on P¹ it has degree (3+2)L−2; this follows by the coordinate substitution T=1/s and cancellation of the derivative of the scaling factor in the row proportional to F. Its local order is at least two at every selected place, including infinity, while 5L−2≤53<56. The divisor of the gcd of the homogeneous cross product has degree at least 28 and total cross-product degree 4L. Taking the primitive cube root thus gives a dual of degree at most floor((44−28)/3)=5. For L≤10 the same bound is floor((40−28)/3)=4.

For the degree-five branch at L=11: the finite chosen places cost at least 27 in degree. Indeed if infinity is one of them, twelve finite places have minimum degree 3+6+18=27; if not, thirteen cost 30. The leading terms of the cross product vanish at infinity, so the affine bound for its remaining degree is 43−27=16; a degree-five primitive dual would have a cross-product common divisor of degree between 27 and 28, and is included in the replay below.

The exhaustive replay enumerates all dual degrees up to **five**. It uses the same dual reconstruction as the [affine exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md), but permits the leading coefficient direction to count. A primitive target triple hit at infinity still defines a marked projective direction there, even though no finite irreducible records it. Birationality follows by the line-incidence calculation in the nine-type classification, so the parameter orbit census is the projective curve census.

At the minimum degree every one of the four F₃-rational parameters is the **only** closed preimage of its direction. Otherwise send that rational parameter to infinity by a projective change: the other closed preimage stays finite, and all thirteen directions then have finite preimages, contradicting the affine lower bound. This also shows why no choice of affine chart can recover the erased direction at degree eleven.

## Marked count

The two unmarked orbits have 12 and 24 subspaces. Their stabilizers in the 24-element parameter group are, respectively, the involution T↦−T together with the identity, and the identity alone (verified on the representatives below). The first permutes 1 and −1 while fixing 0 and infinity; it has three orbits on P¹(F₃). The second has four. Therefore the two unmarked types split **3+4=7** ways under a distinguished rational parameter. In comparison, the [degree-12 finite chart has twelve marked types](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43a14ba9d8939e07c2e41a34a3737c80b0afd549/sources/project04-ternary-degree-twelve-marked-infinity-and-contacts.md), all eligible to omit the mark. The marks have opposite roles at the two degrees: **every** rational parameter is indispensable at degree 11; the charts counted at degree 12 were selected to make the marked parameter dispensable.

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
   if(d>11)return;
   low++; census[d]=(census[d]??0)+1;
   const G=gcd3(frob(D)); bestG=Math.max(bestG,G.length-1);
   let hits=0;
   for(const v of dirs){
    const j=v.indexOf(1),ks=[0,1,2].filter(k=>j!==k);
    const finite=gcd(...ks.map(k=>sub(D[k],D[j],v[k]))).length>1;const inf=(D[j][d]??0)!==0&&ks.every(k=>(D[k][d]??0)===mod((D[j][d]??0)*v[k]));if(finite||inf)hits++;
   }
   best=Math.max(best,hits);if(hits===13){hit13++;if(gcd3(A.map(a=>trim(a.slice()))).length===1)wins.push({e,A:A.map(x=>x.slice()),D});}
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
for(const A of [[[1,0,0,0,1],[0,1,0,0,0],[0,0,1,0,2]],[[1,0,0,0,2],[0,1,0,0,1],[0,0,1,0,0]]]){
 const e=4,X=key(A,e), G=mat.filter(M=>key(transf(A,e,M),e)===X);
 function image([a,b,c,d],t){if(t===3)return c===0?3:md(a*c);const n=md(a*t+b),k=md(c*t+d);return k===0?3:md(n*k);}
 let orbits=[];for(let t=0;t<4;t++)if(!orbits.some(s=>s.includes(t)))orbits.push([...new Set(G.map(M=>image(M,t)))]);
 console.log(JSON.stringify({G,orbits}));
}
```
