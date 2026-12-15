# Partial affine trace banks: exact unequal-depth tests and fibers

Extend the [all-directions split affine-plane obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d49bae27d707b1e85da954c830c7668a2d92ce6/sources/witt-regular-noncyclic-trace-margins-affine-plane-obstruction.md). Fix d named parallel classes of lines in F_p², 1≤d≤p+1. Over a mixed-characteristic (0,p) DVR R with uniformizer π, residue cardinality q, and e=v_π(p), read the coset sums of a point array. Each class can be supplied at its own precision k_i. This is a regular **split** torsor, or a deep-unit norm comparison after the logarithm, not a noncyclic unramified local field.

At equal precision the lattice of targets with matching class totals has rank 
```
r_d=1+d(p−1).
```
Into that lattice, the nonzero Smith factors are units and p. **Exactly b_d=binom(d−1,2) factors equal p**, with none for one or two classes. The other r_d−b_d factors are units. The point array is rationally determined only at d=p+1; for a partial bank its rational kernel has dimension p²−r_d.

## A backprojection kills the entire obstruction by p

For compatible margins y with common total z let S(P) be the sum of the d requested line values through P. Summing S on a requested line l gives p y_l+(d−1)z, by its intersections with the other classes. If d≤p, choose any one line l_0 of an **omitted** class. Its indicator sums to one on every requested line, so S−(d−1)z·1_(l_0) maps to p y. If d=p+1 use S−z, as in the full-plane proof. Thus p times the compatible lattice lies in the image. This recovers the full p-torsion restriction directly; the [Chandler–Sin–Xiang full affine incidence theorem](https://arxiv.org/abs/math/0312506) is the classical all-directions comparator.

Modulo p, the functions of one linear form span all powers L_i^j for 0≤j<p via the fiber Vandermonde matrix. In degree j the d powers of distinct projective forms have rank min(d,j+1): for finite slopes this is Vandermonde with binomial coefficients nonzero modulo p, and the possible infinity point supplies the last coordinate when needed. Degrees stay independent on the affine plane because each individual variable degree is <p. The rank is therefore Σ_(j=0)^(p−1) min(d,j+1)=r_d−b_d. This proves the Smith assertion.

## Exact membership with unequal precision

First compare the class totals at every shared precision. For the remaining test let m_i=min(k_i,e). In class i, label lines by L_i(x,y)=t for t∈F_p, using L_i=a_i x+b_i y. At each degree j=1,…,p−1, form the moment
```
M_(i,j) = Σ_t t^j y_(i,t)  mod π^m_i.
```
Then **the moment vector must be an evaluation of a homogeneous form of degree j on (a_i,b_i), respecting its unequal precisions m_i**. Equivalently choose the j+1 classes with deepest positive m_i as pivots if they exist. Interpolate from them and compare every remaining class at its own m_i. If at most j+1 classes are available, this degree is automatic. This is well-defined in R/(p), whose prime-field copy supplies the coefficients. No degree j≥d−1 can add an obstruction.

Necessity follows by expanding (a_i x+b_i y)^j in the point sum. For sufficiency over R/(p), the monomials of total degree ≤p−1 are independent functions on the affine plane. Their point moments may therefore be specified freely over R/(p) (the evaluation matrix has a unit minor). Thus each homogeneous form of degree j, along with the common degree-zero total, can be realized independently. Vandermonde in the line label t then recovers the actual line-margin residues. Fill any missing shallow digits with this compatible choice. Above e, fill the targets freely subject only to the single common total, including at directions not supplied that far. These choices yield a full R-valued compatible margin extending the desired targets that is attained modulo p. Subtract that point-array image and use the backprojection on the remaining multiple of p. This proves sufficiency even with different precision caps.

If D_l counts the classes with k_i≥l and K=max k_i, put r_0=b_0=0. The number of distinct attainable target lists is
```
q^S,   S=Σ_(l=1)^K (r_(D_l)−[l≤e] b_(D_l)),
```
and each attainable target has exactly q^(p²K−S) point arrays modulo π^K. Indeed at each shallow degree j the deepest pivot precisions contribute their digits freely, giving min(D_l,j+1) independent digits on layer l. From level e+1 onward even the trace comparisons stop, except for common total. The fibers are cosets of the kernel.

The obstruction can require **all d directions**: at one shallow digit put every moment except degree d−2 equal to zero and select a degree-(d−2) vector outside the (d−1)-dimensional evaluation space, for d≥3. The moments convert to line margins by the invertible Vandermonde transform, and every proper subfamily interpolates at that degree. In particular three named directions need exactly one extra first-moment test, at any p; this is not a characteristic-two accident.

The [marked norm-fiber](https://github.com/eliottcassidy2000/abstract-structures/blob/ecb1b5dd3b62b16ae68deb3e7d0e99867d8078ca/abstract-concepts/marked-norm-fibers-sheet-switch-cube.md) keeps marks lost by a joint norm. Here keeping the common total is only the zeroth moment; higher moments supply the exact missing relations. No descent claim is made for a noncyclic field or for the released Lean completion.

## Finite checks

The replay counts distinct actual target tuples for every depth profile in three small cases: Z/4 at p=2, the Gaussian DVR modulo π³ (additive digits a+bπ with a modulo 4 and b modulo 2), and F₃ at p=3. All 107 profiles agree with the formula.
```js
function check(p,e,K,base){
 const dirs=p+1, pts=p*p, max=base**pts;
 const kvec=[];
 for(let h=0;h<(K+1)**dirs;h++){
  let z=h,k=[];for(let i=0;i<dirs;i++){k.push(z%(K+1));z=Math.floor(z/(K+1));}
  kvec.push(k);
 }
 const sets=kvec.map(()=>new Set());
 for(let h=0;h<max;h++){
  let z=h,A=Array(dirs*p).fill(0),B=Array(dirs*p).fill(0);
  for(let i=0;i<p;i++)for(let j=0;j<p;j++){
   const x=z%base;z=Math.floor(z/base);
   for(let t=0;t<dirs;t++){const g=t*p+(t===p?j:(i+t*j)%p);
    if(e===2){A[g]=(A[g]+(x&3))&3;B[g]^=x>>2;}else{A[g]=(A[g]+x)%base;}
   }
  }
  kvec.forEach((k,ix)=>{
   let s=0, mul=1;for(let t=0;t<dirs;t++)for(let j=0;j<p;j++){
    const w=k[t], g=t*p+j;
    let a;
    if(e===2)a=w===0?0:w===1?A[g]&1:w===2?(A[g]&1)|2*B[g]:A[g]|4*B[g];
    else a=A[g]%(p**w);
    s+=mul*a;mul*=p**w;
   }
   sets[ix].add(s);
  });
 }
 kvec.forEach((k,i)=>{
  let rho=0;for(let j=1;j<=K;j++){const d=k.filter(x=>x>=j).length;if(d)rho+=1+d*(p-1)-(j<=e?(d-1)*(d-2)/2:0);}
  if(sets[i].size!==p**rho)throw [p,e,k,sets[i].size,p**rho];
 });
 return kvec.length;
}
console.log(check(2,1,2,4),check(2,2,3,8),check(3,1,1,3));
```


## Equal-precision multiplicative norms: no logarithm required

There is a second, genuinely shallow extension. Apply exactly the same **integer** incidence map to any finite abelian group U, replacing sums by products and integer coefficients by powers. In particular U can be the full unit group (R/π^k)^× of the split torsor, not just a deep principal-unit ball. For d requested directions at equal precision, membership is exact:
1. Every parallel-class product must be the same unit.
2. Test the same homogeneous moments, now in the F_p-vector space U/U^p: the degree-j margin moment is the class of the product of y_(i,t) raised to t^j, with exponents interpreted in F_p.

Necessity follows from the residue-field incidence matrix in that vector space. To prove sufficiency, lift an array matching the margins in U/U^p. Its residual margins are coordinatewise p-th powers and still have a common total. They are p-th powers of a **compatible** margin list: independently take a root of the total and of the first p−1 margins in each class, then use the total to set the last margin. The integral backprojection formula realizes the p-th powers of all compatible lists, so it corrects this residual exactly. This argument uses no p-adic logarithm and no choice of individual roots that has to be compatible across intersecting lines.

The full fiber size at every attainable target is
```
|U|^(p²−r_d) · |U[p]|^b_d .
```
Indeed the Smith calculation holds over Z: its cokernel is killed by p by the integral backprojection, and reduction mod p gives exactly b_d factors p. The unimodular row and column changes act on any abelian group U. A unit Smith factor is bijective, a p factor contributes exactly |U[p]| choices, and free point coordinates contribute |U|.

For the Klein-four plane with all three directions, r_d=4 and b_d=1. Hence the actual full-unit norm fiber is counted by square roots of unity, *not* by the additive trace size unless one is in a linearizable ball. For a dyadic ramified base, the [exact square-root count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a34819a61e89605810bec2c9c1f6886eaea7338/sources/hardy-projective-symplectic-ramified-sign-gate-and-counts.md) gives q^floor(k/2) through 2e and 2q^e above it. Thus in Z/8 the trivial three-class target has four correcting unit arrays, while the additive target has two; the former all come from putting the same square root of 1 at all four points. Exhausting the four units confirms the example. This section makes no claim that different unit-depth caps follow directly from the additive unequal-depth calculation.

The [independent partial-direction Smith proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eca6f344d36394b889953f725020cf0ddaf8ccdb/sources/witt-affine-plane-partial-norm-margins-sharp-helly.md) and the [independent unequal-depth unramified calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/5bde02847a4ca0b36555876644ecd2f81a02cf87/abstract-concepts/witt-split-noncyclic-partial-margins-exact-smith-and-unequal-depth.md) agree with the directions and first-digit findings. The extensions here retain the full ramified layer range and the separate shallow multiplicative count.


## Unequal full-unit budgets: use the power-class flag, not the digit flag

Let \(G_i=(R/\pi^{k_i})^\times\), \(K=\max k_i\), and \(G=(R/\pi^K)^\times\). The following works for any chain of quotients of a finite abelian group G. Put \(W_i=G_i/G_i^p\), and \(w_i=\dim_{\mathbf F_p}W_i\). These quotient spaces form a flag of successive projections from \(W=G/G^p\).

First compare products in the common quotient of each pair of classes. For degree j take the j+1 directions with largest budgets, or all directions if there are fewer. Lift their j-th moments to W and interpolate a degree-j homogeneous polynomial; for each other direction compare the evaluation in its own W_i. Any choices of pivot lifts give the same answer there, since the pivot depths are at least as large. This gives a necessary and sufficient test for the original full-unit margins, with no logarithm.

Indeed the tests produce compatible polynomial evaluations in W for each degree, hence a point array over W by the mod-p incidence rank calculation. Lift the array to G. Residual margins lie in \(G_i^p\); their products agree through overlaps. Choose a pth root of the deepest common product and reduce it to each class. Choose roots of the first p−1 residual margins locally and determine the last from the reduced common root. Lift this compatible list to G by choosing lifts of the first p−1 roots in each class and setting the last from the common root. The integral backprojection gives an actual point correction for the pth powers. Conversely any point array passes all tests.

The number of passing distinct reports and the number of lifts of each are respectively
```
I = |G| · ∏ |G_i|^(p−1) / p^( ∑_t b_(D_t) ),
|G|^(p²) / I ,
D_t = #{ i : w_i ≥ t },    b_d = (d−1)(d−2)/2 for d≥1.
```
To see this, the total and the first p−1 margins in every class freely parametrize the compatible reports. Their reductions fill the compatible reports over the W_i with equal-sized fibers. Choose a basis adapted to the nested kernels W→W_i. Each basis coordinate is now exactly the field incidence problem for D_t directions, so its obstruction codimension is b_(D_t). This makes explicit why a ramification digit count cannot substitute for the power-class flag.

Example: in the Klein-four plane over Z/32 with budgets (2,3,5), the power-class widths are (1,2,2) rather than (2,3,5). One obstruction bit survives; there are 2,048 compatible reports, 1,024 attainable and 64 lifts of each. The all-1 report is attained by the all-1 point array. Exhaustion over units mod 8, 16, and 32 verified all 405 budget triples, including omitted directions. For example, if one moves that first cap from 2 to 3, the second obstruction bit switches on, and the number of attainable reports stays 1,024 despite doubling the compatible report count. This is a split-torsor result; no field descent or comparison of released global heights is asserted.
