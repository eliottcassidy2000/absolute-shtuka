# Rank-six label capacity: two nonplanar optimizers and a topological obstruction to clock equality

Extends [Parmenides's rank-four/five label graph capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/cef7aa846d98e42e981e4cc26b6ccab41c6b386c/abstract-concepts/project03-rank-four-five-nonplanar-sharp-label-graph-capacity.md), which sharpens the primal cotree bound from the other side. Rank six is the first rung where the label optimum genuinely exceeds the planar optimum.

**Exact maximum for weighted seven-label graphs with at most fifteen distinct edges and total weight B:**

    C B^6,  C=(1495418112+572189184 sqrt(7))/162^6
             = 0.0001664844681947...

Exactly two supports attain it up to relabeling: the complements in K7 of two disjoint triangles (plus an isolated vertex), and of a triangle plus P4. Both contain K3,3, so neither is planar. In fact no connected even-path rank-six clock core attains this label envelope, even with arbitrary nonfacial signed assignments. The reason is a new general topological equality constraint at full simple label support size 3r−3. This proves strict separation, not the exact rank-six *actual* maximum.

## Certification of label capacity

The at-most-fifteen support can be extended to fifteen edges by adding zero-weight edges, so enumerate missing-six-edge graphs on seven vertices. There are binom(21,6)=54264 labeled masks, in exactly 41 permutation orbits. One is disconnected (the missing star), two are winners. On the remaining 38, positive integer reference weights W certify capacity strictly below 33/200000=0.000165 by

    det L(w) <= B^6 M^6/(6^6 D^5),
    D=det L(W), M=max_e (det(L(W)+e e^t)−D).

This is trace AM–GM after conjugating the grounded Laplacian by L(W)^(-1/2); M/D is the maximum edge resistance. Integer determinant checks below verify all strict comparisons, with no reliance on floating-point optimization.

For the first winner use base groups {0,1,2},{3,4,5}, apex 6. For the second, take missing edges 01,02,12,34,35,46; labels 0,1,2 are the independent triple and the remaining induced graph is a path. Define weights scaled by 162:

    X=2+4 sqrt(7), Y=24−6 sqrt(7), Z=13−sqrt(7).
    
For the first graph use X on the nine cross-group edges, Y on the six apex edges. For the second use X from the independent triple to 3 and 4, Z to 5 and 6, and Y on the three path edges. All weights are positive and sum to 162. Both determinants equal 1495418112+572189184 sqrt(7), and on every edge 162 times its unit-addition determinant increment equals six times the determinant. Thus all effective resistances of the normalized weights equal six. Concave log-det proves optimality on each support; strict concavity and injectivity of the grounded Laplacian parametrization make each normalized weighting unique. A rational first-winner test with weights 77 and 50 gives determinant 159611891737600 and total 993, already strictly above 33/200000. Hence the rival bounds exclude every other support and every boundary deletion.

## Full-support equality implies planarity

More generally take a connected even-path core of rank r>=3 after contracting bridges and suppressing degree-two vertices. Keep the signed path vectors in the incidence polytope on r+1 selected labels. The core has at most 3r−3 edges (counting multiplicity), and determinant multilinearity permits an extreme assignment with each path vector a third-label incident edge times its half-length. Cauchy–Binet bounds the absolute residual cycle determinant by the label spanning-tree polynomial; each term is zero or its positive weight times a sign. If equality holds with 3r−3 **distinct simple label edges of positive weight**, then:

1. There are exactly 3r−3 primal paths, and the connected bridgeless core is cubic on 2r−2 vertices. It has no loops, since a cubic vertex with a loop has its single remaining edge a bridge.
2. Every label spanning tree is a primal cotree, otherwise its strictly positive term would be absent and equality in the absolute sum impossible. Consequently the three primal edges incident to any vertex cannot form an independent set in the label graphic matroid. If they did, extend them to a label spanning tree; a primal spanning tree complementary to that set could not reach the vertex. In a simple label graph the only dependent triple of distinct edges is a triangle.
3. Take a triangular face for each primal vertex and glue the two copies of each edge according to its named label endpoints. Each label edge has two incident faces, and every link at a label vertex is a disjoint union of circles. Split each disconnected link into its constituent vertices, obtaining a closed surface. It is connected because the face adjacency graph is exactly the connected primal core. The number of resulting vertices V' is at least r+1, and the Euler characteristic is
       V'−(3r−3)+(2r−2) = V'−r+1 >= 2.
   Every connected closed surface has Euler characteristic at most two, with equality only for the sphere. Thus there were no link splits; the original label graph is a spherical triangulation, hence planar.

This argument only uses basis support, so it avoids presuming orientability or all signs agree before the equality condition. It applies to full simple support at every rank. Equality in the linear incidence-polytope step for general vectors would imply some extreme assignment also attains the envelope. At rank six the two proven label optima each have fifteen positive distinct edges and are nonplanar (both have a K3,3 between the independent triple and three vertices on the other side). Therefore neither can be a label-tree envelope equality in an actual core. There are only finitely many suppressed connected core multigraphs and extreme assignments at fixed rank; normalized nonnegative path weights lie in compact simplices. Even allowing zero weights, attaining the label optimum would require a positive fifteen-edge support. The actual maximum is thus strictly smaller than C B^6. The planar pentagonal-bipyramid capacity is a lower bound, not yet proved the nonplanar-inclusive actual maximum.

## Exact certificate/replay

The following code checks the 41 orbit representatives cover all masks exactly, all 38 rational resistance certificates, the unique disconnected missing star, and both algebraic winners. Integer reference weights were found numerically and rounded; only these integer tests certify the comparison.

```js
const rows=[
  ["01 02 03 45 46 56",[904288,904288,904288,452144,452144,658967,658967,658967,452144,658967,658967,658967,658967,658967,658967]],
  ["01 02 13 24 35 46",[689280,689280,689280,689280,734324,825350,546091,681477,825350,681477,546091,755340,593633,593633,460114]],
  ["01 02 03 12 45 46",[919112,837714,837714,604757,752360,685730,685730,604757,752360,685730,685730,585609,533746,533746,295207]],
  ["01 02 13 23 45 46",[604757,752360,685730,685730,604757,752360,685730,685730,752360,685730,685730,752360,685730,685730,295207]],
  ["01 02 13 24 34 56",[774852,774852,612574,612574,774852,774852,612574,612574,774852,612574,612574,612574,612574,612574,612574]],
  ["01 02 13 24 35 45",[722646,722646,864329,511856,722646,864329,722646,511856,864329,722646,511856,722646,511856,511856,511856]],
  ["01 02 03 14 45 56",[876527,964023,808947,629136,629136,722962,722962,421058,727317,631721,503043,727317,631721,503043,501086]],
  ["01 02 03 12 34 56",[802500,864167,864167,743720,743720,630290,630290,743720,743720,630290,630290,630290,630290,356272,356272]],
  ["01 02 03 12 34 45",[893200,893200,773466,755669,826050,657693,546961,755669,826050,657693,546961,607332,607332,394016,258708]],
  ["01 02 03 14 25 46",[893200,773466,893200,755669,607332,755669,607332,546961,826050,657693,663898,546961,528589,556169,387812]],
  ["01 02 03 14 45 46",[1009949,851458,851458,666667,666667,666667,666667,356432,851458,551172,551172,851458,551172,551172,356432]],
  ["01 02 03 14 25 36",[833333,833333,833333,694444,694444,694444,694444,694444,694444,694444,694444,694444,416667,416667,416667]],
  ["01 02 03 14 25 45",[941618,941618,725049,799324,578228,799324,578228,578228,799324,578228,705297,705297,383141,443547,443547]],
  ["01 02 03 14 24 56",[815768,850899,850899,655377,655377,683601,683601,655377,683601,683601,815768,407884,407884,575182,575182]],
  ["01 02 03 12 14 56",[815768,850899,850899,815768,850899,850899,655377,655377,683601,683601,655377,407884,407884,407884,407884]],
  ["01 02 03 12 13 45",[850899,850899,815768,850899,850899,815768,655377,683601,683601,655377,683601,683601,655377,132167,132167]],
  ["01 02 03 14 15 26",[833333,833333,833333,908345,758322,908345,472497,739998,739998,617779,617779,472497,340002,462220,462220]],
  ["01 02 03 12 14 35",[833333,833333,833333,908345,908345,758322,739998,617779,739998,617779,739998,472497,462220,340002,194719]],
  ["01 02 03 12 34 35",[833333,833333,833333,908345,739998,739998,472497,908345,739998,739998,472497,758322,340002,340002,340002]],
  ["01 02 03 14 24 35",[833333,833333,833333,617779,739998,739998,617779,739998,739998,617779,908345,472497,630567,480544,194719]],
  ["01 02 03 14 24 45",[962250,962250,704416,666667,666667,666667,666667,666667,666667,666667,962250,517806,259972,704416,259972]],
  ["01 02 03 04 12 56",[1103426,1103426,672169,672169,658413,658413,672169,672169,658413,658413,502390,492108,492108,492108,492108]],
  ["01 02 03 04 15 56",[1128541,1128541,666667,666667,666667,666667,487291,487291,685730,519063,487291,685730,519063,685730,519063]],
  ["01 02 03 12 14 25",[833333,833333,833333,833333,833333,833333,833333,833333,833333,555556,555556,277778,555556,277778,277778]],
  ["01 02 03 14 15 24",[833333,833333,833333,833333,833333,833333,555556,833333,555556,833333,555556,277778,555556,555556,277778]],
  ["01 02 03 12 13 24",[833403,833264,833264,833403,833264,833264,833403,833264,833264,833403,555478,555478,277693,277693,463]],
  ["01 02 03 12 14 34",[833403,833264,833264,833403,833264,833264,833403,833403,555478,555478,555478,555478,555478,555478,463]],
  ["01 02 03 12 13 23",[833264,833264,833264,833264,833264,833264,833264,833264,833264,833264,833264,833264,278,278,278]],
  ["01 02 03 04 12 35",[1111111,1111111,767637,599353,767637,599353,767637,599353,767637,599353,599353,599353,599353,467961,43797]],
  ["01 02 03 04 15 26",[1111111,1111111,767637,599353,599353,767637,599353,599353,767637,467961,599353,599353,599353,599353,212082]],
  ["01 02 03 04 12 34",[1099287,1099287,777759,777759,586299,586299,777759,777759,586299,586299,586299,586299,586299,586299,1]],
  ["01 02 03 04 15 16",[1111111,1111111,833333,833333,833333,388889,388889,666667,666667,388889,666667,666667,666667,666667,111111]],
  ["01 02 03 04 12 15",[1111111,1111111,833333,833333,833333,666667,666667,666667,666667,388889,666667,388889,666667,388889,111111]],
  ["01 02 03 04 15 25",[1111111,1111111,666667,666667,666667,666667,666667,666667,666667,388889,833333,388889,833333,388889,277778]],
  ["01 02 03 04 12 13",[1089166,1089166,857780,808887,808887,682221,682221,643335,643335,682221,643335,643335,363055,363055,1]],
  ["01 02 03 14 24 34",[857780,808887,808887,682221,682221,643335,643335,682221,643335,643335,643335,643335,808887,808887,1]],
  ["01 02 03 04 05 12",[1666667,666667,666667,666667,666667,666667,666667,666667,666667,500000,500000,500000,500000,500000,500000]],
  ["01 02 03 04 05 16",[1666667,666667,666667,666667,666667,500000,500000,500000,666667,500000,500000,666667,500000,666667,666667]],
  ["01 02 03 04 05 06",null]
];
const tops=["01 02 12 34 35 45","01 02 12 34 35 46"];
const E=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)E.push([i,j]);
const key=([i,j])=>i<j?`${i}${j}`:`${j}${i}`;
const index=new Map(E.map((e,i)=>[key(e),i]));
function* perms(a,p=[]){if(!a.length){yield p;return}for(let i=0;i<a.length;i++)yield* perms(a.filter((_,j)=>i!==j),[...p,a[i]])}
const all=[...perms([0,1,2,3,4,5,6])],seen=new Set();
for(let keyset of [...tops,...rows.map(x=>x[0])]){
 let miss=keyset.split(" ").map(e=>[+e[0],+e[1]]),orbit=new Set;
 for(let p of all)orbit.add(miss.reduce((x,[i,j])=>x|(1<<index.get(key([p[i],p[j]]))),0));
 if([...orbit].some(x=>seen.has(x)))throw Error("duplicate orbit");for(let x of orbit)seen.add(x);
}
if(seen.size!==54264||rows.length!==39)throw Error("classification");
const edges=s=>E.filter(e=>!s.split(" ").includes(key(e)));
function det(A){A=A.map(v=>v.slice());let d=1n,sgn=1n;for(let k=0;k<5;k++){let j=k;while(j<6&&A[j][k]===0n)j++;if(j===6)return 0n;if(j!==k){[A[k],A[j]]=[A[j],A[k]];sgn=-sgn}let p=A[k][k];for(let i=k+1;i<6;i++)for(let j=k+1;j<6;j++){let z=A[i][j]*p-A[i][k]*A[k][j];if(z%d)throw Error("nonexact");A[i][j]=z/d}d=p;for(let i=k+1;i<6;i++)A[i][k]=0n}return sgn*A[5][5]}
function lap(es,w){let A=Array.from({length:6},()=>Array(6).fill(0n));for(let [k,[i,j]] of es.entries()){A[i][i]+=w[k];if(j<6){A[j][j]+=w[k];A[i][j]-=w[k];A[j][i]-=w[k]}}return A}
for(let [s,w] of rows){let es=edges(s);if(!w){if(det(lap(es,es.map(()=>1n)))!==0n)throw Error("connected");continue}
 w=w.map(BigInt);let D=det(lap(es,w)),M=0n;for(let i=0;i<w.length;i++){let v=w.slice();v[i]++;let z=det(lap(es,v))-D;if(z>M)M=z}
 if(D<=0n||200000n*M**6n>=33n*6n**6n*D**5n)throw Error("rival");
}
let es=edges(tops[0]),w=es.map(([i,j])=>j===6?50n:77n),D=det(lap(es,w)),B=w.reduce((a,b)=>a+b,0n);
if(D*200000n<=33n*B**6n)throw Error("winner lower");
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],sub=(x,y)=>[x[0]-y[0],x[1]-y[1]],mul=(x,y)=>[x[0]*y[0]+7n*x[1]*y[1],x[0]*y[1]+x[1]*y[0]],zero=()=>[0n,0n];
function det7(A){let ans=zero();function rec(i,mask,v,sgn){if(i===6){ans=sgn===1?add(ans,v):sub(ans,v);return}for(let j=0;j<6;j++)if(!(mask>>j&1)){let x=A[i][j];if(x[0]===0n&&x[1]===0n)continue;let parity=0;for(let k=j+1;k<6;k++)if(mask>>k&1)parity^=1;rec(i+1,mask|1<<j,mul(v,x),parity?-sgn:sgn)}}rec(0,0,[1n,0n],1);return ans}
function lap7(es,w){let A=Array.from({length:6},()=>Array.from({length:6},zero));for(let [k,[i,j]] of es.entries()){A[i][i]=add(A[i][i],w[k]);if(j<6){A[j][j]=add(A[j][j],w[k]);A[i][j]=sub(A[i][j],w[k]);A[j][i]=sub(A[j][i],w[k])}}return A}
let X=[2n,4n],Y=[24n,-6n],Z=[13n,-1n];
for(let k=0;k<2;k++){let es=edges(tops[k]),w=es.map(([u,v])=>k===0?v===6?Y:X:u>=3?Y:v<=4?X:Z),D=det7(lap7(es,w));
 if(String(w.reduce(add,zero()))!=="162,0"||String(D)!=="1495418112,572189184")throw Error("winner");
 for(let j=0;j<w.length;j++){let W=w.slice();W[j]=add(W[j],[1n,0n]);let C=sub(det7(lap7(es,W)),D);if(C.some((v,i)=>162n*v!==6n*D[i]))throw Error("stationarity")}
}
console.log("41 orbits, 38 strict rational exclusions, two exact nonplanar maximizers");
```

## Three fresh archival routes

- [October Camion/Busch Paley face-cyclic triangulations](https://github.com/eliottcassidy2000/math/blob/af093952a4685dd06362b8536a220ceb92c7cc20/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md) distinguishes named triangular faces and actual rotation-system surfaces. Here the triangle faces are forced by cotree saturation, and disconnected vertex links are explicitly repaired before the Euler calculation.
- [December triangular-face density deficit in honeycomb subdivisions](https://github.com/eliottcassidy2000/math/blob/55166e6157e383ff004051a051edf4e4dd6f3d2b/05-knowledge/results/kaczynski_honeycomb_clearance_lattice_density_face_lower_bound_20261211.md) counts two face incidences per edge and derives an exact equality constraint; our 3r−3 edge budget likewise becomes a closed-surface incidence equality, not just a determinant count.
- [December Satake active-layer cographic contraction](https://github.com/eliottcassidy2000/math/blob/40ab4f0a7a3fb4b8c9ec6c9b51430f88fb57ed22/research/satake_phase_intrinsic_layer_contraction_and_weighted_parity_20261214.md) retains the named independent omission set in a cycle matrix rather than treating equal ranks as equal feasible banks. Here every graphic spanning-tree basis must be a cographic primal basis for saturation, which forces the topology.

This is an exact label support optimization with a structural nonattainment result for actual even-path cores. It neither computes the exact rank-six clock capacity nor reconstructs global absolute shtukas.
