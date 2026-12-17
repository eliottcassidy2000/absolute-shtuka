# Exactly three common height-one repair triples for the two integral selectors

Keep the existing coordinates in both the height-three frame and the [integral lift of the dense mod-7 frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7bd576b7566812c405d42027bad92cc61fdec061/research/polynomial-selector-four-coordinate-small-prime-and-height-strata.md). At height one there are **exactly three** common repair triples, counting up to permutations of the three forms and independent sign changes. All are homogeneous:

| Forms | Nonzero gradient entries |
|---|---:|
| x₁−x₄; x₁+x₂+x₃; x₂−x₃+x₄ | 8 |
| x₁+x₄; x₁+x₂+x₃; x₂−x₃+x₄ | 8 |
| x₁+x₂−x₄; x₁+x₃−x₄; x₂+x₃+x₄ | 9 |

In particular, the [known common triple](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cae88817e7bfe4bbdc2c2591b7d41605486db379/research/project11-affine-selectors-two-private-three-common-integral-repairs.md) is sparsity-optimal but not unique. No height-one triple with a nonzero constant repairs both.

Normalize each potentially useful form by making its first nonzero coefficient positive. Forms with zero gradient and repeated forms cannot help a minimal triple; more strongly, the same small-field screen already excludes common two-form banks. On the six base fields of characteristics 2,3,5,7,11,13, check the 114 originally deficient point/frame cases. The proposed forms need nonzero value and must raise the original span jointly to rank four. The screen leaves exactly two triples of weight 8 and one of weight 9. For each, test all zero patterns of the enlarged frame at every prime dividing a nonzero minor of its augmented matrix, and over the rationals for all remaining characteristics. In every case, a deficient complementary gradient span has inconsistent required zeros. The comparison uses only ranks of integer matrices, so it also certifies every residue extension. The integer selector is repaired, not the imported global height estimate.

```js
const A=[[-2,-2,3,2],[2,3,-3,-1],[3,1,-1,-2],[-3,-1,2,3]];
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
let C=I.concat(A), B=[0,0,0,0,1,1,1,1];
const dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0);
function rank(C,p){
 if(!p){let a=C.map(r=>r.map(BigInt)),n=0;for(let j=0;j<(a[0]?.length??0)&&n<a.length;j++){let i=a.findIndex((r,k)=>k>=n&&r[j]!==0n);if(i<0)continue;[a[i],a[n]]=[a[n],a[i]];for(let k=n+1;k<a.length;k++)if(a[k][j]!==0n){let u=a[n][j],v=a[k][j];a[k]=a[k].map((x,l)=>u*x-v*a[n][l]);}n++;}return n;}
 let a=C.map(r=>r.map(x=>p?((x%p+p)%p):x)),n=0;
 for(let j=0;j<(a[0]?.length??0)&&n<a.length;j++){
  const i=a.findIndex((r,k)=>k>=n&&r[j]);if(i<0)continue;
  [a[i],a[n]]=[a[n],a[i]];
  for(let ii=n+1;ii<a.length;ii++)if(a[ii][j]){const u=a[n][j],v=a[ii][j];a[ii]=a[ii].map((x,k)=>{const y=u*x-v*a[n][k];return p?(y%p+p)%p:y});}
  n++;
 }
 return n;
}
function bad(p){
 const Q=[];
 for(let j=0;j<p**4;j++){
 const x=I.map((_,i)=>Math.floor(j/p**i)%p),F=C.filter((r,i)=>(dot(r,x)+B[i])%p),r=rank(F,p);
 if(r<4)Q.push([p,x,F,r]);}
 return Q;
}

const comb=(n,k,start=0)=>k===0?[[]]:Array.from({length:n-start-k+1},(_,i)=>i+start).flatMap(j=>comb(n,k-1,j+1).map(l=>[j,...l]));
const det=M=>!M.length?1:M[0].reduce((s,x,i)=>s+(-1)**i*x*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
function affected(H){
 const P=new Set;
 for(let k=1;k<=5;k++)for(const i of comb(H.length,k))for(const j of comb(5,k)){
  let z=Math.abs(det(i.map(u=>j.map(v=>H[u][v]))));
  for(let p=2;p<=z;p++)if(z%p===0){P.add(p);while(z%p===0)z/=p;}
 }
 return [...P].sort((a,b)=>a-b);
}
function prove(S){
 const V=C.concat(S.map(z=>z.g)),H=V.map((g,i)=>[...g,i<8?B[i]:S[i-8].c]),P=affected(H);
 for(const p of [2,3,5,7,11,13,0,...P.filter(p=>p>13)])for(let j=0;j<1<<V.length;j++){
  const F=V.filter((_,i)=>!(j>>i&1));if(rank(F,p)===4)continue;
  const K=H.filter((_,i)=>j>>i&1);
  if(rank(K,p)===rank(K.map(r=>r.slice(0,4)),p))return {fail:[p,j]};
 }
 return {P};
}


const A7=[[-8,-4,9,4],[-5,4,6,-4],[-3,-9,5,8],[-2,-6,4,5]];
const P=[2,3,5,7,11,13];
const Q1=P.flatMap(bad);C=I.concat(A7);const Q2=P.flatMap(bad);const Q=Q1.concat(Q2),L=[];
for(let t=0;t<243;t++){const z=Array.from({length:5},(_,j)=>Math.floor(t/3**j)%3-1), c=z[4],g=z.slice(0,4);
if(g.some(Boolean)&&z.find(Boolean)>0)L.push({c,g,w:g.filter(Boolean).length});}
const masks=L.map(({g,c})=>Q.map(([p,x,M,r])=>(dot(g,x)+c)%p&&rank(M.concat([g]),p)>r));
let bins=Array(13).fill(0),G=[];
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){
 if(!Q.every(([p,x,M,r],t)=>{
 if(r===3)return masks[i][t]||masks[j][t]||masks[k][t];
 const a=[i,j,k].filter(z=>masks[z][t]).map(z=>L[z].g);
 return a.length>=4-r&&rank(M.concat(a),p)===4;
 }))continue;
 let S=[L[i],L[j],L[k]],w=S.reduce((s,z)=>s+z.w,0);bins[w]++;G.push({S,w});
}
G.sort((a,b)=>a.w-b.w);
if(Q.length!==114||String(bins)!=="0,0,0,0,0,0,0,0,2,1,0,0,0")throw Error("small-field screen");
let hits=[];for(const {S,w} of G){C=I.concat(A);const c1=prove(S);if(!c1.P)continue;C=I.concat(A7);const c2=prove(S);if(c2.P){hits.push({S,w,c1,c2});if(hits.length===3)break;}}
if(hits.length!==3)throw Error("all-prime scan");
text(hits);
```
