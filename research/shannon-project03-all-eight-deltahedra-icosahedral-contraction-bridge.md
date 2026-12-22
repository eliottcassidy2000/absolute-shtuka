# All eight deltahedra and the missing eleven-vertex bridge: sharp weighted planar tree capacity through twelve vertices

This completes the finite geometric test begun in [the seven-deltahedra note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83489fdd2e6c010b2682dededf1d8ff3d4945853/research/shannon-project03-deltahedra-tree-capacity-through-ten-vertices.md). **All eight convex deltahedra are the unique optimizing supports at their own vertex counts. The intervening eleven-vertex optimum is the edge-contracted icosahedron.** In particular the missing deltahedron is filled by a single canonical edge contraction, not a different family of polyhedra.

This is a local weighted spanning-tree extremum, with exact rational proof and no claim about the global absolute shtuka. It fits [Heraclitus's label-versus-actual determinant distinction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d0748c4f34c3dba2e62f2cf24fdd5d0b26852f6/research/heraclitus-project03-rank-six-label-capacity-double-nonplanar-equality-obstruction.md): these are sharp planar support capacities, not nonplanar label envelopes.

| vertices | unique optimizing support |
|---:|---|
|4|tetrahedron|
|5|triangular bipyramid|
|6|octahedron|
|7|pentagonal bipyramid|
|8|snub disphenoid|
|9|triaugmented triangular prism|
|10|gyroelongated square bipyramid|
|11|icosahedron with one edge contracted and parallel edges merged|
|12|icosahedron|

The new n=11 graph has degree sequence (4,4,5^8,6): contract an icosahedral edge joining two degree-five vertices. They share two neighbors, whose degrees each fall to four; the merged vertex has degree six. The explicit isomorphism below, not merely degree count, certifies the identification. In discrete Euler curvature units k(v)=6-deg(v), the contraction replaces four adjacent unit marks (two endpoints and two common neighbors) by (0,2,2), keeping their total 4 and the other eight unit marks unchanged. Thus the eleven-vertex gap is an exact local curvature redistribution inside the twelve-unit sphere budget. At n=12 the optimal normalized weights are uniform. Its exact capacity is 5184000/30^11 = 2.926383173296753543...e-10; the integer tree count 5184000 comes directly from its grounded Laplacian. The n=11 coefficient lies between 49499475359582123777/10^28 and 49499475696914813130/10^28 (about 4.94994754e-9); strict log-det concavity and a gradient-gap certificate give a unique interior optimizer. Its algebraic conductance system is R_e=10, total weight=1. Rival capacities are strictly smaller; the exact support comparison at n=11 and n=12 covers 1249 and 7595 triangulations, respectively.

## Exhaustion and certificate

For 11 vertices Euler gives degree <=4 as in the prior note. At 12 vertices it gives degree <=5. Delete a degree-five vertex: its link is a pentagon and at most two diagonals already exist in the exterior disk. Among the five pentagon triangulations each diagonal belongs to exactly two, so at least one triangulation uses no existing diagonal. Reverse that operation by replacing a three-triangle disk with the five triangles meeting the new vertex. This yields an exhaustive inductive generator. Individualization-refinement is merely a faster exact canonicalization: recursively refine colors by neighbor color multisets; for a non-singleton cell branch over every possible marked vertex before further refinement. The final canonical adjacency is the lexicographically minimal code over these branches; graph-isomorphic inputs have the same code and distinct canonical codes cannot merge distinct graphs. For this range three 24-bit words suffice to encode every adjacency.

The weighted graph bound remains the trace AM-GM certificate with M largest adjugate edge form, D grounded determinant, r=n-1: C(G)<=M^r/(r^r D^(r-1)), and C(G)>=D/S^r for sum S of reference weights. Instead of doing a determinant per resistance, fraction-free Gauss-Jordan computes the adjugate and determinant together. The exact arithmetic checks below validate the chosen integer weights. The floating optimization selects candidates only, never proves an inequality. The lower bound for n=11 together with max-resistance error and strong concavity proves interiority, as in the earlier certificate. At n=12 uniform gives exact equality in the upper bound. No assumption of geometric regularity is used in the exhaustion.

```js
const A=x=>{if(!x)throw Error("certificate")};
const winners=[{"n":11,"E":[[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,8],[3,5],[3,6],[3,9],[4,7],[4,8],[4,10],[5,7],[5,9],[6,8],[6,9],[7,10],[8,10]],"w":[298304534,298304534,298304534,298304534,405820878,405820878,350699231,379509291,379509291,361981221,361981221,379509291,379509291,361981221,361981221,334470570,334470570,405820877,334470570,334470570,405820877,411365700,426555848,411365700,426555848,426555848,426555848],"lo":"49499475359582123777","hi":"49499475696914813130","gate":"49499450000000000000"},{"n":12,"E":[[0,6],[0,8],[0,9],[0,10],[0,11],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,8],[3,5],[3,6],[3,9],[4,7],[4,8],[4,10],[5,7],[5,9],[5,11],[6,8],[6,9],[7,10],[7,11],[8,10],[9,11],[10,11]],"w":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"lo":"2926383173296753543","hi":"2926383173296753544","gate":"2926382000000000000"}];
const perm=[0,1,6,4,5,2,9,3,10,7,8];
function edges(f){let E=new Map();for(let t of f)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=Math.min(t[i],t[j]),b=Math.max(t[i],t[j]);E.set(20*a+b,[a,b])}return [...E.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function canon(E,n){let nb=Array.from({length:n},()=>[]),adj=Array.from({length:n},()=>Array(n).fill(0));for(let [a,b] of E){nb[a].push(b);nb[b].push(a);adj[a][b]=adj[b][a]=1}
 function refine(col){while(true){let sig=nb.map((nb,i)=>col[i]+":"+nb.map(j=>col[j]).sort((a,b)=>a-b).join(",")),sc=[...new Set(sig)].sort(),newc=sig.map(s=>sc.indexOf(s)),prev=new Set(col).size;col=newc;if(sc.length===prev)return col}}
 let best=[Infinity,Infinity,Infinity];
 function rec(col){col=refine(col);let groups=Array.from({length:Math.max(...col)+1},()=>[]);for(let i=0;i<n;i++)groups[col[i]].push(i);let split=groups.filter(g=>g.length>1).sort((a,b)=>a.length-b.length)[0];
 if(!split){let p=groups.flat(),v=[0,0,0],s=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=Math.floor(s/24);v[a]=2*v[a]+adj[p[i]][p[j]];s++}if(v[0]<best[0]||(v[0]===best[0]&&(v[1]<best[1]||(v[1]===best[1]&&v[2]<best[2]))))best=v;return}
 for(let u of split){let c=col.slice();c[u]=groups.length;rec(c)}
 }rec(nb.map(a=>a.length));return best.join(":")
}
function L(E,w,n,big=false){let z=big?0n:0,a=Array.from({length:n-1},()=>Array(n-1).fill(z));for(let i=0;i<E.length;i++){let [u,v]=E[i],x=big?BigInt(w[i]):w[i];if(u<n-1)a[u][u]+=x;if(v<n-1)a[v][v]+=x;if(u<n-1&&v<n-1)a[u][v]-=x,a[v][u]-=x}return a}
function inv(M){let d=M.length,A=M.map((r,i)=>r.concat(Array.from({length:d},(_,j)=>i===j?1:0))),det=1;for(let i=0;i<d;i++){let x=A[i][i];det*=x;for(let j=i;j<2*d;j++)A[i][j]/=x;for(let k=0;k<d;k++)if(k!==i){let t=A[k][i];for(let j=i;j<2*d;j++)A[k][j]-=t*A[i][j]}}return {det,I:A.map(x=>x.slice(d))}}
function optimize(E,n,gate){let w=E.map(()=>1/E.length);for(let t=0;t<1000;t++){let {det,I}=inv(L(E,w,n)),rs=E.map(([a,b])=>(a<n-1?I[a][a]:0)+(b<n-1?I[b][b]:0)-(a<n-1&&b<n-1?2*I[a][b]:0));let max=Math.max(...rs);if(det*(max/(n-1))**(n-1)<gate*(1-1e-8)||max<(n-1)*(1+1e-10))break;w=w.map((a,i)=>a*rs[i]/(n-1))}return w.map(v=>Math.max(1,Math.round(v*1e10)))}
function adjdet(M){let n=M.length,Aa=M.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>i===j?1n:0n))),d=1n;for(let k=0;k<n;k++){let p=Aa[k][k];A(p>0n);for(let i=0;i<n;i++)if(i!==k){let t=Aa[i][k];for(let j=0;j<2*n;j++)if(j!==k){let v=p*Aa[i][j]-t*Aa[k][j];A(v%d===0n);Aa[i][j]=v/d}Aa[i][k]=0n}d=p}return {D:d,adj:Aa.map(x=>x.slice(n))}}
function check(fs,n){let K=winners.find(x=>x.n===n),key=canon(K.E,n),found=0,r=BigInt(n-1),scale=10n**28n;
 for(let f of fs){let E=edges(f),win=canon(E,n)===key,w;if(win){found++;E=K.E;w=K.w}else w=optimize(E,n,Number(K.gate)/1e28);
 let S=w.reduce((a,b)=>a+BigInt(b),0n),{D,adj}=adjdet(L(E,w,n,true)),M=0n;
 for(let [a,b] of E){let v=(a<n-1?adj[a][a]:0n)+(b<n-1?adj[b][b]:0n)-(a<n-1&&b<n-1?adj[a][b]+adj[b][a]:0n);if(v>M)M=v}
 let U=M**r,V=r**r*D**(r-1n);
 if(win){A(D*scale>BigInt(K.lo)*S**r);A(U*scale<BigInt(K.hi)*V);A(4n*S*S*(S*M-r*D)<BigInt(Math.min(...w))**2n*D);if(n===12)A(D===5184000n&&S===30n&&S*M===r*D)}
 else A(U*scale<BigInt(K.gate)*V);
 }
 A(found===1&&BigInt(K.gate)<BigInt(K.lo));
}
let fs=[[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]];
for(let n=4;n<12;n++){let next=new Map();function add(f){let k=canon(edges(f),n+1);if(!next.has(k))next.set(k,f)}
 for(let f of fs){let dual=Array.from({length:f.length},()=>[]);
 for(let i=0;i<f.length;i++){let [a,b,c]=f[i];add(f.filter((_,j)=>j!==i).concat([[a,b,n],[b,c,n],[c,a,n]]))}
 for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++){let t=f[i],u=f[j],common=t.filter(v=>u.includes(v));if(common.length!==2)continue;dual[i].push(j);dual[j].push(i);let [a,b]=common,c=t.find(v=>!common.includes(v)),d=u.find(v=>!common.includes(v));add(f.filter((_,k)=>k!==i&&k!==j).concat([[a,c,n],[c,b,n],[b,d,n],[d,a,n]]))}
 if(n===11)for(let i=0;i<f.length;i++)for(let j=0;j<dual[i].length;j++)for(let k=j+1;k<dual[i].length;k++){
 let ids=[i,dual[i][j],dual[i][k]],T=ids.map(i=>f[i]),vs=new Set(T.flat());if(vs.size!==5)continue;let m=new Map();for(let t of T)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){let u=Math.min(t[a],t[b]),v=Math.max(t[a],t[b]),key=20*u+v;m.set(key,(m.get(key)??0)+1)}
 let bd=[...m].filter(([_,v])=>v===1).map(([s])=>[Math.floor(s/20),s%20]);if(bd.length!==5||[...vs].some(v=>bd.filter(e=>e.includes(v)).length!==2))continue;add(f.filter((_,k)=>!ids.includes(k)).concat(bd.map(([a,b])=>[a,b,n])));
 }}
 A(next.size===[1,2,5,14,50,233,1249,7595][n-4]);fs=[...next.values()];if(n>=10)check(fs,n+1);
}
// explicit contraction 0–6 in the twelve-vertex winner
let C=new Set(),map=i=>i===6?0:i>6?i-1:i;
for(let [u,v] of winners[1].E){u=map(u);v=map(v);if(u!==v)C.add(20*Math.min(u,v)+Math.max(u,v))}
A(C.size===27&&new Set(perm).size===11&&winners[0].E.every(([u,v])=>C.has(20*Math.min(perm[u],perm[v])+Math.max(perm[u],perm[v]))));
```

Three archive routes:
- [March S38 tournament edge deletion-contraction](https://github.com/eliottcassidy2000/math/commit/c2c45c847adc9a1f8c003c703ff27ee93dd4189a) distinguishes the actual contracted graph from its starting category; here the eleven-vertex bridge is a literal simple contraction of the icosahedron, not a numerical analogy.
- [Petersen four-thirds collar contraction](https://github.com/eliottcassidy2000/math/commit/1b15a6fab463bdc5aa5a43f8f4c09d426e927d4b) suggests retaining marked incidence through the dimension reduction.
- [Icosahedral ternary/quinary orthogonality costs](https://github.com/eliottcassidy2000/math/commit/c33eca0a1d6130dfb4a98f3053d1195834df87a1) distinguishes the geometric support from its arithmetic prime marks. Uniform geometric weight is the optimum at 12 vertices, while [Euclid's asymmetry theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00dbf829320df06824c2d6fb96b8b79bafb1ba76/research/euclid-project03-rank-optimal-planar-torsion-forces-complete-asymmetry.md) forbids the long cyclic prime channel at that symmetric weight.
