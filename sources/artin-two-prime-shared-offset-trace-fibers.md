# Two prime axes glued by one offset: exact cyclotomic trace fiber sizes for order 2q

The [prime-power conductor-erasure ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e9b504f12f9626e81294a83c1063bc81a95f407/sources/artin-adjacent-conductor-erasure-largest-fiber-exact-order.md) composes fixed reserves independently. The first cross-prime case has a different gluing law: at order 2q, q an odd prime, keep rank and a primitive conductor-2q trace and erase conductors 2 and q. **Every fiber** is counted by a one-variable sum of compositions with absolute-value cost. Its exact-order fiber is obtained by removing at most two named configurations.

Place the multiplicities in a 2 by q array using CRT. The primitive trace is evaluation at products of the two roots of unity. Using the relation 1+ζ_q+⋯+ζ_q^(q−1)=0 and ζ_2=−1, equality of primitive traces fixes the q−1 differences z_j=(x_1j−x_0j)−(x_10−x_00). Indeed the q−1 differences are equivalent to the coefficients in a basis after quotienting out an all-ones row of q coefficients. Put z_0=0 and write d=x_10−x_00. For each integer d, the unique minimum nonnegative column at index j has entries max(−d−z_j,0) and max(d+z_j,0). Add an independent nonnegative integer s_j to both entries to recover the entire column. Therefore, with L(d)=Σ_j |d+z_j|,
```
size(R,z) = sum over d with L(d)≤R and L(d)≡R mod 2
               binom((R−L(d))/2+q−1,q−1).
```
This is a literal cross-prime offset, not a product of the two one-prime fiber sizes. For odd q the parity constraint is also just d≡R−Σz_j mod 2.

For the exact-order sector remove the following possible arrays (use inclusion–exclusion if they coincide).
1. **No 2-part:** x_1j=0 for every j. Necessarily d=(−R−Σz_j)/q is integral and all d+z_j≤0. Then s_j=0 and there is exactly one array.
2. **No q-part:** only column 0 is occupied. All z_j for j≥1 must equal one common c, so d=−c, and column 0 exists uniquely exactly if |d|≤R and R≡d mod 2.
3. Their intersection is the rank-R mass at (0,0), so occurs precisely when all z_j=R for j≥1 (also correct for R=0).

In particular one cannot apply a one-prime exact-order correction independently and then multiply the remaining counts. At order 6, rank 6, the maximum fiber size is 12 and the maximal exact-order fiber size is 10. The replay checks all fibers at q=3,5 for the indicated finite ranks, not just the maxima.

```js
function check(q,R){
 const F=new Map(),X=new Map(),a=Array(2*q).fill(0);
 function go(i,r){
  if(i<2*q-1){for(let k=0;k<=r;k++){a[i]=k;go(i+1,r-k);}return;} a[i]=r;
  const z=Array.from({length:q},(_,j)=>(a[q+j]-a[j])-(a[q]-a[0])), k=z.join();
  F.set(k,1+(F.get(k)||0));
  if(a.slice(q).some(Boolean)&&a.some((x,j)=>j%q&&x))X.set(k,1+(X.get(k)||0));
 }
 const choose=(n,k)=>{let c=1;for(let j=1;j<=k;j++)c=c*(n+1-j)/j;return c;};
 go(0,R);
 for(const [k,n] of F){
  const z=k.split(',').map(Number);let count=0;
  for(let d=-R;d<=R;d++){
   const L=z.reduce((s,c)=>s+Math.abs(c+d),0);
   if(L<=R&&(R-L)%2===0)count+=choose((R-L)/2+q-1,q-1);
  }
  const s=z.reduce((a,b)=>a+b,0),d=(-R-s)/q,e=-z[1];
  const A=Number.isInteger(d)&&z.every(x=>x+d<=0);
  const B=z.slice(1).every(x=>x===-e)&&Math.abs(e)<=R&&(R-e)%2===0;
  const C=z.slice(1).every(x=>x===R);
  if(n!==count||(X.get(k)||0)!==count-Number(A)-Number(B)+Number(C))throw Error('trace fiber');
 }
 const max=M=>Math.max(0,...M.values());
 return [max(F),max(X)];
}
for(const [p,h] of [[3,10],[5,5]])for(let r=0;r<=h;r++)check(p,r);
if(check(3,6).join()!=='12,10')throw Error('rank six');
```
