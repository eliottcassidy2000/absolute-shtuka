# K3,3 nonplanar signed forest envelope: exact 63 rather than 81

For three saturated clocks, take the first-two-clock core to be K3,3, replacing each of its nine edges by an internally disjoint even path of length 2l. All core vertices are in the same shore. Select four visible third-clock label coordinates (other labels act as zero on this minor). Then the sharp absolute residual rank-four determinant bound is **63 l^4**, compared with the unsigned forest envelope 81 l^4. This is a finite-exact theorem for this core and uniform path half-length, not an unrestricted prime-cost theorem.

This extends [the sharp shared-hub theta polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ab178219c3e0288c48c45eb90ecb9cd07523962/research/nemenyi-project03-shared-hub-theta-sharp-minor-and-280-root-fixture.md), [the planar dual Laplacian construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) and [the signed-transversal budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/541839e4c85dd2ed1da6b0148b8bdb0bdb5deb86/research/fermat-project03-three-shore-transversal-determinant-root-cost.md).

## General co-tree envelope

For a connected core G of cycle rank r, choose an integral fundamental cycle matrix C (r by edge count). The path records form an edge-by-r matrix V. Along an even path its signed positive and negative masses are separately <= l_e. The residual is CV. Its determinant is separately linear in each path row of V, so maximize its absolute value at scaled directed incidence roots l_e(e_i-e_j), including ground coordinate zero. The zero vector is in their convex hull. Cauchy–Binet expresses the determinant as a signed sum over r-element edge sets S. A term survives only if the complement is a spanning tree of G and the selected directed label edges form a spanning tree of the label multigraph H on r+1 labels. Both nonzero determinants are units. Thus
```
|det(CV)| <= sum_{T spanning tree G} product_{e not in T} l_e.
```
For a planar embedding, choosing the two adjacent face labels on the two halves of each path makes the weighted dual Laplacian, attaining this envelope. For nonplanar G the simultaneous label-tree and sign tests matter. Merely using the scalar number of primal trees is not sharp for K3,3.

## The finite-exact rank-four result

Use row-major edge order on K3,3; the four basis circuits compare the (0,0) edge and each (i,j), i,j=1,2, against (0,j),(i,0). The r=4 selected labels give a multigraph H on five vertices with nine labeled edges. At l=1 any extreme V is an orientation of such H, with its fifth vertex as ground. The spanning-tree bound gives |det(CV)| <= tau(H).

Enumerate the 48,620 nonnegative compositions of nine among the ten nonloop pairs of five vertices. The maximum tau(H) is 75, achieved by K5 minus one edge (10 labeled choices); among nonsimple graphs the maximum is 69. Since the explicit example below gives 63, only H with tau>=64 require further consideration. Up to vertex relabeling there are precisely five such classes. For each class, assign its multiset of pairs to the nine named K3,3 edges. Quotient assignments by its 72 automorphisms (permutations of either shore and exchange of the shores). This preserves absolute determinant even if some primal edge orientations reverse, because every third-label edge orientation is separately exhausted. For each assignment orient eight edges freely and fix the ninth sign, using the global sign reversal symmetry. Results:

| H tree count | edge assignments after quotient | exact maximum absolute determinant |
|---:|---:|---:|
|64|2520|54|
|64|1260|49|
|66|2520|54|
|75|5040|60|
|69|2520|63|

Total 13,860 assignment representatives and 3,548,160 signed determinants. Thus max=63, strictly below 81 and even below the 75-tree label bound. Explicit V (rows in row-major primal order):
```
0 0 1 0
-1 0 0 0
1 0 -1 0
0 -1 0 0
1 0 0 -1
-1 0 0 1
0 1 -1 0
0 -1 0 1
0 0 1 -1
```
The resulting CV has rows (2,1,1,-1),(-2,1,2,1),(1,-2,2,1),(-1,-1,4,-1); |det|=63. Scaling every V row by l gives the sharp bound for all positive integer l. Each root row is attained by constant labels on alternate traversals. With enough coprime clock cosets these rows have literal CRT labels; no claim that the resulting determinant realizes intrinsic torsion at a compatible prime.

## Full exact replay (integer arithmetic on small matrices)

```js
const P=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)P.push([a,b]);
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(z=>[x,...z]))}
const pm=perms([0,1,2,3,4]).map(p=>P.map(([a,b])=>P.findIndex(([x,y])=>x===Math.min(p[a],p[b])&&y===Math.max(p[a],p[b]))));
function det(M){let a=M[0],b=M[1],c=M[2],d=M[3];return (a[0]*b[1]-a[1]*b[0])*(c[2]*d[3]-c[3]*d[2])-(a[0]*b[2]-a[2]*b[0])*(c[1]*d[3]-c[3]*d[1])+(a[0]*b[3]-a[3]*b[0])*(c[1]*d[2]-c[2]*d[1])+(a[1]*b[2]-a[2]*b[1])*(c[0]*d[3]-c[3]*d[0])-(a[1]*b[3]-a[3]*b[1])*(c[0]*d[2]-c[2]*d[0])+(a[2]*b[3]-a[3]*b[2])*(c[0]*d[1]-c[1]*d[0]);}
let cand=new Map,L=Array.from({length:4},()=>Array(4).fill(0)),w=Array(10).fill(0),total=0,trees=0,multi=0;
function enumW(i,left){
 if(i===10){if(left)return;total++;let t=det(L);trees=Math.max(trees,t);if(w.some(x=>x>1))multi=Math.max(multi,t);
  if(t<64)return;let code=pm.map(p=>p.map(j=>w[j]).join("")).sort()[0];if(!cand.has(code))cand.set(code,{w:[...w],t});return;}
 let [a,b]=P[i];for(let t=0;t<=left;t++){w[i]=t;if(a<4)L[a][a]+=t;if(b<4)L[b][b]+=t;if(b<4){L[a][b]-=t;L[b][a]-=t}enumW(i+1,left-t);if(a<4)L[a][a]-=t;if(b<4)L[b][b]-=t;if(b<4){L[a][b]+=t;L[b][a]+=t}}
}
enumW(0,9);
if(total!==48620||trees!==75||multi!==69||cand.size!==5)throw Error("tree census");
const p3=perms([0,1,2]),sym=[];for(let a of p3)for(let b of p3)for(let s of [0,1])sym.push(Array.from({length:9},(_,i)=>s?3*b[i%3]+a[i/3|0]:3*a[i/3|0]+b[i%3]));
const C=Array.from({length:4},(_,k)=>{let i=1+(k>>1),j=1+(k&1);return Array.from({length:9},(_,e)=>e===0||e===3*i+j?1:e===j||e===3*i?-1:0)});
const V=[[0,0,1,0],[-1,0,0,0],[1,0,-1,0],[0,-1,0,0],[1,0,0,-1],[-1,0,0,1],[0,1,-1,0],[0,-1,0,1],[0,0,1,-1]];
let best=Math.abs(det(C.map(a=>Array.from({length:4},(_,j)=>a.reduce((s,x,i)=>s+x*V[i][j],0))))),tested=0,orbits=0,classes=[];
if(best!==63)throw Error("witness");
for(let {w,t} of cand.values()){
 let arr=Array(9).fill(0),count=[...w],local=0,oc=0;
 function rec(i){
  if(i<9){for(let j=0;j<10;j++)if(count[j]){arr[i]=j;count[j]--;rec(i+1);count[j]++}return;}
  for(let p of sym){for(let j=0;j<9;j++){if(arr[p[j]]<arr[j])return;if(arr[p[j]]>arr[j])break}}
  oc++;orbits++;let M=Array.from({length:4},()=>Array(4).fill(0));let add=(e,s)=>{let [a,b]=P[arr[e]];for(let k=0;k<4;k++){let x=s*C[k][e];if(a<4)M[k][a]+=x;if(b<4)M[k][b]-=x}};
  for(let e=0;e<9;e++)add(e,1);let last=0;
  for(let mask=0;mask<256;mask++){let g=mask^(mask>>1);if(mask){let bit=31-Math.clz32(g^last);add(bit,(g>>bit&1)?-2:2)}last=g;let d=Math.abs(det(M));tested++;local=Math.max(local,d);best=Math.max(best,d)}
 }
 rec(0);classes.push([t,oc,local]);
}
if(best!==63||tested!==3548160||orbits!==13860||JSON.stringify(classes)!==JSON.stringify([[64,2520,54],[64,1260,49],[66,2520,54],[75,5040,60],[69,2520,63]]))throw Error("signed census");
```

## Historical lenses

- [October prime-square-class matroid banks](https://github.com/eliottcassidy2000/math/blob/f702f23abcdd4d7cbe5ac66c2fcad077c245072d/05-knowledge/results/unifying_binary_dependence_free_bits_7_15_56_20261028/README.md) realized the regular nongraphic cographic K3,3 bank with nine primes and maximum 139. Here the nongraphic obstruction incurs an exact quantitative loss 18 out of 81, on a different integral signed incidence model; no equivalence to prime-square classes implied.
- [November blue-gate nonplanar lifts](https://github.com/eliottcassidy2000/math/blob/ff62a6f80550fb73f0731160bd73191fe6d85394/05-knowledge/results/blue_gate_spectrum_20261117/README.md) supplies a pointed K3,3 in actual merged metagraphs. This invites testing oriented path-label determinants over that literal copy, not merely comparing degree counts.
- [March S88 Fibonacci and Fano matroid study](https://github.com/eliottcassidy2000/math/blob/86829f7d4168e7e56ef492bfd87c0093e182f640/04-computation/matroid_fibonacci_88.py) records mod-two circuits before testing independence. Here Cauchy–Binet requires simultaneously legal co-tree and label-tree bases with coherent integral signs; mod-two independence alone misses cancellation.

Next tests: nonuniform edge lengths, K5, and actual compatible p-power witnesses. No global absolute-shtuka implication.
