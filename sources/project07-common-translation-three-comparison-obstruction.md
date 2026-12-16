# Project 07: one common translation, or a three-comparison obstruction

**Exact local frame result.** Given a finite bank of conjugate-style affine comparisons over a discretely valued field, one bounded source translation meets all forward and inverse denominator budgets if and only if every subbank of at most **three** comparisons does. Three are necessary even at a split rational prime. The test is linear in the number of comparisons, measured in valuation-field operations. At finitely many rational places these bounded translations can be selected by one rational pair. This treats the affine operator lattice, not the minimum bill of a frozen polynomial or the missing global shtuka.

## From the marked pair to a bank

In the [original normalization](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95), the marked coefficient ρ produces a shift −ρ/(ck). Here regard operators x−a_i y+β_i as fixed input; the permitted change is **one** translation x↦x+u, y↦y+w of the common source coordinates. We do not vary the marked coefficient choices independently. Set c_i=β_i+u−a_i w, with all slopes integral. Restrict comparisons to pairs with distinct slopes. For an edge ij put s_ij=v(a_i−a_j)≥0 and η_ij=c_j−c_i.

In the [combined Smith calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1caae1629d717c9f768a0460da4f3d9e548a4dc8/sources/project07-combined-affine-frame-smith-spectrum.md), the matrix in the common coordinate x−a_i y, after the integral row subtraction, is
```
1   0   c_i
0   δ   η_ij
0   0   1
```
with δ=a_i−a_j. Its inverse has nonintegral candidates −c_i, δ⁻¹, and −η_ij/δ. Thus forward and inverse budgets F_ij,I_ij are met exactly when
```
I_ij ≥ s_ij,
v(c_i), v(c_j) ≥ −min(F_ij,I_ij),
v(η_ij) ≥ s_ij−I_ij.
```
For every positive degree cap D, the operator bills are D times the degree-one bills: multiplication gives the upper bound and the Dth power of a variable with a maximal pole attains it. The same test therefore handles arbitrary integral budgets at degree D by dividing by D and rounding down.

## Exact elimination with one pivot

Give u,w pole bounds U,W≥0. Reject the first individual edge with I_ij<s_ij. First collect the vertex constraints v(u−g_i(w))≥−h_i, where g_i(w)=a_i w−β_i and h_i is the smallest min(F_ij,I_ij) on any incident edge. Ignore unbounded vertices. Insert a dummy vertex g_0=0,h_0=U for the u bound. Select an index * with the smallest h, and retain one edge witnessing that tight bound if it is not the dummy vertex.

For fixed w all allowed u are balls in one valued field. One has a common u iff the tightest ball fits in all others, equivalently iff v(g_*(w)−g_i(w))≥−h_i for every i. Then take u=g_*(w). The seam constraints v(c_j−c_i)≥s_ij−I_ij do not use u at all. We are left with valuation inequalities of one variable w, each v(Aw+B)≥r, plus v(w)≥−W. Each is an explicit ball when A≠0; when A=0 it is either vacuous or impossible. Take the center of a tightest remaining ball and test it against all the other balls. No covering search or higher rank Smith calculation is needed.

An impossible constant comes from at most two original edges. Two conflicting w-balls use at most **three** edges: a seam ball has a single witnessing edge, a vertex ball uses one edge for its own h and possibly one for the pivot, and any two vertex balls share that same pivot edge. A dummy bound costs no edges. The same supporting inequalities persist when all unsupported edges are removed, so this is a certificate for an actual subbank, not an artefact of recomputing the pivot. This proves the iff and the linear algorithm. The common feasible w set is itself the tightest ball.

## Sharp six-mark example over Q₅

Take three disjoint edges with slopes (0,5), (1,6), (2,7). Set β on their respective two endpoints to (0,0), (0,0), (1/5,1/5). Use U=W=1 and the same edge budgets (F,I)=(0,1) on all three. Each edge collision has s=1; its seam condition is automatic once both residual shifts are integral. Multiply u,w by 5 and reduce modulo 5. Each edge then asks for the same affine line to hit one of the three points
```
(a mod 5, 5β mod 5) = (0,0), (1,0), (2,1).
```
Any two points admit a line, but the three are not collinear. Every proper edge subbank and every proper induced mark subbank works. This is a six-mark sharp example for sparse comparison banks, not a six-mark lower bound for the complete graph.


## Dense banks: three marks suffice with uniform budgets

With edge-dependent budgets the sparse six-mark lower bound also holds on a complete graph: simply append all cross edges to the sharp example with F=I=1. Their slopes have unit cross differences and their conditions are automatic under the allowed pole depths. Removing any mark still deletes one of the three tight comparisons.

With **uniform** F,I and a complete graph, a sharper theorem holds: failure is already visible on three *marks*, not just three comparisons. Set h=min(F,I). For fixed w retain all the u-balls and the dummy ball. Pairwise intersection is necessary and sufficient, since intersecting valued-field balls are nested. A vertex and the dummy give one w-ball supported on one mark. A pair ij of genuine marks makes one w-ball B_ij after combining their u-ball compatibility and the seam constraint; its valuation radius is r_ij=max(−h−s_ij,−I), and its center is (β_j−β_i)/(a_j−a_i). Add the cap on w as a ball with no supporting marks. An impossible constant uses at most two marks. Otherwise failure is a disjoint pair of w-balls. Only two pair-balls on four distinct marks need further attention. Choose a cross edge whose slope separation valuation is at most min(s_ij,s_kl): to see this, take the internal edge with smaller valuation and any endpoint of the other edge, and apply the ultrametric inequality to its two endpoints. The cross ball has radius exponent at least max(r_ij,r_kl). It therefore cannot intersect both disjoint pair-balls, because if it intersects either it is contained in it. The new disjoint pair of balls uses just three marks. The bound is exact: over Q₅ take slopes (0,1,2) and shifts (0,0,1/5), U=W=1 and F=I=0. Every pair admits a line in the reduced residue plane, but not all three.

## One rational translation at finitely many places

Take a finite set S of rational primes, a common bank over Q, and local data/budgets as above at each place. If the local criterion succeeds at all primes in S, the fractional classes u_p mod Z_p and w_p mod Z_p of the chosen translations are enough. Adding integral u or w leaves every local vertex condition intact and changes a seam by a multiple of a_i−a_j, of valuation at least s_ij. For u take A=∏p^(U_p), and choose u=b/A by CRT so b≡A u_p mod p^(U_p) at each place. Do the same independently for w with ∏p^(W_p). These rationals are integral outside S, and centered choices give |u|,|w|≤1/2. Thus one rational pair meets the budgets on S and spends no new translation denominator outside S. At a place outside S where all original slopes and shifts are integral and the retained slope differences are units, the comparisons stay integral in both directions. This does not repair a bad original slope at other places, impose canonical normalization after recentering, or supply the geometric arithmetic object of Project 07.

## Transfer ledger

- The [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) insists on one frame for all precision claims. Here that becomes retention of a single witnessed pivot even in an obstruction.
- [Affine-line tournament torsion gluing](https://github.com/eliottcassidy2000/math/commit/99973a284a95a6d388f2eeeee379040f538117db) uses one line constant per piece with a graph of comparisons. The transfer is the common gauge variable, not the min-cut formula: pole balls can reject three disjoint comparisons where their graph has no cycle.
- [Two-anchor allowed-bad-prime gluing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9880e3f1d35e4439bfa14f1f99e6b2396a3c5f3f/sources/two-anchor-integral-gluing-allowed-bad-primes.md) treats denominators and allowed primes as part of the repair. Here CRT solves only fractional recentering classes; heights of marked polynomials do not follow.
- The [Gilbreath dyadic-anchor graph boundary](https://github.com/eliottcassidy2000/math/blob/3df24b8004bf6d87c5c53b95dc850b5f3440b217/research/gilbreath-dyadic-anchor-graphic-matroid-and-fano-boundary.md) is a useful opposite example: pair tests there stop being ordinary graph incidence. Here small witness size comes from a one-variable ball intersection after elimination, not from graph rank.

## Exact finite replay

At p=5, the script scales u,w,β by 25. With these inputs every relevant congruence has modulus dividing 125. It compares elimination with brute enumeration for 2,048 varied banks and all seven nonempty subbanks of the sharp example.

```js
const A=require('node:assert/strict');
const p=5,N=125, pow=k=>p**Math.max(k,0);
function vp(x){if(!x)return Infinity;let k=0;while(x%p===0){x/=p;k++;}return k;}
const mod=(x,m)=>((x%m)+m)%m;
function solve(a,b,E,P,Q){
 const V=[[-1,0,0,P]], C=[[1,0,2-Q]];
 for(let id=0;id<E.length;id++){
  const [i,j,F,I]=E[id],s=vp(a[j]-a[i]);
  if(s>I)return false;
  V.push([id,a[i],b[i],Math.min(F,I)],[id,a[j],b[j],Math.min(F,I)]);
  C.push([a[i]-a[j],b[j]-b[i],2+s-I]);
 }
 const z=V.reduce((x,y)=>x[3]<=y[3]?x:y);
 for(const entry of V) C.push([z[1]-entry[1],entry[2]-z[2],2-entry[3]]);
 let R=0,M=1;
 for(let [a,b,k] of C){
  if(k<=0)continue;
  const d=Math.min(k,vp(a));
  if(vp(b)<d)return false;
  if(d===k)continue;
  a/=pow(d);b/=pow(d);
  const q=pow(k-d);
  let v=0;while(mod(a*v+b,q))v++;
  if(mod(R-v,Math.min(M,q)))return false;
  if(q>M){M=q;R=v;}
 }
 return true;
}
function brute(a,b,E,P,Q){
 for(let y=0;y<N;y+=pow(2-Q))for(let x=0;x<N;x+=pow(2-P)){
  const c=a.map((t,i)=>b[i]+x-t*y);
  if(E.every(([i,j,F,I])=>{
   const s=vp(a[j]-a[i]); return I>=s &&
     Math.min(vp(c[i]),vp(c[j]))>=2-Math.min(F,I) &&
     vp(c[j]-c[i])>=2+s-I;
  }))return true;
 }
 return false;
}
const a=[0,5,1,6,2,7],b=[0,0,0,0,5,5],edges=[[0,1,0,1],[2,3,0,1],[4,5,0,1]];
const masks=[1,2,3,4,5,6,7].map(mask=>edges.filter((_,i)=>mask>>i&1));
for(let i=0;i<masks.length;i++){A.equal(solve(a,b,masks[i],1,1),i!==6);A.equal(brute(a,b,masks[i],1,1),i!==6);}
let seed=151657;
function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%n;}
for(let k=0;k<2048;k++){
 const v=a.map(()=>rnd(51)-25), E=[];
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(rnd(3)===0) E.push([i,j,rnd(3),rnd(3)]);
 const P=rnd(3),Q=rnd(3);
 A.equal(solve(a,v,E,P,Q),brute(a,v,E,P,Q));
}
console.log('2048 valuation banks and all seven nonempty sharp-example subsets');
```
