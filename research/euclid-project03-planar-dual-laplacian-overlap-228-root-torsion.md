# Shared cycles via planar duality: a literal 228-root three-clock torsion fixture

**Proved local construction.** The disjoint-cycle prime and root minima of [Parmenides](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md) are not universal. Heraclitus's [rank-seven third-depth result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md) explicitly leaves shared cycles open. Here a subdivided tetrahedron directly realizes a grounded *dual weighted Laplacian*, with actual residue prime 107641 and 228 nonpivot roots, improving the disjoint witness (404969,444). This is not an assertion of global optimality.

## Planar dual realization

Take a connected plane graph P with r+1 faces (one face named 0), and positive integer half-lengths l_e. Subdivide each edge into an even path of length 2l_e, all original vertices on the left shore. Orient each such path for a bookkeeping convention. On edges traversed left to right assign the label of the face whose oriented boundary follows this path; on edges traversed right to left assign the opposite face's label. Choose coherent oriented face boundaries. This uses one third-clock label per face; 0 is blind.

The oriented boundaries of the r nonzero faces are an integral basis of the cycle lattice: removing one face gives the planar integral face-cycle basis (equivalently, a spanning tree in the planar dual exhibits an r-by-r unimodular change of basis). In this basis the row of face f reads l_e(e_f-e_g) for each incident path with distinct neighboring face g. Bridges contribute zero. Thus the full residual matrix is the grounded weighted Laplacian of the dual graph, exactly, not just up to determinant. The usual forest fundamental-cycle basis is related by an integral unimodular matrix. At equal depths that preserves Smith factors. By the matrix-tree theorem its determinant is the weighted spanning-tree sum of the dual; no sign cancellation is required. Each original edge consumes 2l_e physical roots, rather than paying separately on both facial circuits.

For a simple graph with B=sum l_e, |V(P)| original vertices and |E(P)| original edges, the two shore counts are B+|V|-|E| and B, respectively. Require enough nonblind labels and pairwise-coprime clock counts m,n,h (h>=r+1), with q m n h dividing p-1. All allocated physical root triples then have independent CRT addresses modulo (p-1)/q; each is distinct as long as the subdivided graph has no repeated pair of shore labels. (For loops or parallel unsubdivided edges use distinct internal right vertices.) No pivot is used. This gives a general arithmetic compiler from a weighted planar graph. It does not say every Smith matrix is a graph Laplacian.

## Tetrahedron at p=107641

Use q=2, (m,n,h)=(115,117,4). Their product times q is p-1. The six dual edge half-lengths on 01,02,03,12,13,23 are 13,18,25,22,21,15. Sum B=114. The primal K4 has corresponding complementary edge labels, so its left shore has 112 vertices and right shore 114, all nonblind. Choosing oriented faces (123),(032),(013),(021) gives grounded matrix

    [ 56 -22 -21 ]
    [-22  55 -15 ]
    [-21 -15  61 ]

with determinant 107641. Since p is prime and the determinant is p, the integral Smith diagonal is (1,1,p). Equal residual cap two gives exactly one Z/p after the usual forest deletion and truncation. Primitive residue 11 has order p-1 (prime factors 2,3,5,13,23), Teichmüller lift modulo p² is 9410945000. All 228 CRT addresses are distinct and nonzero; all 684 clock checks pass.

At equal dual weights l, K4 gives 16l³ for B=6l, exactly twice the disjoint product optimum (B/3)³. So the gain is a structural shared-path gain, not merely a fortunate prime. The rank-three lower bound remains untouched. The fixture improves the previous disjoint prime and physical root costs but does not optimize arbitrary overlapping graphs, unequal-depth choices, or additional clocks. For rank r=2E+1 the question is whether dual tree polynomials can be forced to have one p^E Smith factor with substantially fewer roots than the radix-chain disjoint construction.

## Exact replay
```js
const p=107641,m=115,n=117,h=4,Q=(p-1)/2;
const edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const w=[13,18,25,22,21,15],faces=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];
let rows=[],left=5,right=1,R=Array.from({length:4},()=>Array(4).fill(0));
for(const [u,v] of edges){
 let a=faces.findIndex(g=>g.some((x,i)=>x===u&&g[(i+1)%3]===v));
 let b=faces.findIndex(g=>g.some((x,i)=>x===v&&g[(i+1)%3]===u));
 let l=w[edges.findIndex(g=>g.includes(a)&&g.includes(b))];
 let path=[u+1,...Array.from({length:l-1},()=>left++),v+1];
 for(let t=0;t<l;t++){
  rows.push([path[t],right,a],[path[t+1],right,b]);right++;
  R[a][a]++;R[a][b]--;R[b][a]--;R[b][b]++;
 }
}
const pow=(a,b,m)=>{a=BigInt(a);b=BigInt(b);m=BigInt(m);let x=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)x=x*a%m;return x};
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
if(pow(11,p-1,p)!==1n||[2,3,5,13,23].some(f=>pow(11,(p-1)/f,p)===1n))throw Error("order");
const z=pow(11,p,BigInt(p)**2n), inv=(a,b)=>{for(let i=1;i<b;i++)if(a*i%b===1)return i;throw Error("inverse")};
const ms=[m,n,h],A=rows.map(r=>r.reduce((s,v,i)=>s+v*(Q/ms[i])*inv(Q/ms[i]%ms[i],ms[i]),0)%Q);
if(rows.length!==228||new Set(A).size!==228||A.includes(0)||left!==113||right!==115||z!==9410945000n)throw Error("physical");
for(let j=0;j<rows.length;j++){const x=pow(z,A[j],BigInt(p)**2n);for(let i=0;i<3;i++){let H=(p-1)/ms[i];if(pow(x,H,BigInt(p)**2n)!==pow(z,H*rows[j][i],BigInt(p)**2n))throw Error("label")}}
const M=R.slice(1).map(r=>r.slice(1));
const det=M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
if(det!==p)throw Error("det");
```

## Three revived archive mechanisms
- [S130 blue/black cycle-lattice splitting](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session130_blue_black_theorems_20261031/README.md): rational reflection eigenspaces miss index 2^10. Here use the integral face-cycle basis before projecting the ground face, avoiding an analogous hidden index. This is a real lattice concern, not an identification with tournament Smith groups.
- [S142 legal inverse barrier](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session142_tournament_odd_spectrum_20261102/SYNTHESIS.md): a unimodular response alone can demand illegal Boolean sources. Here a target determinant alone is insufficient: the even physical path subdivision and CRT label checks realize the proposed matrix on legal roots.
- [S218 dyadic repair](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session218_smith_repunit_totient_20261107/README.md): prime-supplier conditions distinguish a formal doubled target from a genuine totient. The corresponding arithmetic gate here is p=1+q m n h being prime and admitting sufficient nonblind labels, not merely a large tree number. Scaling all path lengths multiplies det by a power and does not in general preserve that gate.

This is a finite local tame Smith companion to the deobfuscation, not a global shtuka theorem.