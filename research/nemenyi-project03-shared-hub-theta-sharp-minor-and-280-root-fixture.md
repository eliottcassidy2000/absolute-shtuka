# Shared-hub theta clocks: sharp minor polynomial and a 280-root rank-three fixture

This is a local saturated three-clock result, extending [the disjoint cycle price](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md) and [the sharp disjoint three-cycle example](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md). Sharing two first-shore hub vertices changes the determinant budget: it is an elementary symmetric polynomial, not a product.

## Exact bound for a theta of arbitrary rank

Use r+1 internally vertex-disjoint paths between two different nonblind vertices in the first shore, of even lengths 2l_i, i=0,...,r, all positive. Their total half-length is B. All second-shore vertices are distinct between paths. The graph has cycle rank r, B-r+1 first-shore and B second-shore vertices. Orient all paths from the same start to the same finish. Write v_i for the signed alternating third-clock label sum along path i, in any r selected visible coordinates. Its positive and negative masses are each at most l_i. A cycle basis is the r path differences against path r, so the selected residual determinant is D=det(v_0-v_r,...,v_(r-1)-v_r). This basis is integrally equivalent to any spanning-tree fundamental cycle basis: retain one full path and delete one edge from each other path.

Expand by multilinearity. Two occurrences of v_r in the same term vanish; hence
```
|D| <= sum_i product_(j != i) l_j = e_r(l_0,...,l_r).
```
Each term is bounded by the product because each normalized path vector lies in the convex hull of 0 and directed reduced incidence rows. Those rows are totally unimodular. The bound is **sharp for every fixed length vector**, not merely asymptotically: use r+1 third labels 0,...,r, with label zero blind, and choose v_i=l_i(e_i-e_(i+1 mod r+1)), e_0=0. All the signed omission cofactors have the same sign, since the directed cycle incidence has a unique positive dependence; deleting any one edge leaves a spanning tree. Thus |D|=e_r(l). These vectors are realized by putting one fixed label on the positive traversals and the next on the negative traversals. No prime divisibility is asserted for the extremizer.

Maclaurin (or equalizing two lengths, since the polynomial is affine in their sum and increasing in their product) gives |D| <= B^r/(r+1)^(r-1). For integer lengths the balanced partition is an exact maximum. By comparison, r disjoint cycles have bound (B/r)^r. The continuous advantage factor at equal B is r^r/(r+1)^(r-1), which is asymptotic to r/e. For rank-three it is 27/16. This is a sharp bound on the integer determinant, not on achievable p-primary length.

With pairwise coprime clock counts m,n,h and q m n h | p-1, nonblind hubs impose B <= min(m+r-2,n-1), and h>=r+1 for independent residual rank r. Whenever the rank r determinant is nonzero with p-adic valuation at least E, necessarily
```
p^E <= B^r/(r+1)^(r-1),  p-1 >= qh(B-r+2)(B+1)
```
(the latter when B-r+2>0). This is the overlapping counterpart of the disjoint price.

## Literal rank-three improvement

Take p=159017=1+8*139*143, q=2, counts (139,143,4). Four paths have half-lengths (27,29,41,43), total B=140. Their signed reads in visible labels 1,2,3 are
```
(-27,  0,   2)
( 29,-29,   0)
(  2, 39, -40)
(  0,  0,  43)
```
The determinant of differences against the fourth is -159017. Each row meets its positive/negative mass cap. Since p is prime, the Smith factors are (1,1,p). Both shores avoid blind labels and have exactly 138 and 140 occupied vertices. The 280 distinct roots are fewer than 444 in the minimum disjoint fixture, at prime 159017 rather than 404969. This does not establish the unrestricted minimum, nor even the exact theta minimum.

For this particular even-path rank-three subclass with h=4,q=2, the first possible prime is at least 135193. Indeed p>=8(B-1)(B+1)+1 and p<=B^3/16 force B>=128 (B>=4; B^3/16-8B²+7<0 for 4<=B<=127). If p<=135193 then m>=127,n>=129 and the product bound forces m<=131,n<=133. Enumerating odd coprime pairs with p multiple of 8mn plus one leaves just 131065 (composite by 5) and 135193, subject to the cubic cap. B=128 is thus impossible, and B=129 needs m>=129,n>=131 so p>=135193>129³/16. The theta minimum root count lies between 260 and 280; prime minimum between 135193 and 159017. The two smaller candidate primes 135193 and 141481 resisted a restricted search around the determinant extremizer, but this is not a full exclusion.

## Exact certificate, including actual Teichmüller labels

```js
const p=159017,m=139,n=143,l=[27,29,41,43],v=[[-27,0,2],[29,-29,0],[2,39,-40],[0,0,43]];
for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
if(det(...v.slice(0,3).map(a=>a.map((x,j)=>x-v[3][j])))!==-p)throw Error("determinant");
let rows=[],a0=0,b0=0;
for(let i=0;i<4;i++){
 let s=l[i],pos=[],neg=[];
 v[i].forEach((x,j)=>{for(let k=0;k<Math.abs(x);k++)(x>0?pos:neg).push(j+1)});
 if(Math.max(pos.length,neg.length)>s)throw Error("cap");
 while(pos.length<s)pos.push(0);while(neg.length<s)neg.push(0);
 for(let j=0;j<s;j++){
  let left=j===0?1:a0+j+2,right=j===s-1?2:a0+j+3;
  rows.push([left,b0+j+1,pos[j]],[right,b0+j+1,neg[j]]);
 }
 a0+=s-1;b0+=s;
}
const mods=[m,n,4],M=(p-1)/2,P=BigInt(p),Q=P*P;
const inv=(x,m)=>{for(let j=1;j<m;j++)if(x*j%m===1)return j;throw Error("inverse")};
const addr=r=>r.reduce((s,x,i)=>s+x*(M/mods[i])*inv((M/mods[i])%mods[i],mods[i]),0)%M;
const pow=(a,b,m)=>{let z=1n;a=BigInt(a);b=BigInt(b);while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z};
if(p-1!==8*m*n||pow(3,p-1,P)!==1n||[2,139,11,13].some(f=>pow(3,(p-1)/f,P)===1n))throw Error("primitive");
const z=pow(3,p,Q),A=rows.map(addr);
if(z!==15545024872n||rows.length!==280||new Set(A).size!==280||A.includes(0)||Math.max(...A)!==74640)throw Error("address");
if(rows.some(r=>r[0]<=0||r[0]>=m||r[1]<=0||r[1]>=n))throw Error("shore");
for(let i=0;i<A.length;i++)for(let j=0;j<3;j++){
 let k=(p-1)/mods[j];
 if(pow(pow(z,A[i],Q),k,Q)!==pow(z,k*rows[i][j],Q))throw Error("label");
}
```
All 840 named clock label checks pass. At common depth cap two, the single p Smith channel survives as Z/p after saturated forest elimination. No global shtuka conclusion.

## Historical structural bridges

- [March S58 Paley Parseval simplex](https://github.com/eliottcassidy2000/math/blob/f643b7a0e6304aa67f5b959503654f5ff597b1c1/04-computation/elementary_symmetric_h.py): the old Hamilton observable was decomposed into elementary symmetric functions of spectral values. The present e_r has all positive coefficients, so uniformity has a direct proof rather than a local spectral Hessian argument.
- [July S212 signed-box interference](https://github.com/eliottcassidy2000/math/blob/9a7e4e701edeacf437de073c0ad14426b536527e/01-canon/theorems/THM-675-signed-box-run-interference-and-the-composed-dichotomy.md): coherent rather than independent relation signs changed the approximation direction in the lonely-runner bank. Here the common omitted path makes all signed omission cofactors add exactly on a directed third-label cycle. The transfer is the accounting of signed interference, not a lonely-runner theorem.
- [March S20co quotient-metagraph Tutte evaluations](https://github.com/eliottcassidy2000/math/blob/89888c7170fcc0dbc5d03395e3272f1340bed475/05-knowledge/results/tutte_metagraph_s20co.out): the first-tree coefficient already distinguishes sizes 3,4,5. The new determinant envelope is exactly a weighted spanning-tree deletion polynomial of a two-vertex multigraph with r+1 edges: one original path remains intact and one edge is cut in every other path. The half-length weights price the signed third-clock incidence, not ordinary full-length tree counts.
