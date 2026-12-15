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
