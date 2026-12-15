# Affine-plane quotient margins have sharp gluing arity p+1

The [all-directions incidence inverse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d49bae27d707b1e85da954c830c7668a2d92ce6/sources/witt-regular-noncyclic-trace-margins-affine-plane-obstruction.md) gives an integral obstruction for the complete affine plane. Here partial sets of directions have explicit moment tests, and the first possible joint failure can require *every* direction. This is the split regular torsor indexed by F_p², not a noncyclic unramified field extension.

Let R be a mixed characteristic DVR with uniformizer π, residue cardinality q, and e=v_π(p). Choose r distinct projective directions v in F_p² dual, 1≤r≤p+1, with one linear form L_v per direction. A point array assigns additive margins y_v(a) on the p fibers of each L_v. Targets must have common total T. For j=1,...,p−1 compute the moment vector
```
μ_j(v)= Σ_(a∈F_p) a^j y_v(a).
```
At precision k compute this in R/(π^min(k,e)), so representatives of the mod-p coefficients do not matter. Let V_j be the matrix with row v the homogeneous monomials of degree j evaluated at v. Then, **in addition to common totals at precision k**, the exact test is μ_j∈im V_j for every j. There are
```
q^[ k(p²−1−r(p−1)) + min(k,e) (r−1)(r−2)/2 ]
```
preimages of each allowed target modulo π^k. The integral test uses the same moments modulo p and exact common totals. For r=2 there is no moment obstruction. For r=p+1 this recovers the full-plane formula.

## Necessity, sufficiency, and the wild Smith factors

Modulo p, each target moment is the weighted sum of L_v(x)^j over points x. Expanding gives the degree-j monomial evaluations in v, with all binomial coefficients units for j<p. Conversely all moments in x of total degree at most p−1 can be prescribed independently modulo p: the corresponding monomial functions are linearly independent on F_p², since each separate exponent is <p. The moment transform at each direction is invertible Vandermonde on the p distinct values a. Thus prescribing each homogeneous degree separately is both necessary and sufficient modulo p, and works over any R/(π^min(k,e)) by extending scalars from F_p.

To lift beyond p, it suffices to show the integral margin image contains p times its entire compatible target lattice C_r. First put a mass pT at the origin. For each direction, the remaining desired p-margins have the form p g_v(a) with Σ_a g_v(a)=0. Add the array g_v(L_v(x)) on points. In direction v it contributes p g_v(a); in each other direction, a fiber meets every fiber of L_v once, and the contribution is zero. This argument includes the case of one direction. To lift a congruence, subtract a chosen lift of a mod-p solution; the remaining target is in p C_r (or zero if k≤e). Exact common totals and saturatedness of C_r let any finite-digit compatible target be lifted as a compatible integral target before applying this step.

The homogeneous rank is min(r,j+1) by the projective Vandermonde matrix, including the direction at infinity. Thus the compatible target rank is 1+r(p−1), and the cokernel is killed by p with exactly (r−1)(r−2)/2 copies of R/p. Smith factors are only units and p, with the remaining input directions free. Counting unit, p, and free coordinates gives the formula.

## A single top moment passes every proper direction bank

Choose one distinguished direction. Put y(0)=p−1 and y(a)=−1 for all a≠0 there; put zero margins in the other p directions. All totals are zero. Modulo p the only nonzero moment is degree p−1 at the distinguished direction, equal to one. Every set of at most p directions passes: the top-degree homogeneous matrix is onto there and the other degrees have zero targets. With all p+1 directions, a homogeneous polynomial of degree p−1 vanishing on the other p projective directions is identically zero. It cannot give the required nonzero moment. This proves the sharp Helly arity p+1, already over the residue ring and with each proper subfamily realizable integrally. The failure remains at every higher precision. The certificate is an active degree, not a failure to agree on pairwise total norms.

For p=5, four, five, and six directions impose respectively three, six, and ten independent wild congruences inside the compatible target lattice. There is a concrete six-direction target that passes all five-direction tests. Over a deep log ball the additive argument transfers to multiplicative coset norms; it gives no conclusion about a common arithmetic pivot in the released Witt-frame proof.

### Small exact replay

```js
function pow(a,j,p){let c=1;while(j--)c=c*a%p;return c;}
function rank(A,p){
 let n=A[0].length,k=0;for(let j=0;j<n&&k<A.length;j++){
  let h=k;while(h<A.length&&!A[h][j])h++;if(h===A.length)continue;
  [A[k],A[h]]=[A[h],A[k]];let u=pow(A[k][j],p-2,p);
  for(let i=k+1;i<A.length;i++){let d=A[i][j]*u%p;if(d)for(let l=j;l<n;l++)A[i][l]=(A[i][l]-d*A[k][l]+p*p)%p;}
  k++;
 }return k;
}
for(const p of [2,3,5,7]){
 const P=Array.from({length:p*p},(_,i)=>[Math.floor(i/p),i%p]);
 for(let r=1;r<=p+1;r++){
  let A=Array.from({length:r*p},(_,i)=>{let v=Math.floor(i/p),a=i%p;return P.map(([x,y])=>+(a===(v===p?y:(x+v*y)%p)));});
  let C=1+r*(p-1),c=(r-1)*(r-2)/2;
  if(rank(A,p)!==C-c)throw Error([p,r]);
 }
 for(let omit=-1;omit<=p;omit++){
  let A=Array.from({length:p+1},(_,v)=>v===p?[...Array(p-1).fill(0),1]:Array.from({length:p},(_,j)=>pow(v,j,p))).filter((_,v)=>v!==omit);
  const R=A.map((x,i)=>[...x,+(omit!==0&&i===0)]);
  if((rank(R,p)===rank(A,p))!==(omit!==-1))throw Error([p,omit]);
 }
}
```
