# Exact complex Frobenius orbit-trace distance at every rank and order

The [complex rank-one](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78e89e3474054e3c69c9136fa33eabe9b0827641/sources/artin-complex-rank-one-arbitrary-orbit-noise-exact-distance.md) and [rank-two](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48de5fed861bed9e9d90202793a51766522a9980/sources/artin-complex-rank-two-arbitrary-orbit-distance.md) formulas extend to every rank. Write m=∏p_i^a_i>1 with a_1≥⋯≥a_w. Complex Frobenius spectra have order dividing m. Read one named report for each power-trace Galois orbit, with the rank trusted. For rank R≥1 put t=min(w,floor(log₂(2R))). Then
```
minimum distance = product_(i>t) (a_i+1).
```
In particular for m=180 it is 6 at rank one, 2 at ranks two and three, and 1 from rank four on. Arbitrary e wrong reports and u marked erasures first permit a conflict when 2e+u reaches this distance. Equivalently, if s is the smallest positive number of axes whose removal brings the product of the remaining (exponent+1) values down to that budget, the first rank is 2^(s−1). If the budget is zero, all spectra are distinguishable. This counts a whole Galois orbit as one slot, not independent reports for its representatives. It does not impose exact order or a global realization.

## A slice proof for arbitrary integer differences

Identify eigenvalue indices by CRT with the grid ∏ Z/p_i^a_i Z. For an integer signed multiplicity array f let L=Σ|f|. Its power-trace differences are the discrete Fourier transform, and vanishing is constant on each frequency orbit under the Galois unit group. An orbit is specified by the conductor exponent on each axis, so the i-th axis has a_i+1 possible orbit coordinates.

We prove the stronger statement for any nonzero integer f: if L<2^(t+1), its nonzero orbit count is at least the product of the smallest max(w−t,0) axis sizes. Equivalently use t=floor(log₂ L). Induct on the number of axes, cutting on one prime-power eigenvalue coordinate. Regard f as a list of signed arrays f_j on the smaller grid.

* **Exactly one nonzero slice.** Every frequency along the removed axis merely multiplies that slice's Fourier transform by a root of unity. Its support therefore occurs at all a_i+1 orbit positions on that axis. Apply induction with the same L.
* **At least two nonzero slices.** Choose a nonzero f_j of smallest integer mass, at most L/2. For any fixed remaining frequency at which its transform is nonzero, inversion along the removed prime-power axis guarantees some full frequency with nonzero transform. This gives at least one full orbit above each remaining orbit in the support of f_j. Apply induction with one less binary digit of mass.

In the first case the product retains the removed axis, in the second case it can drop it. The minimum over these choices is exactly the product obtained by dropping the t largest sizes. The argument makes no assumption about the shape of erased or corrupted slots, nor about cancellation at resonant frequencies. For two rank-R spectra L≤2R, giving the claimed lower bound.

For equality, choose the t axes with largest exponents. Use on each of them the signed difference of two eigenvalue indices separated by p_i^(a_i−1). Its transform is nonzero exactly at primitive frequencies on that axis, a single orbit. On every other axis use a delta, nonzero at all frequency orbits. Tensor the arrays. Its signed mass has 2^(t−1) points on each side since t≥1, and its support is exactly the indicated product. Padding by common eigenvalues reaches any larger rank. The rank slot is zero automatically for this difference; the usual split of disagreements between the two possible errors gives the stated noise threshold.

The finite replay computes trace words as integer vectors modulo cyclotomic polynomials. It exhausts orders through 18 in the displayed small test list at ranks at most three, and also checks m=30 through rank two. The proof itself has no size cutoff.

```js
const ds=m=>Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0);
function div(a,b){
 a=a.slice();const q=Array(a.length-b.length+1).fill(0);
 for(let i=q.length-1;i>=0;i--){
  const c=a[i+b.length-1];q[i]=c;
  for(let j=0;j<b.length;j++)a[i+j]-=c*b[j];
 }
 if(a.some(Boolean))throw Error('cyclotomic division');return q;
}
const phi=new Map;
function cyclo(m){
 if(phi.has(m))return phi.get(m);let a=Array(m+1).fill(0);a[0]=-1;a[m]=1;
 for(const d of ds(m))if(d!==m)a=div(a,cyclo(d));phi.set(m,a);return a;
}
function basis(m){
 const a=cyclo(m),d=a.length-1,z=[Array(d).fill(0)];z[0][0]=1;
 while(z.length<m){const v=z.at(-1),c=v[d-1],t=[0,...v.slice(0,-1)];
  for(let i=0;i<d;i++)t[i]-=c*a[i];z.push(t);}
 return z;
}
function exponents(m){
 const a=[];
 for(let p=2;p<=m;p++)if(m%p===0){let e=0;while(m%p===0){m/=p;e++;}a.push(e);}
 return a.sort((x,y)=>y-x);
}
for(const m of [2,4,6,8,10,12,15,18,30]){
 const F=basis(m),D=ds(m).slice(0,-1),rad=exponents(m);
 for(let R=1;R<=(m===30?2:3);R++){
  const W=[];function fill(a,c){if(c.length===R){
   W.push(D.map(d=>F[0].map((_,i)=>c.reduce((s,j)=>s+F[j*d%m][i],0)).join()));
   return;
  }for(let k=a;k<m;k++)fill(k,[...c,k]);}
  fill(0,[]);
  let best=Infinity;
  for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)
   best=Math.min(best,W[i].reduce((s,x,k)=>s+(x!==W[j][k]),0));
  const t=Math.floor(Math.log2(2*R));
  if(best!==rad.slice(t).reduce((s,a)=>s*(a+1),1))throw Error([m,R,best]);
 }
}

```
