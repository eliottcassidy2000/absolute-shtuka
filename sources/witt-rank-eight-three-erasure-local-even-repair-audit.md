# The three-defect trace lift admits no two-entry even repair in its systematic chart

Start from the explicit matrices X,Y in the [15-name, three-defect lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04d435ef82aa1bc9f7a860360c191660129da327/sources/witt-rank-eight-three-erasure-lift-away-from-three.md), retaining its systematic form A=[I;X], B=[I−YX,Y]. Change one or two *distinct* entries by +2 or −2, allowing either matrix. Among these 25,088 perturbations none reduces the total number of nonunit principal deletion minors of sizes one through three below the original three. This preserves idempotence and the binary trace pattern automatically, but is only an exact local exclusion in the chosen coordinates. It allows neither a magnitude-four change nor a larger neighborhood and does not establish local minimality under change of chart.

Replay the certificate below after the definitions of X,Y from the linked note. It avoids searching arbitrary integer idempotents and computes all affected signs rather than only the three original defects.
```js
function cost(X,Y){
 const A=[...Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>+(i===j))),...X];
 const B=Y.map((v,i)=>[...Array.from({length:8},(_,j)=>+(i===j)-v.reduce((s,x,k)=>s+x*X[k][j],0)),...v]);
 const Q=A.map((v,i)=>Array.from({length:15},(_,j)=>+(i===j)-v.reduce((s,x,k)=>s+x*B[k][j],0)));
 let s=0;
 for(let i=0;i<15;i++){
  s+=Math.abs(Q[i][i])!==1;
  for(let j=i+1;j<15;j++){
   const m=Q[i][i]*Q[j][j]-Q[i][j]*Q[j][i];s+=Math.abs(m)!==1;
   for(let k=j+1;k<15;k++)s+=Math.abs(m*Q[k][k]
    +Q[i][j]*Q[j][k]*Q[k][i]+Q[i][k]*Q[j][i]*Q[k][j]
    -Q[i][k]*Q[j][j]*Q[k][i]-Q[i][i]*Q[j][k]*Q[k][j])!==1;
  }
 }
 return s;
}
const M=[X,Y], moves=[];
for(let d=0;d<2;d++)for(let i=0;i<M[d].length;i++)for(let j=0;j<M[d][i].length;j++)moves.push([M[d][i],j]);
let n=0;
for(let a=0;a<moves.length;a++)for(const s of [-2,2]){
 const [u,j]=moves[a];u[j]+=s;
 if(cost(X,Y)<3)throw Error('one-entry repair');n++;
 for(let b=a+1;b<moves.length;b++)for(const t of [-2,2]){
  const [v,k]=moves[b];v[k]+=t;
  if(cost(X,Y)<3)throw Error('two-entry repair');n++;v[k]-=t;
 }
 u[j]-=s;
}
if(n!==25088||cost(X,Y)!==3)throw Error('census');
```
The operational inference is narrow: three defects sharing an address do not automatically admit a correction involving two parity-preserving named matrix entries.
