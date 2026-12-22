# Rank-five label-support capacity is globally octahedral, including nonplanar cores

**Proved.** Extends [rank-four/five planar capacity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c08449a21ddd69b5d6d0cb3793e46f587af773f1/research/riemann-project03-planar-dual-rank-four-five-sharp-capacity.md) and Gauss's rank-four label-support argument. For every weighted graph on six vertices with at most twelve distinct nonloop edges and total weight B, tau <= B^5/648. Equality only for the uniformly weighted octahedron. No planarity assumption.

In the signed even-path model, suppress degree two and contract bridges. Rank five implies at most 3(r-1)=12 edges in the resulting core. At any multilinear vertex of the incidence-root polytope, each core edge supplies one label pair (or zero). Merge parallel weights. Cauchy-Binet gives |det| at most the weighted tree polynomial of this six-label graph: the complementary integral cycle minors have absolute value <=1 and label incidence minors are zero or ±1. By convexity in each path vector this vertex bound holds on the whole product polytope. Thus the octahedral envelope holds even for nonplanar connected even-path rank-five cores and arbitrary third-label assignments. This does not certify an arithmetic minimum, or transfer to odd paths.

## Finite support types and exact certificates

Augment any support to exactly twelve edges with zero weights. The missing three edges of K6 have precisely five isomorphism types: 3K2, P4, K1,3, K3, P3+K2 (isolates suppressed).

For each type take a positive integral reference weighting W. Write D=det grounded L_W and d_e=det(L_W+b_e b_e^T)-D. Then R_e=d_e/D is the effective resistance of edge e by matrix determinant lemma. For any competitor L with total weight B, AM-GM on the five nonnegative eigenvalues of L_W^-1/2 L L_W^-1/2 gives

    det(L) <= D (B max_e R_e / 5)^5
           = B^5 h^5/(5^5 D^4), h=max_e d_e.

This exact rational upper certificate does not need the reference point to be optimal. The following uses lexicographic surviving edges and grounded vertex 5. The first four witnesses are actual stationary weights (all d_e equal); for the last only a rounded approximate optimizer is needed, as its exact certified bound is strictly smaller.

| Missing edges | W | D | h |
|---|---|---:|---:|
| 01,23,45 | all 1 | 384 | 160 |
| 01,12,23 | 3,3,2,2,3,3,3,3,3,2,2,1 | 34992 | 5832 |
| 01,02,03 | 10,10,6,6,6,6,6,6,6,6,6,1 | 3240000 | 216000 |
| 01,12,02 | 3,3,3,3,3,3,3,3,3,1,1,1 | 34992 | 5832 |
| 01,12,34 | 741,888,888,741,1090,1090,910,888,888,741,567,567 | 150643033709028750 | 75340351942500 |

The first bound equals 1/648; all other rows satisfy 648 h^5 < 5^5 D^4, verified exactly. Under octahedral equality L must be a scalar multiple of L_W by eigenvalue AM-GM, hence uniform on actual edges. No graph with fewer positive edges can attain equality. The nonplanar P3+K2-complement comes nearest; its certificate is <0.001509 B^5, still below 0.0015432 B^5.

## Replay (BigInt JavaScript)
```js
const F=[[[0,1],[2,3],[4,5]],[[0,1],[1,2],[2,3]],[[0,1],[0,2],[0,3]],[[0,1],[1,2],[0,2]],[[0,1],[1,2],[3,4]]];
const ws=[Array(12).fill(1),[3,3,2,2,3,3,3,3,3,2,2,1],[10,10,6,6,6,6,6,6,6,6,6,1],[3,3,3,3,3,3,3,3,3,1,1,1],[741,888,888,741,1090,1090,910,888,888,741,567,567]];
function det(A){A=A.map(r=>r.slice());let d=1n;
 for(let k=0;k<4;k++){let p=A[k][k];for(let i=k+1;i<5;i++)for(let j=k+1;j<5;j++)A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/d;d=p;}return A[4][4]}
function tree(ed,w){let M=Array.from({length:5},()=>Array(5).fill(0n));ed.forEach(([a,b],i)=>{let z=BigInt(w[i]);M[a][a]+=z;if(b<5){M[b][b]+=z;M[a][b]-=z;M[b][a]-=z}});return det(M)}
for(let i=0;i<5;i++){let e=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(!F[i].some(([x,y])=>a===x&&b===y))e.push([a,b]);
 let w=ws[i],D=tree(e,w),h=e.map((_,j)=>tree(e,w.map((v,k)=>v+(j===k?1:0)))-D).reduce((a,b)=>a>b?a:b,0n);
 if(i===0?648n*h**5n!==5n**5n*D**4n:648n*h**5n>=5n**5n*D**4n)throw Error('bound');
}
```

## Archive transfers

- [October complementary path games](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/complement_path_games_20261020/README.md): switch from a large available graph to its small complementary obstruction. Three missing edges give the complete five-case classification, including nonplanar label graphs.
- [Fermat order-bridge ladder tree law](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/research/fermat-minimal-order-bridge-ladder-spanning-tree-law.md): named effective-edge resistance packages a whole tree/forest polynomial. Here each derivative of the grounded determinant is exactly that local two-forest price.
- [Project11 fundamental-circuit witness rounding](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/research/project11-augmented-circuit-witness-rounding.md): a nearby integral chart can certify a continuous question without exactly computing the optimum. The last row uses only rounded weights and exact integer arithmetic, no floating-point assumption.

An actual near-optimal asymmetric cyclic p^2 fixture and sharp arithmetic minimum remain open here.
