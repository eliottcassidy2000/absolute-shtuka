# The height-three selector obstruction has sharp universal repair budgets

For the [height-three integral four-coordinate example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ecfafe8fab2f561f27a1d827a6f013d3e6f8907a/research/polynomial-selector-height-three-exact-characteristic-rank-law.md), keep the original eight coordinates. The following repairs give a unit-valued tangent basis at every point over every finite field, including extensions:

| Allowed height of added affine forms | Minimum number of extra forms | One repair |
|---|---:|---|
| 1 | 3 | x₂−x₃+x₄, 1+x₁, 1+x₄ |
| 2 or larger | 2 | x₁+x₂−x₃, 2x₁−x₂−x₃−x₄ |

Height counts the constant as well as gradient coefficients. Among three-form height-one repairs, the displayed total of **five nonzero gradient entries** is also minimal. This concerns the finite selector, not a global height inequality or descent.

## Lower bounds at two small primes

At (0,1,0,0) and (0,0,1,0) mod 2 the original span has rank two, so a single form cannot repair it at any height. To rule out two height-one forms, keep each sign class once and discard constant-only forms. Testing the six deficient points mod 2 leaves exactly 20 unordered pairs. Every one fails at a point mod 3. Thus two residues that can be repaired separately do not imply that the same two height-one integer forms can repair both. For the five-entry lower bound, the same finite screen checks triples with at most four nonzero gradient entries on all original bad points in the six exceptional base fields.

## Exact all-prime certificate

Use the [residue-dependent basis dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/affine-unit-frames-as-residue-dependent-bases.md) and the [marked-minor test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/725aff9d7a2878cc3ee342e8300351d79d2a0b19/research/polynomial-values-all-dimensional-marked-minor-unit-selector.md). For every subset Z of forms required to vanish, compute the rank of the complementary gradients. If it is deficient, check that the affine equations marked by Z are inconsistent. This criterion is necessary even when other forms also vanish at a solution of Z: losing more gradients cannot improve rank. It is sufficient by choosing the exact zero set at a bad point.

Both tests are rank comparisons of submatrices of the matrix of all augmented rows (gradient, constant). Outside the prime factors of its nonzero minors, all ranks agree with their rational values, so the exhaustive check is finite. The three small forms introduce no new possible exceptional primes: the augmented matrix has only 2,3,5,7,11,13 as minor prime factors. For the two-form choice the list also has 17,23; neither introduces a failure. Since ranks and inconsistency are unchanged by field extension, the upper bounds apply to all extensions, not just base-field points.

```js
const A=[[-2,-2,3,2],[2,3,-3,-1],[3,1,-1,-2],[-3,-1,2,3]];
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
const C=I.concat(A), B=[0,0,0,0,1,1,1,1];
const dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0);
function rank(C,p){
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

const Q=[2,3,5,7,11,13].flatMap(bad), twoBad=Q.filter(q=>q[3]===2);
if(Q.map(q=>q[0]).length!==55||twoBad.length!==2||twoBad.some(q=>q[0]!==2))throw Error("rank-two points");
function forms(H){
 const out=[], b=2*H+1;
 for(let t=0;t<b**5;t++){
  const z=Array.from({length:5},(_,i)=>Math.floor(t/b**i)%b-H), g=z.slice(0,4), c=z[4];
  if(!g.some(Boolean)||z.find(Boolean)<0||(H===2&&z.every(v=>v%2===0)))continue;
  out.push({g,c});
 }return out;
}
const L=forms(1);
function works(S,qs){
 return qs.every(([p,x,M,r])=>{
  const N=S.filter(({g,c})=>(dot(g,x)+c)%p).map(z=>z.g);
  return N.length+r>=4&&rank(M.concat(N),p)===4;
 });
}
const q2=Q.filter(q=>q[0]===2),q3=Q.filter(q=>q[0]===3);
let pairs=0,joint=0;
for(let j=0;j<L.length;j++)for(let i=0;i<=j;i++){
 const S=[L[i],L[j]];
 if(works(S,q2)){pairs++;if(works(S,q3))joint++;}
}
if(pairs!==20||joint!==0)throw Error("height one pair");
const weight=S=>S.reduce((t,z)=>t+z.g.filter(Boolean).length,0);
let small=0;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){
 const S=[L[i],L[j],L[k]];if(weight(S)<5&&works(S,Q))small++;
}
if(small)throw Error("support");
const T=[{g:[0,1,-1,1],c:0},{g:[1,0,0,0],c:1},{g:[0,0,0,1],c:1}];
const U=[{g:[1,1,-1,0],c:0},{g:[2,-1,-1,-1],c:0}];
if(String(prove(T).P)!=="2,3,5,7,11,13"||String(prove(U).P)!=="2,3,5,7,11,13,17,23")throw Error("universal repair");
```
