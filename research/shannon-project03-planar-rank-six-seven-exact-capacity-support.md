# Sharp rank-six planar tree capacity and certified rank-seven winning support

Euclid's [weighted planar-dual capacity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3d56f03dade82b53a53f17a2014a0b7c4041a2/research/euclid-project03-tetrahedral-planar-dual-exact-prime-and-root-minimum.md) equals the relevant signed cotree upper bound for arbitrary label assignments on planar even-path cores, by [Parmenides's Cauchy–Binet argument](https://github.com/eliottcassidy2000/abstract-structures/blob/a351ab2320e0b3720bc324f4f38ffdbcc6e5695f/abstract-concepts/project03-connected-even-path-rank-three-sharp-prime-root-minimum.md). Here is a further geometric step: the optimal rank-seven support is **not** the hexagonal bipyramid. The sharp support has four degree-five and four degree-four vertices and automorphism group of order eight. Its exact capacity is specified by a unique polynomial stationary system, with a fully rational narrow numerical bracket.

## Rank six: degree-three elimination and complement classification

For a degree-three vertex with incident weights a,b,c and d=a+b+c, grounded Schur elimination replaces the star with triangle edges ab/d,ac/d,bc/d and multiplies the tree sum by d. The new total weight is at most B-2d/3. For a planar triangulation the fill triangle already exists, so this stays planar. At rank five the octahedral capacity B^5/648 is sharp ([Littlewood](https://github.com/eliottcassidy2000/math/blob/fde711bb64cd6858a87f9edd057127202b7af0d2/research/littlewood-project03-planar-dual-capacity-rank-four-five-exact.md)). Hence a seven-vertex triangulation with a degree-three vertex has capacity at most B^6*(1/648)*(1/4)*(5/6)^5, maximizing d(B-2d/3)^5 at d=B/4.

If minimum degree is four, its complement has seven vertices, six edges, and maximum degree two. Either one isolated vertex and cycles (a degree-six original vertex gives a triangulated outerplanar neighbor graph with an ear, impossible at minimum degree four), or one path and cycles. P7 complement contains K3,3 on first and last triples, P4+C3 and P3+C4 contain K3,3 across components. Only P2+C5 remains, the pentagonal bipyramid. Every planar graph may be augmented to a triangulation with zero weights, and by continuity this suffices.

By log-det concavity, constant spoke weight a, rim weight b maximizes within the bipyramid. The Laplacian eigenvalues are 5a,7a and 2a+2b(1-cos(2pi j/5)), j=1,...,4. Thus tree sum = 5a²(4a²+10ab+5b²)². For B=1, 10a+5b=1; maximizing a(4a²-2a+1/5) yields a=(5-sqrt(10))/30, b=1/5-2a. Capacity approximately 0.00016051822659331918 B^6. Even the rational choice a=3/50,b=4/50 beats the degree-three bound. This proves the global planar rank-six sharp capacity.

## Rank seven: certified winning graph and value

Use edges (vertices 0,...,7)
```
[[0,1],[0,3],[0,4],[0,5],[0,6],[1,2],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7],[4,6],[5,7]]
```
The edge orbit weights x,y,z,t have multiplicities 4,8,4,2, respectively. x is the cycle among vertices 0..3; t the edges (4,6),(5,7). y and z are the remaining groups defined by the certificate weights below. The low pairs each attach to two common opposite high vertices (weight y) and one distinct high vertex per endpoint (weight z). A Schur decomposition over the two low pairs gives, with A=2y+z,
    F(x,y,z,t) = A (xA+2yz) ((2x+A)(A+2t)-z²)^2.
Indeed each low pair block has eigenvalues A,A+2t; the four-vertex Schur complement has eigenvalues 0, 4x+8yz/A, and 2x+A-z²/(A+2t) twice. Multiply the determinant of the two low blocks by the three nonzero Schur eigenvalues divided by four.

The exact sharp capacity equals B^7 F(x*,y*,z*,t*) where the starred weights are the unique positive solution with 4x+8y+4z+2t=1 and
    F_x=28F, F_y=56F, F_z=28F, F_t=14F.
This is an exact algebraic specification (not an expression in radicals). The proof of uniqueness and existence follows from the certified winning support and absence of boundary optimum below. A rational bracket is
    1439816420433519 / 10^20 < F* < 1439816420451008 / 10^20.
Numerically x~0.043519916990, y~0.056079435603, z,t~0.062880807869. The magnitude is about 1.044 times the hexagonal-bipyramid capacity. No equality claim z=t is needed.

### Exhaustion and exact upper certificates

A planar simple triangulation on <=8 vertices has a vertex of degree 3 or 4. Delete a degree-three vertex; or delete a degree-four vertex and add a missing diagonal of its neighbor quadrilateral (both diagonals cannot already occur since with the removed vertex they make K5). The result is a simple triangulation, hence reversing these operations generates all triangulations from K4. At n=4,5,6,7,8 the exact graph-isomorphism counts obtained by this recursion are 1,1,2,5,14. This is also a self-contained completeness proof, not a reliance on a graph census database.

For any rational positive reference edge weights w_i with sum S, take the grounded Laplacian with integer weights w_i and determinant D. Define delta_i=det(L+u_i u_i^T)-D. By the determinant lemma effective resistance at reference normalized weights is S delta_i/D. The AM-GM bound for eigenvalues of L_ref^(-1/2)L_target L_ref^(-1/2) gives the exact universal normalized upper bound delta_max^7/(7^7 D^6). The following replay proves every other graph has capacity <0.0000138, while the listed graph has the narrow bracket above.

For the winning support, at normalized reference w0, the gradient is within max R-7 of its optimum (Foster identity follows by trace). On the zero-sum space any normalized weighted Laplacian has operator norm <=2; along a line between weights, the log determinant has second derivative <=-||Delta L||_F²/4. Therefore at a boundary weight vector (one edge is zero), log determinant is at most log det(w0)+(max R-7)-min(w0_i)^2/4, strictly smaller by the exact certificate. This proves interiority. Strict concavity follows from injectivity of edge weights into their Laplacian, so the four orbit variables at the unique optimum obey the stationary equations above.

```js
const data=[[[[0,1],[0,3],[0,4],[0,5],[0,6],[1,2],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7],[4,6],[5,7]],[43519916990,43519916990,56079435603,62880807869,56079435603,43519916990,62880807869,56079435603,56079435603,43519916990,56079435603,56079435603,62880807869,56079435603,62880807869,56079435603,62880807869,62880807869]],[[[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,3],[2,4],[3,5],[4,6],[5,7],[6,7]],[47895,47895,47895,47895,47895,47895,47895,47895,47895,47895,47895,47895,70876,70876,70876,70876,70876,70876]],[[[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[3,5],[3,6],[4,7],[5,7]],[28697,28697,52506,52506,71429,52506,52506,52506,52506,52506,52506,42606,66416,71429,66416,71429,66416,66416]],[[[0,1],[0,2],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,4],[2,7],[3,5],[3,7],[4,6],[5,7]],[11905,35714,47619,59524,71429,59524,35714,59524,47619,59524,71429,59524,71429,59524,59524,59524,71429,59524]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7],[4,7]],[35714,35714,11905,59524,71429,71429,35714,59524,71429,59524,35714,59524,71429,59524,71429,71429,59524,59524]],[[[0,1],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[4,6],[4,7],[6,7]],[35714,35714,59524,71429,59524,59524,35714,59524,71429,59524,35714,35714,71429,71429,59524,35714,71429,71429]],[[[0,1],[0,3],[0,4],[0,5],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,4],[2,6],[2,7],[3,5],[3,7],[4,6],[4,7]],[35714,35714,59524,71429,59524,35714,35714,35714,71429,71429,59524,35714,71429,59524,71429,59524,71429,59524]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,4],[2,6],[3,5],[3,7],[4,6],[5,7]],[23810,47619,23810,71429,47619,71429,23810,47619,47619,71429,71429,71429,47619,71429,47619,71429,71429,71429]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,3],[2,4],[2,6],[3,5],[3,7],[4,6],[5,7]],[23810,47619,47619,71429,71429,23810,23810,47619,47619,71429,71429,71429,47619,71429,47619,71429,71429,71429]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[3,7]],[23810,23810,23810,71429,71429,71429,23810,23810,71429,71429,71429,23810,71429,71429,71429,71429,71429,71429]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[2,7],[3,5],[3,6],[4,7]],[23810,23810,23810,71429,71429,71429,23810,47619,47619,71429,71429,47619,47619,71429,71429,71429,71429,71429]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,3],[2,4],[3,5],[3,7],[4,6],[5,7]],[79,47606,47606,47606,71417,71417,47606,23796,47606,47607,71417,71429,71440,71440,47631,71429,71440,71429]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,7],[2,3],[2,4],[2,6],[3,5],[3,6],[4,7]],[79,23796,23796,47606,71417,71429,71417,47606,47606,47606,71417,71417,47631,71440,71429,71440,71429,71440]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,3],[2,4],[3,5],[4,6],[5,7]],[1,44261,44261,44261,44261,68371,68371,44261,44261,44261,44261,68371,68371,74487,74487,74487,74487,74487]]];
const A=x=>{if(!x)throw Error("certificate")};
function canon(E,n){
 let adj=Array.from({length:n},()=>Array(n).fill(0));
 for(let [a,b] of E)adj[a][b]=adj[b][a]=1;
 let cls={};for(let i=0;i<n;i++){let d=adj[i].reduce((a,b)=>a+b);(cls[d]??=[]).push(i)}
 let groups=Object.values(cls),best=Infinity;
 function rec(k,p){if(k===groups.length){let v=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)v=v*2+adj[p[i]][p[j]];best=Math.min(best,v);return}
  function perm(a,cur){if(!a.length){rec(k+1,p.concat(cur));return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),cur.concat(a[i]))}
  perm(groups[k],[]);
 }rec(0,[]);return best
}
function edges(f){let E=new Map();for(let t of f)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=Math.min(t[i],t[j]),b=Math.max(t[i],t[j]);E.set(a+","+b,[a,b])}return [...E.values()]}
let fs=[[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]],last;
for(let n=4;n<8;n++){let next=new Map();function add(f){let k=canon(edges(f),n+1);if(!next.has(k))next.set(k,f)}
 for(let f of fs){for(let i=0;i<f.length;i++){let [a,b,c]=f[i];add(f.filter((_,j)=>j!==i).concat([[a,b,n],[b,c,n],[c,a,n]]))}
 for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++){let t=f[i],u=f[j],common=t.filter(v=>u.includes(v));if(common.length!==2)continue;let [a,b]=common,c=t.find(v=>!common.includes(v)),d=u.find(v=>!common.includes(v));add(f.filter((_,k)=>k!==i&&k!==j).concat([[a,c,n],[c,b,n],[b,d,n],[d,a,n]]))}}
 A(next.size===[1,2,5,14][n-4]);fs=[...next.values()];last=next
}
A(new Set(data.map(([E])=>canon(E,8))).size===14&&data.every(([E])=>last.has(canon(E,8))));
function det(M){let a=M.map(r=>r.slice()),d=1n;for(let i=0;i<a.length-1;i++){let p=a[i][i];A(p>0n);for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){let v=a[j][k]*p-a[j][i]*a[i][k];A(v%d===0n);a[j][k]=v/d}d=p;for(let j=i+1;j<a.length;j++)a[j][i]=0n}return a.at(-1).at(-1)}
function L(E,w){let a=Array.from({length:7},()=>Array(7).fill(0n));for(let i=0;i<E.length;i++){let [u,v]=E[i],x=BigInt(w[i]);if(u<7)a[u][u]+=x;if(v<7)a[v][v]+=x;if(u<7&&v<7)a[u][v]-=x,a[v][u]-=x}return a}
for(let j=0;j<data.length;j++){let [E,w]=data[j],S=w.reduce((a,b)=>a+BigInt(b),0n),D=det(L(E,w)),m=0n;
 for(let i=0;i<w.length;i++){let u=w.slice();u[i]++;let v=det(L(E,u))-D;if(v>m)m=v}
 let U=m**7n,V=7n**7n*D**6n;
 if(j===0){A(D*10n**20n>1439816420433519n*S**7n);
  A(U*10n**20n<1439816420451008n*V);
  A(4n*S*S*(S*m-7n*D)<BigInt(Math.min(...w))**2n*D);
  let x=BigInt(w[0]),y=BigInt(w[2]),z=BigInt(w[3]),t=BigInt(w[16]),aa=2n*y+z;
  A(D===aa*(x*aa+2n*y*z)*((2n*x+aa)*(aa+2n*t)-z*z)**2n);
 }else A(U*10000000n<138n*V);
}
```

The numerical bracket and support comparison are exact integer inequalities. This sharp geometric support does NOT supply the single p³ channel; [Euclid's complete-asymmetry theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00dbf829320df06824c2d6fb96b8b79bafb1ba76/research/euclid-project03-rank-optimal-planar-torsion-forces-complete-asymmetry.md) requires symmetry breaking. Since there is a gap to the next support, near-optimal arithmetic fixtures must nevertheless use the winning support.

## Three archive crosswalks
- [Outerplanar cyclotomic bond construction](https://github.com/eliottcassidy2000/math/commit/5d5371c2dca006ca0f938eb07647fac4c4a6b341): the neighbor graph of a universal vertex is outerplanar, and its compulsory ears exclude false seven-vertex extremizers.
- [Finite-prime Schur defect in the cyclic-complement model](https://github.com/eliottcassidy2000/math/commit/7bfb63e92664287a5a10b496db27ff841e823eef): elimination must preserve arithmetic data, which is why the real tree capacity is kept separate from the exact Smith channel.
- [Ternary planar prism gain codes and dual face syndromes](https://github.com/eliottcassidy2000/math/commit/37bf966c29d8b9bdaff4aec6b396d631a40e42dc): physical support and marked face data are two different objects; compare all graph supports before pricing the arithmetic label choices.
