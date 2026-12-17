# Exact quadratic unramified minima at five and seven

In the first-wild split-collision comparison (against the all-zero base transcript, precision p^(ep+1), every base residue available), if roots may split over the unramified quadratic extension, the exact geometric minima are **8 at p=5** and **11 at p=7**, at every depth e≥1. Thus the [p+ceil(sqrt(p)) projective bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5dd19e301ce89c38e4f89e0bc4d224a1e7ed4356/sources/project11-quadratic-unramified-root-excess-degree-bound.md) is sharp at 5 and misses by one at 7. Count nonzero roots with multiplicity and pad by zeros to the exposed degree.

**Residue check.** The bound reduces p=5 to exhibiting d=3, and p=7 to ruling out d=3 and exhibiting d=4. The parameter d is the degree of the Frobenius rational map in the linked proof; any candidate below these bounds can have no greater d. Scale X by a nonzero base-field unit to put the coefficient A of X^d equal to one. Enumeration of all lower coefficients with nonzero constant gives these witnesses:
```
p=5: X^8 + X^3 + X^2 + 2X + 1.
p=7: X^11 + X^4 + 5X^3 + X² + X + 5.
```
Both split in the quadratic residue field, including multiplicities. The first has seven distinct roots, the second eight. No normalized X^10+X^3+R with deg R<3 and R(0)≠0 splits there at 7. The Q=0 repeated rational cluster is already excluded by the linked moment argument.

**Lift despite repeated roots.** Choose arbitrary lifts in the unramified quadratic integer ring, marking one root occurrence per distinct residue, with conjugates marked in pairs and rational lifts at the rational sites. The other occurrences can stay fixed. The desired first p−1 power sums are those producing the specified coefficient multiple of z^p−z: set s_j≡0 mod p^(e(p−j)+1) for 2≤j<p; set s_1 to the required negative linear coefficient divided by p^e, modulo p^(e(p−1)+1), as determined by the nonzero p-th residue coefficient. Initially all these targets hold mod p by Newton. At each next digit k, changing marked roots by p^kδ changes s_j by j times the corresponding weighted sum of δ times the residue to power j−1. The resulting first p−1 rows have full rank by Vandermonde (there are at least p+1 distinct sites). Over the base field the same linear map is surjective on Frobenius-compatible data: solve over F_(p²) and average the solution with its Frobenius conjugate using 1/2. Lift each correction equivariantly. This supplies a genuine split packet in the quadratic integer ring without requiring a simple-root Hensel test for the entire polynomial. The nontrivial scalar still comes from the linear determinant term. In particular, repeated residues need not force more physical root slots.

The replay counts multiplicity via derivatives; for the tested polynomials the excess bound excludes multiplicity ≥p. This is a root-sector result, not the terminal Witt witness.

```js
function quadratic(p,d){
 const M=x=>(x%p+p)%p;let ns=2;while(Array.from({length:p},(_,i)=>i).some(i=>i*i%p===ns))ns++;
 const times=([a,b],[c,h])=>[M(a*c+ns*b*h),M(a*h+b*c)];
 function evalAt(f,x){let z=[0,0];for(let j=f.length-1;j>=0;j--){z=times(z,x);z[0]=M(z[0]+f[j]);}return z;}
 const der=f=>f.slice(1).map((x,j)=>M(x*(j+1))),hit=[];
 for(let code=1;code<p**d;code++){
  if(code%p===0)continue;
  let f=Array(p+d+1).fill(0),u=code;f[p+d]=f[d]=1;
  for(let j=0;j<d;j++){f[j]=u%p;u=Math.floor(u/p);}
  const fp=der(f),fpp=der(fp);let total=0,dbl=[],high=false;
  for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   const x=[a,b];if(evalAt(f,x).some(Boolean))continue;
   total++;
   if(!evalAt(fp,x).some(Boolean)){
    if(evalAt(fpp,x).some(Boolean)){total++;dbl.push(x);}
    else {let g=fpp;for(let h=3;h<=f.length-1;h++){g=der(g);if(evalAt(g,x).some(Boolean)){total+=h-1;break;}if(h===p-1)throw Error("unresolved high multiplicity");}high=true;}
   }
  }
  if(total===p+d)hit.push([f.slice(0,d),dbl,high]);
 }
 return hit;
}
const a=quadratic(5,3),b=quadratic(7,3),c=quadratic(7,4);
if(a.length!==2||b.length!==0||c.length!==1)throw Error([a,b,c]);
```
