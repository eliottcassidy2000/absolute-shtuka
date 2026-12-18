# Four marked names cannot repair the 15-name rank-eight example

**Scope.** Start with the [explicit rank-eight bank with three bad triple deletions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04d435ef82aa1bc9f7a860360c191660129da327/sources/witt-rank-eight-three-erasure-lift-away-from-three.md). No repair that pools at most four old names, freezes every other name, and mixes only inside the pooled factors can make every deletion of up to three names unimodular. This holds even when the pool can be replaced by arbitrarily many names. It is a lower bound for repairing this particular bank by this rule, not for all 15-name banks.

## What a pooled repair preserves

Write the original bank as integer matrices A and B with BA = I, so a row aᵢ of A and column bᵢ of B contribute one outer product bᵢaᵢ. For a marked old pool R of size k, allow any finite list of integer pairs (uᵢ,vᵢ) in Zᵏ, satisfying Σuᵢvᵢᵀ=Iₖ. Replace the pool by columns B_R uᵢ and rows vᵢᵀ A_R. This keeps the marked whole-frame identity exactly and includes arbitrary unimodular conjugation on the pool as well as padding. The result does not cover addition of directions outside either old factor bank, nor preservation only after rational coefficient changes.

For a frozen deletion S with |S|≤2 let M_S=I−B_S A_S. Its determinant is a unit. Write T_S=A_R M_S⁻¹ B_R, an integer k-by-k matrix. It is computed as P_RR+P_RS Q_SS⁻¹ P_SR with P=AB and Q=I−P. A new name u,v changes the deletion determinant relative to det(M_S) by the factor 1−vᵀT_Su. Consequently all passing names have vᵀT_Su∈{0,2}; these readouts sum to tr(T_S). A negative trace rules the pool out; a zero trace forces *every* name to read zero in that chart. This is the marked sign process used as a repair constraint, not merely as a histogram of deletions.

Now reduce candidate rank-one matrices uvᵀ modulo 3. Enumerate all nonzero directions u with their first nonzero coordinate 1, and all nonzero v. Filter them by the above one-name tests. Matrices reducing to zero do not affect the span. Necessarily Iₖ belongs to the span of the surviving candidates. One more piece of information is essential: the actual candidates must form a clique in a compatibility graph. For each frozen S of size ≤1, draw an edge between distinct candidate types exactly when the two-name determinant modulo 3 is nonzero at every such S:
    
    (1−vᵀT_Su)(1−v'ᵀT_Su') − (vᵀT_Su')(v'ᵀT_Su).

Repeated types cause no problem for this necessary test: just use the set of distinct nonzero types. Its span must still contain Iₖ. Searching maximal cliques suffices. This realizes a tournament-style relational read without forcing an orientation on an undirected compatibility test. It uses actual joint deletion determinants rather than independent permissions.

## Exact count

All 1,365 four-name pools were checked, including the ones omitting the shared bad name. Of these, 861 leave an original bad triple frozen, 60 fail an exact negative-trace test, and 405 more fail the one-name span test modulo 3. The remaining 39 yield 843 maximal cliques in total; none spans I₄. A smaller pool could be extended to size four by including untouched names as standard basis factors, so it fails as well.

The [marked-minor sign rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bedab7803a9a2e8e0bbe42181605ba8d0f3ccb44/sources/weil-witt-precommitted-erasure-marked-principal-minor-sign-process.md) supplies the signed starting point. The [Pasch trade comparison](https://github.com/eliottcassidy2000/math/blob/009f42ee057f73b4910a319b3d7967f6cad62a00/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md) is a complementary warning: unmarked pair totals do not determine an integral comparison. Here one-name admissibility plus linear span leaves 39 false positives; keeping labeled two-name compatibility eliminates them all.

For the source boundary, [Project 13, M62172, lines 56–108](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L108) constructs commuting operators, a commutative algebra realization and the characteristic-p power relation. This bank result does not supply a common integral frame for those operators. The next repair search must use at least five old names in this model or enlarge the allowed factor directions.

## Exact replay (JavaScript)

```js
const X=[[1,1,-1,0,1,0,0,0],[0,-1,-1,1,0,1,0,0],[0,0,-1,1,1,0,-1,0],[0,0,0,-1,1,1,0,1],[1,-1,1,0,0,-1,1,0],[0,-1,-1,1,0,0,-1,-1],[1,-1,0,1,0,0,0,-1]];
const Y=[[1,0,0,0,0,0,0],[0,-1,0,0,0,0,0],[0,0,-1,0,0,0,0],[0,0,0,-1,0,0,0],[-1,0,0,0,-1,0,0],[0,1,0,0,0,-1,0],[-1,0,1,0,0,0,-1],[1,1,0,-1,0,0,0]];
const A=[...Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>+(i===j))),...X];
const B=Y.map((row,i)=>[...Array.from({length:8},(_,j)=>+(i===j)-row.reduce((s,x,k)=>s+x*X[k][j],0)),...row]);
for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(B[i].reduce((s,x,k)=>s+x*A[k][j],0)!==+(i===j))throw Error('BA');
const Q=A.map((v,i)=>Array.from({length:15},(_,j)=>+(i===j)-v.reduce((s,x,k)=>s+x*B[k][j],0)));

const n=15,J=[];for(let i=0;i<n;i++){J.push([i]);for(let j=i+1;j<n;j++){J.push([i,j]);for(let k=j+1;k<n;k++)J.push([i,j,k]);}}
function det(Q,S){let [i,j,k]=S,a=Q[i][i];if(j===undefined)return a;const m=a*Q[j][j]-Q[i][j]*Q[j][i];if(k===undefined)return m;return m*Q[k][k]+Q[i][j]*Q[j][k]*Q[k][i]+Q[i][k]*Q[j][i]*Q[k][j]-Q[i][k]*Q[j][j]*Q[k][i]-a*Q[j][k]*Q[k][j];}
function defects(Q){return J.map(S=>[S,det(Q,S)]).filter(([S,z])=>Math.abs(z)!==1);}

function schur(R,S){return R.map(i=>R.map(j=>{const [u,v]=S, x=+(i===j)-Q[i][j];if(u===undefined)return x;if(v===undefined)return x+Q[i][u]*Q[u][j]/Q[u][u];return x+(Q[i][u]*(Q[v][v]*Q[u][j]-Q[u][v]*Q[v][j])+Q[i][v]*(Q[u][u]*Q[v][j]-Q[v][u]*Q[u][j]))/det(Q,S);}))}

function pool(R,p){const W=[[],...J.filter(S=>S.length<=2)].filter(S=>S.every(i=>!R.includes(i))).map(S=>[S,schur(R,S)]),k=R.length;
const tr=T=>T.reduce((a,r,i)=>a+r[i],0);if(W.some(([S,T])=>tr(T)<0))return [-1,false];
const mod=x=>((x%p)+p)%p, inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;};
function dec(x){return Array.from({length:k},()=>{let a=x%p;x=(x-a)/p;return a})}
const vectors=Array.from({length:p**k-1},(_,i)=>dec(i+1)), basis=[],id=Array.from({length:k*k},(_,i)=>+(i%(k+1)===0));
function reduce(x,add){for(let i=0;i<x.length;i++)if(x[i]){if(basis[i]){const c=x[i];x=x.map((a,j)=>mod(a-c*basis[i][j]));}else {if(add){const z=inv(x[i]);basis[i]=x.map(u=>mod(u*z));}return false;}}return true;}
let count=0;const bank=[];for(const U of vectors){if(U.find(x=>x)!==1)continue;const checks=W.map(([S,T])=>[tr(T),T.map(row=>mod(row.reduce((a,b,j)=>a+b*U[j],0)))]).filter(([t,R])=>R.some(Boolean)).sort((a,b)=>a[0]-b[0]);for(const V of vectors){if(checks.every(([t,R])=>{const z=mod(V.reduce((a,b,j)=>a+b*R[j],0));return z===0||(t>0&&z===2%p)})){count++;const C=U.flatMap(a=>V.map(b=>mod(a*b)));reduce(C,true);bank.push({U,V,C});}}}
return [count,reduce(id,false),bank,W];}

function compatible(R,p){const a=pool(R,p);if(!a[1])return [a[0],false,0];
const [n,_,bank,W]=a, mod=x=>((x%p)+p)%p, k=R.length,id=Array.from({length:k*k},(_,i)=>+(i%(k+1)===0));
const mats=W.filter(([S])=>S.length<=1).map(([,T])=>bank.map(x=>bank.map(y=>mod(x.V.reduce((a,b,i)=>a+b*T[i].reduce((c,d,j)=>c+d*y.U[j],0),0)))));
const adj=bank.map((_,i)=>bank.map((_,j)=>i!==j&&mats.every(M=>{let d=(1-M[i][i])*(1-M[j][j])-M[i][j]*M[j][i];return mod(d)!==0&&(p===3||[1,p-1].includes(mod(d)));})));
let cliques=0;
function spans(I){let piv=[];for(const i of [...I,-1]){let x=(i===-1?id:bank[i].C).slice();let good=true;for(let j=0;j<x.length;j++)if(x[j]){if(piv[j]){const c=x[j];x=x.map((a,k)=>mod(a-c*piv[j][k]));}else{if(i===-1)return false;let c=1;while(mod(c*x[j])!==1)c++;piv[j]=x.map(a=>mod(c*a));good=false;break;}}if(i===-1)return good;}return false;}
function bron(C,P,X){if(!P.length&&!X.length){cliques++;return spans(C);}
const u=P[0]??X[0];for(const i of P.filter(i=>!adj[u][i])){if(bron([...C,i],P.filter(j=>adj[i][j]),X.filter(j=>adj[i][j])))return true;P=P.filter(j=>j!==i);X=[...X,i];}return false;}
return [n,bron([],bank.map((_,i)=>i),[]),cliques];}

const bad=defects(Q);
if(JSON.stringify(bad)!=='[[[2,7,10],3],[[7,8,10],-3],[[9,10,11],3]]') throw Error("wrong fixture");
let frozen=0,trace=0,span=0,clique=0,maximal=0;
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)for(let l=k+1;l<15;l++){
 const R=[i,j,k,l];
 if(bad.some(([S])=>S.every(x=>!R.includes(x)))){frozen++;continue;}
 const [a,ok,m]=compatible(R,3);
 if(ok)throw Error("survives: "+R);
 if(a===-1)trace++;else if(m===0)span++;else {clique++;maximal+=m;}
}
const result=[frozen,trace,span,clique,maximal];
if(String(result)!=="861,60,405,39,843")throw Error(result);
console.log(result);

```
