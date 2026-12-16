# All winding-free component budgets by a cyclic upper-envelope sweep

The [all-component structure theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d1f5ff519abb360d5428960b22f3934b62ca11d/notes/complete-marked-clock-all-component-erasure-thresholds.md) reduces optimal attacks to isolated vertices and full slits, but its enumeration of isolation counts is exponential in the number of classes. One upper-envelope sweep computes **all** component thresholds together, including unequal class sizes.

Write M for the number of classes, N for total vertices, q=max n_i and a=min n_i. Complexity is O(M N q min(M,a+1)) arithmetic operations and O(Nq) rolling memory for the costs. This is polynomial in the size of the graph, not claimed polynomial in binary-encoded class sizes. It is for the complete marked clock, not cross-prime gluing.

## State and component count

At label i retain w_i vertices in the nonsingleton carrier; the other n_i−w_i are individually isolated. Keep or slit the seam to the previous class; keeping is legal only if both sides are positive. The retained edge count is
```
Σ binom(w_i,2) + Σ_(kept seams) w_i w_(i+1).
```
When at least one seam is not kept, the carrier on occupied labels is a union of paths, so the number of actual connected components is
```
Σ(n_i−w_i) + #{i:w_i>0} − #{kept seams}.
```
This also counts a carrier class of one vertex correctly. The number is exact, not just a proxy for multiple cuts. At the end take a suffix maximum in the component count to answer all “at least k” questions, then subtract from the original number of edges.

Use a sweep state (partial component count c, last width u, whether an omitted seam has already occurred). Fix the first width to close the cycle later. Adding a width w increments c by n_i−w+[w>0], subtracting one if the seam is kept; the binary slit flag disallows the all-kept closure. An empty class counts as having an omitted seam. The structure theorem guarantees that a threshold from some optimal original bank appears in this search; conversely any represented state constructs an eligible bank by actual deletions.

## Why the sweep is linear in the width of a class

For fixed old c and flag, slitting reduces the predecessor row to a single maximum. Keeping the seam requires the maximum of lines indexed by u>0:
```
score(u) + u·w.
```
Both slopes u and queries w are traversed in increasing order, so discard redundant lines by comparing successive intersections, then query the upper envelope with one forward pointer. This uses integer cross-products and O(q) arithmetic operations for the whole row, not O(q²). Thus one fixed first width takes O(MNq). Rotate to a smallest class to try at most a+1 first widths. Alternatively choose the mandatory omitted seam as the linear boundary; then the first width need not be fixed and no slit flag is required. Try the M boundary choices in place of the first-width loop when that is cheaper. With stored predecessor pointers, a rerun of the winning boundary choice can return literal isolation counts and slits, not just the cost.

This explicitly turns the [marked Ferrers carry](https://github.com/eliottcassidy2000/math/blob/3b121497b61bbb7b23d0a1a1071c78e92b65519c/research/collatz-marked-ferrers-wedge-carry-and-descent-certificates.md) idea of retaining only the boundary variable into an optimization by affine envelopes. It also extends the [balanced mixed-erasure allocation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7d254225ab54771cf9e3cee16cc5c5f50cf2663/notes/marked-clock-mixed-erasure-sharp-allocation.md): here multiple component counts are named, so a minimum seam or degree alone is insufficient. The [one-phase connector proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbfc2da40e9abd4f1c530c0f3ef8026ea72dbbe4/notes/marked-winding-one-free-phase-exact-breakpoint-repair.md) supplied the related distinction between pieces of an affine objective and the marked graph state under which each piece applies.

## Exact replay

The first-width implementation matches independent isolation-count enumeration on **1,344 labeled size vectors**. For example, sizes (3,1,4,1,5) have successive all-component budgets (3,7,11,13,14,17,22,29,35,40,44,47,49,50).

```js
function fast(n){
 const big=Math.max(...n), shift=n.indexOf(Math.min(...n));n=[...n.slice(shift),...n.slice(0,shift)];
 const m=n.length,N=n.reduce((x,y)=>x+y,0),Z=-1e12, out=Array(N+1).fill(Z);
 if(!Number.isSafeInteger(N**3)||N**2>=1e12)throw Error('use wider integer arithmetic');
 const ar=()=>Array.from({length:2},()=>Array.from({length:N+1},()=>new Float64Array(big+1).fill(Z)));
 for(let start=0;start<=n[0];start++){
  let t=ar();t[0][n[0]-start+Number(start>0)][start]=start*(start-1)/2;
  for(let i=1;i<m;i++){
   const next=ar();
   for(let cut=0;cut<2;cut++)for(let c=0;c<=N;c++){
    const a=t[cut][c];let max=Z;
    for(let u=0;u<=n[i-1];u++)max=Math.max(max,a[u]);
    if(max===Z)continue;
    const Q=[];
    for(let u=1;u<=n[i-1];u++)if(a[u]!==Z){
     let v;while(Q.length>=2){
      const p=Q[Q.length-2],q=Q.at(-1);
      if((a[p]-a[q])*(u-q)<(a[q]-a[u])*(q-p))break;
      Q.pop();
     }Q.push(u);
    }
    let j=0;
    for(let w=0;w<=n[i];w++){
     const c0=c+n[i]-w+Number(w>0),E=w*(w-1)/2;
     if(c0<=N)next[1][c0][w]=Math.max(next[1][c0][w],max+E);
     if(w&&Q.length&&c0-1<=N){
      while(j+1<Q.length&&a[Q[j+1]]+Q[j+1]*w>=a[Q[j]]+Q[j]*w)j++;
      const z=Q[j];next[cut][c0-1][w]=Math.max(next[cut][c0-1][w],a[z]+z*w+E);
     }
    }
   }t=next;
  }
  for(let cut=0;cut<2;cut++)for(let k=1;k<=N;k++)for(let w=0;w<=n.at(-1);w++){
   const e=t[cut][k][w];if(e===Z)continue;
   out[k]=Math.max(out[k],e);if(cut&&w&&start)out[k-1]=Math.max(out[k-1],e+w*start);
  }
 }
 let total=n.reduce((s,x,i)=>s+x*(x-1)/2+x*n[(i+1)%m],0);
 for(let i=N-1;i>=1;i--)out[i]=Math.max(out[i],out[i+1]);
 return out.slice(1).map(v=>total-v);
}
function slow(n){
 const m=n.length,N=n.reduce((a,b)=>a+b,0),out=Array(N+1).fill(Infinity),w=[];
 const total=n.reduce((s,x,i)=>s+x*(x-1)/2+x*n[(i+1)%m],0);
 function f(i){
  if(i<m){for(let j=0;j<=n[i];j++){w.push(j);f(i+1);w.pop()}return}
  let h=0,c=0,keep=0;const seams=[];
  for(let i=0;i<m;i++){h+=n[i]-w[i];c+=Number(!w[(i+m-1)%m]&&w[i]>0);keep+=w[i]*(w[i]-1)/2;let b=w[i]*w[(i+1)%m];if(b){keep+=b;seams.push(b)}}
  const x=w.every(Boolean);seams.sort((a,b)=>a-b);
  const sums=[0];for(const s of seams)sums.push(s+sums.at(-1));
  for(let k=1;k<=N;k++){let j=x?Math.max(1,k-h):Math.max(0,k-h-c);if(j<sums.length)out[k]=Math.min(out[k],total-keep+sums[j]);}
 }f(0);return out.slice(1);
}
let tested=0;
for(let m=3;m<=5;m++)for(let i=0;i<4**m;i++){
 const a=Array.from({length:m},(_,j)=>1+((i>>2*j)&3));
 if(fast(a).join()!==slow(a).join())throw Error(a);
 tested++;
}
if(tested!==1344||fast([3,1,4,1,5]).join()!==
 "3,7,11,13,14,17,22,29,35,40,44,47,49,50")throw Error("census");
```
