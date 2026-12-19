# One maximum of mixed minors gives the entire unequal-depth pullback ledger

[Two-pullback correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab945297b7f95ba20c73220ecc4c2582ad39c9/research/heraclitus-two-pullback-clipped-defect-correction.md) retains the extra comparison map at one depth. The numerical unequal-depth problem has an exact, order-free alternative: keep valuations of minors grouped by their marked target rows.

Let A be an m×n matrix over a DVR, with nonnegative row depths h_i. Write L=max h_i and μ_I for the least valuation of a minor using exactly the row set I (minimum over column choices), with μ_empty=0 and μ_I=infinity if dependent. Then the index length of the simultaneous congruence kernel in the full domain is exactly
```
C(h) = max_I (sum_(i in I) h_i - μ_I).
```
The length of the raw kernel modulo uniform depth L is Ln−C(h). If r is the generic rank of A, subtracting the reduction of the genuine common kernel leaves defect length Lr−C(h). At uniform depth this is exactly the sum of the clipped nonzero Smith exponents. For one depth per block, group μ_I by the number of rows selected from each block and retain the minimum within each group.

**Proof.** Let D be diagonal with entries pi^h_i. The image of A in O^m/D O^m has length sum_i h_i minus the colength of [A | D]. The latter is the minimum valuation of a maximal minor. A choice of m−|I| diagonal columns forces those rows out of the determinant; the remaining minor uses exactly I. Thus the colength equals the minimum of μ_I+sum_(i not in I)h_i. Subtraction gives the result. The exact kernel of A is saturated and has rank n−r, so its reduction has the claimed length and causes no extra term.

**Converse when depths are individually adjustable.** Set a common depth H on I and zero outside. The resulting number is precisely the image length for the row restriction A_I modulo pi^H. As H increases, its eventual slope is rank(A_I). If this slope is |I|, the eventual intercept is −μ_I; otherwise μ_I is infinite. Hence the full marked depth ledger and all μ_I are equivalent numerical data. If all finite μ_I are bounded by B, two readings at H=B+1 and B+2 per subset suffice: every nonzero Smith exponent of that restriction is already ≤B when it is independent, while in the dependent case the slope is always less than |I|. Equivalently one reading at B+1 distinguishes independence by whether the image length is greater than (|I|−1)(B+1), and then recovers the intercept. This recovers no residue-unit information beyond those minor valuations and is not an arithmetic descent theorem.

Example: rows F=(pi^a,0), G=(1,pi^b) have μ_F=a, μ_G=0, μ_FG=a+b. Their joint image length is max(0,h_F−a,h_G,h_F+h_G−a−b). Replacing G by (0,pi^b) preserves the F restriction and G on the true F kernel, but changes μ_G to b. The unequal deadlines expose exactly the mixed entry that the separate comparison misses.

## Independent replay
The code directly enumerates the simultaneous kernels modulo pi^L for 1,200 seeded small cases over primes two and three and compares them to the mixed-minor formula.

```js
function subsets(N){return Array.from({length:1<<N},(_,m)=>Array.from({length:N},(_,i)=>i).filter(i=>m>>i&1));}
function det(a){if(!a.length)return 1;return a[0].reduce((s,x,j)=>s+(-1)**j*x*det(a.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);}
function vp(x,p){if(!x)return Infinity;let a=0;while(!(x%p)){a++;x/=p;}return a;}
let checked=0,seed=31117;
const rnd=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>12)%n;
for(let z=0;z<1200;z++){const n=1+rnd(3),m=1+rnd(4),p=[2,3][rnd(2)],A=Array.from({length:m},()=>Array.from({length:n},()=>rnd(7)-3)),h=Array.from({length:m},()=>rnd(4)),L=Math.max(...h);
 const row=subsets(m),col=subsets(n);
 const D=Math.max(...row.flatMap(I=>col.filter(J=>J.length===I.length).map(J=>I.reduce((s,i)=>s+h[i],0)-vp(det(I.map(i=>J.map(j=>A[i][j]))),p))));
 const q=p**L, kernels=Array.from({length:q**n},(_,u)=>{let x=Array.from({length:n},()=>{let d=u%q;u=Math.floor(u/q);return d;});return A.every((r,i)=>r.reduce((s,c,j)=>s+c*x[j],0)%p**h[i]===0);}).filter(Boolean).length;
 if(kernels!==p**(L*n-D))throw Error([A,h,D,kernels]);checked++;
}console.log({checked});
```
