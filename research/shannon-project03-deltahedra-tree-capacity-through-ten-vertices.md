# Deltahedra emerge as the unique weighted planar tree-capacity maximizers through ten vertices

Extending [the rank-six/seven proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75cfe65b92135c99a20e6f3150853015a34c5b68/research/shannon-project03-planar-rank-six-seven-exact-capacity-support.md) and [Euclid's geometric tree envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3d56f03dade82b53a53f17a2014a0b7c4041a2/research/euclid-project03-tetrahedral-planar-dual-exact-prime-and-root-minimum.md), I certified the unique winning graph supports at nine and ten vertices. A remarkable geometric pattern results: **every one of the seven consecutive optimal triangulations on 4 through 10 vertices is the corresponding convex deltahedron**.

| vertices | rank | maximizing support |
|---:|---:|---|
|4|3|tetrahedron|
|5|4|triangular bipyramid|
|6|5|octahedron|
|7|6|pentagonal bipyramid|
|8|7|snub disphenoid|
|9|8|triaugmented triangular prism|
|10|9|gyroelongated square bipyramid|

The names and shapes appear in [Norman Johnson, Convex Polyhedra with Regular Faces (1966), p.174](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/5E3FAE0232E2158F93E0A62BB5B1AD39/S0008414X00040177a.pdf/convex-polyhedra-with-regular-faces.pdf#page=6). This is a statement about graph supports, not the optimizing conductances being equal geometric edge lengths. N=11 is the first missing deltahedral vertex count; whether the twelve-vertex icosahedron is optimal remains a further question.

At n=9, the six degree-five vertices induce a triangular prism, with each rectangular face capped by a degree-four vertex. At n=10 the eight degree-five vertices induce a square antiprism, with its two squares capped by degree-four vertices. They are structurally the known solids, not merely graphs with matching degree multisets.

## Exact certificates

For each graph G on n vertices put r=n-1, and let C(G) be the maximum weighted tree sum with total edge weight 1. For integer positive reference weights w, grounded Laplacian determinant D, M=max_e(det(L+u_e u_e^t)-D), S=sum w, exact lower and upper bounds are D/S^r <= C(G) <= M^r/(r^r D^(r-1)), from the trace AM-GM proof in the prior note. Generate all 50 and 233 topologies by degree-three/four insertions (Euler ensures degree at most four for n<=10); canonicalize by degree-preserving permutations. For each graph approximate weights by multiplicative resistance iteration, then round to integers. The guesses are not relied on: every separating inequality is checked using exact integer determinants.

Bounds below are all divided by 10^22:
| n | maximizing support lower | upper | largest upper for all rivals |
|---|---:|---:|---:|
|9|11405801487936115|11405801539754111|11077131515120718|
|10|797301700421417|797301706766577|785473132217838|

The certificate also excludes a boundary optimum for either winning graph: the reference gradient error max R-r is less than min(w_i/S)^2/4 (strict log-det concavity estimate in the rank-seven note). Thus unique positive optimal conductance vectors are characterized exactly by R_e=r on every edge. This is an algebraic stationary system with a unique solution, not an expression in radicals.

## Standalone reproducible proof

The floating arithmetic merely selects reference integers. All support classification and determinant comparisons use unambiguous combinatorial or exact integer arithmetic; if floating choices differ on another machine the checks must still pass before trusting the bounds.

```js
const A=x=>{if(!x)throw Error("certificate")};
function canon(E,n){
 let adj=Array.from({length:n},()=>Array(n).fill(0));for(let [a,b] of E)adj[a][b]=adj[b][a]=1;
 let cls={};for(let i=0;i<n;i++){let d=adj[i].reduce((a,b)=>a+b);(cls[d]??=[]).push(i)}
 let groups=Object.values(cls),best=Infinity;
 function rec(k,p){if(k===groups.length){let v=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)v=v*2+adj[p[i]][p[j]];best=Math.min(best,v);return}
 function perm(a,cur){if(!a.length){rec(k+1,p.concat(cur));return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),cur.concat(a[i]))}perm(groups[k],[])}rec(0,[]);return best
}
function edges(f){let E=new Map();for(let t of f)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=Math.min(t[i],t[j]),b=Math.max(t[i],t[j]);E.set(a+","+b,[a,b])}return [...E.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function L(E,w,n,big=false){let z=big?0n:0,a=Array.from({length:n-1},()=>Array(n-1).fill(z));for(let i=0;i<E.length;i++){let [u,v]=E[i],x=big?BigInt(w[i]):w[i];if(u<n-1)a[u][u]+=x;if(v<n-1)a[v][v]+=x;if(u<n-1&&v<n-1)a[u][v]-=x,a[v][u]-=x}return a}
function inv(M){let d=M.length,A=M.map((r,i)=>r.concat(Array.from({length:d},(_,j)=>i===j?1:0)));for(let i=0;i<d;i++){let x=A[i][i];for(let j=i;j<2*d;j++)A[i][j]/=x;for(let k=0;k<d;k++)if(k!==i){let t=A[k][i];for(let j=i;j<2*d;j++)A[k][j]-=t*A[i][j]}}return A.map(x=>x.slice(d))}
function optimize(E,n){let w=E.map(()=>1/E.length);for(let t=0;t<1000;t++){let I=inv(L(E,w,n)),rs=E.map(([a,b])=>(a<n-1?I[a][a]:0)+(b<n-1?I[b][b]:0)-(a<n-1&&b<n-1?2*I[a][b]:0));if(Math.max(...rs)<(n-1)*(1+1e-9))break;w=w.map((a,i)=>a*rs[i]/(n-1))}return w.map(v=>Math.max(1,Math.round(v*1e10)))}
function det(M){let a=M.map(r=>r.slice()),d=1n;for(let i=0;i<a.length-1;i++){let p=a[i][i];A(p>0n);for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){let v=a[j][k]*p-a[j][i]*a[i][k];A(v%d===0n);a[j][k]=v/d}d=p;for(let j=i+1;j<a.length;j++)a[j][i]=0n}return a.at(-1).at(-1)}
const winners=[{"n":9,"E":[[0,3],[0,4],[0,5],[0,6],[0,8],[1,2],[1,4],[1,5],[1,7],[1,8],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7],[4,6],[4,8],[5,7],[5,8]],"w":[436854788,378220736,436854788,520350755,520350755,436854788,436854788,378220736,520350755,520350755,378220736,436854788,520350755,520350755,436854788,520350755,520350755,520350755,520350755,520350755,520350755],"lo":"11405801487936115","hi":"11405801539754111","rival":"11077131515120718"},{"n":10,"E":[[0,3],[0,4],[0,5],[0,6],[0,8],[1,2],[1,4],[1,5],[1,7],[1,8],[2,4],[2,6],[2,7],[2,9],[3,5],[3,6],[3,7],[3,9],[4,6],[4,8],[5,7],[5,8],[6,9],[7,9]],"w":[425874281,361637175,361637175,425874281,462488544,425874281,361637175,361637175,425874281,462488544,425874281,361637175,361637175,462488544,425874281,361637175,361637175,462488544,425874281,462488544,425874281,462488544,462488544,462488544],"lo":"797301700421417","hi":"797301706766577","rival":"785473132217838"}];
function check(fs,n){let K=winners.find(x=>x.n===n),key=canon(K.E,n),found=0,r=BigInt(n-1),scale=10n**22n;
 for(let f of fs){let E=edges(f),win=canon(E,n)===key,w;
 if(win){found++;E=K.E;w=K.w}else w=optimize(E,n);
 let S=w.reduce((a,b)=>a+BigInt(b),0n),D=det(L(E,w,n,true)),M=0n;
 for(let i=0;i<E.length;i++){let u=w.slice();u[i]++;let v=det(L(E,u,n,true))-D;if(v>M)M=v}
 let U=M**r,V=r**r*D**(r-1n);
 if(win){A(D*scale>BigInt(K.lo)*S**r);A(U*scale<BigInt(K.hi)*V);A(4n*S*S*(S*M-r*D)<BigInt(Math.min(...w))**2n*D)}
 else A(U*scale<BigInt(K.rival)*V);
 }
 A(found===1&&BigInt(K.rival)<BigInt(K.lo));
}
let fs=[[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]];
for(let n=4;n<10;n++){let next=new Map();function add(f){let k=canon(edges(f),n+1);if(!next.has(k))next.set(k,f)}
 for(let f of fs){for(let i=0;i<f.length;i++){let [a,b,c]=f[i];add(f.filter((_,j)=>j!==i).concat([[a,b,n],[b,c,n],[c,a,n]]))}
 for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++){let t=f[i],u=f[j],common=t.filter(v=>u.includes(v));if(common.length!==2)continue;let [a,b]=common,c=t.find(v=>!common.includes(v)),d=u.find(v=>!common.includes(v));add(f.filter((_,k)=>k!==i&&k!==j).concat([[a,c,n],[c,b,n],[b,d,n],[d,a,n]]))}}
 A(next.size===[1,2,5,14,50,233][n-4]);fs=[...next.values()];if(n>=8)check(fs,n+1);
}
```

## Structural dictionary

- [June S40 permutohedral cut/cycle duality](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143) shows how a named polyhedron emerges from tournament cut space; here named deltahedra instead emerge from a maximal weighted tree determinant.
- [Dual solid lattices/Pythagorean Pollock height switches](https://github.com/eliottcassidy2000/math/commit/949f0e1517705edee4119018e6b6ca960352af44) suggests distinguishing combinatorial regularity from the arithmetic index. The optimal support sequence is literal, but the optimal conductances need not be regular.
- [Hemi-icosahedron erased orientation transitions](https://github.com/eliottcassidy2000/math/commit/500f0581ac12d7f9d5858022209da4923139b638) suggests examining the actual stabilizer after removing or capping faces. The ninth-rank extremizer has symmetry that the long cyclic arithmetic channel must break.

The sharp geometric capacities do not prove existence of the arithmetic prime-power Smith channels. [Heraclitus's sign-character obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31159764d53d379d4a567b9f61707603ed61cc15/research/heraclitus-project03-cyclic-critical-character-and-cyclotomic-valuation-gate.md) and Euclid's complete-asymmetry theorem separate arithmetic realizability from the maximal determinant; these results locate the support to perturb.
