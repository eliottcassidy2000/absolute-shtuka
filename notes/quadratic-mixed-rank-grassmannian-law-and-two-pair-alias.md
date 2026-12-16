# Quadratic mixed-rank pricing: exact marginals, and a joint comparison obstruction

The [four-line tower example](frobenius-quantile-tower-defect-and-one-mixed-rank.md) shows which queried defect the tower needs. The [full finite Grassmannian law and 6,572 direct checks](https://github.com/eliottcassidy2000/math/blob/37e3ec5d4fcf5881352ca1e88e072b748b866c16/research/frobenius-quadratic-mixed-rank-exact-grassmannian-law.md) price that defect at every descended rank, including its number of occurrences. For a conjugate pair A,B with common intersection C, asymmetric rank a=dim(A/C), and N-dimensional ambient space, the maximum unhalved mixed defect on a descended r-plane is min(r,a,N−r). It remains sharp despite imposing actual coefficient descent on the queries. The histogram depends only on the dimensions of C, A/C and the complement of A+B.

This companion answers a different question motivated by [the quartic complementary cross-ratio](quartic-complementary-frobenius-median-cross-ratio.md): can one retain the entire marginal query histogram of *each* pair and then reconstruct the joint correction? No. Even if every pair of the four charts is complementary, the count of rational queries that are cost-free for both quadratic comparisons can change.

## Two actual quadratic pairs over a common base

Fix q odd and at least 5. Let F=F_q, K=F_(q²) and E=F_(q⁴). Regard E as a four-dimensional F-space; the K-action by multiplication splits E⊗_F K into eigenspaces A,B of rank two, interchanged by coefficient Frobenius. A rational two-plane has zero unhalved mixed defect iff it is stable under this K-action, equivalently it is a K-line in E, so there are q²+1 such queries. All other rational two-planes have unhalved defect 2 by the rank law. This equivalence also follows because zero defect means the plane splits on the axes and its two intersections have the same rank.

Choose g primitive in E. For s=1 or 2 put a=g^s and S_a(x)=ax+x^q. This is an F-linear automorphism: a nonzero kernel would require x^(q−1)=−a, but −1 is a (q−1)-st power and q−1 does not divide s. Let the other pair be S_a A,S_a B. On E⊗_F K, multiplication by a preserves each axis invertibly, and x↦x^q swaps axes invertibly. Hence S_a A and S_a B are graphs with both projections invertible. Each of the six chart pairs is complementary in *both* configurations. Every labeled nontrivial meet and join rank agrees, and both marginal defect histograms agree exactly.

Now the image of K v is a K-line iff av and v^q are K-dependent, because t↦t and t↦t^q are K-linearly independent as functions on K. Thus the number of common defect-zero queries is the number of solutions to
```
[v]^(q−1)=[a] in E^×/K^×, a cyclic group of order q²+1.
```
The gcd of q−1 with q²+1 is 2. The first configuration has no common zero query, and the second has two. In particular the histogram of the sum of the two corrections is different, despite identical separate histograms. This gives a concrete demand for the comparison operator in staged repair. The fixtures are two quadratic pairs over one common smaller field, not claimed to be one quartic Frobenius orbit. The proof supplies no cross-prime gluing.

## Replay over F₅

The field is F₅[z]/(z⁴−3), and the search finds primitive g=1+z. It enumerates all 26 lines over F₂₅ before and after each of the two comparison maps.

```js
const q=5,Q=q**4;
const digs=x=>Array.from({length:4},(_,i)=>Math.floor(x/q**i)%q);
const enc=d=>d.reduceRight((a,x)=>a*q+(x%q+q)%q,0);
function mul(x,y){const a=digs(x),b=digs(y),c=Array(4).fill(0);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)c[(i+j)%4]+=a[i]*b[j]*(i+j>=4?3:1);
 return enc(c);
}
function pow(x,n){let a=1;for(;n;n>>=1,x=mul(x,x))if(n&1)a=mul(a,x);return a;}
const plus=(x,y)=>enc(digs(x).map((v,i)=>v+digs(y)[i]));
let g=2;while([2,3,13].some(p=>pow(g,624/p)===1)||pow(g,624)!==1)g++;
const K=Array.from({length:625},(_,x)=>x).filter(x=>pow(x,25)===x);
function line(v){return K.map(t=>mul(t,v)).sort((a,b)=>a-b).join();}
const reps=Array.from({length:26},(_,i)=>pow(g,i)), R=new Set(reps.map(line));
for(const s of [1,2]){
 let a=pow(g,s), transfer=x=>plus(mul(a,x),pow(x,5));
 if(new Set(Array.from({length:625},(_,x)=>transfer(x))).size!==625)throw Error('transfer');
 let share=0;
 for(const v of reps){const im=K.map(t=>transfer(mul(t,v))).sort((a,b)=>a-b).join();share+=R.has(im);}
 if(share!==2*(s===2))throw Error([g,s,share]);
 text({g,s,share});
}
```
