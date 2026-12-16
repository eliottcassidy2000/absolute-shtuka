# All generalized fault weights of the normalized complete-clock code

The [joint vertex/winding code](complete-marked-clock-normalized-carry-edge-code-exact-fault-decoder.md) has distance min(L,λ). Its entire generalized weight hierarchy is likewise combinatorial, and independent of the coefficient field, despite a characteristic-dependent kernel on individual deletion patterns.

Let A_c be the least number of erased edges that leave at least c components. Let B_c be the analogous minimum with the additional requirement that every remaining cycle has zero **integer** winding. B_c is the [isolation-and-slit budget](complete-marked-clock-all-component-erasure-thresholds.md). Infeasible budgets are infinite, in particular A_(N+1). The k-th generalized Hamming weight over any field is
```
d_k = min(A_(k+1), B_k),    1≤k≤N.
```
For computing A_c one may use the same component sweep without the constraint that a slit occurs. The no-splitting transfer proof for A_c is included below.

## Nullity on a fixed erasure pattern

Let c be the number of surviving connected components. On the kernel of the surviving physical reads r_uv=x_v−x_u+k_uv h, the fiber h=0 has dimension c−1. If h≠0 is feasible, scale to h=1. Such a potential exists exactly when the winding of every surviving circuit vanishes in the coefficient field: these are the usual path-consistency conditions for x_v−x_u=−k_uv. Thus nullity is c−1 plus one when the reduced windings vanish. To hide k independent code directions, either c≥k+1 without a winding test, or c≥k and the reduced winding is identically zero. The extra dimension really can depend on characteristic: on the three-clock with two copies of every label, keep the six-edge forward cycle visiting labels 0,1,2,0,1,2. The frame has an extra invisible winding coordinate in characteristic two and not in characteristic three.

## Why the optimized modular budget nevertheless equals B_c

Maximize retained edges over configurations with at least c nonempty groups, prescribing one potential value for each vertex and allowing all edges internal to a group that satisfy x_v−x_u=−k_uv. Any such configuration is feasible (groups need not be internally connected), and every feasible bank is covered by the maximization by taking its surviving components as groups, with h=1.

In an optimal configuration, within a given group and original label there cannot be two nonempty potential buckets. If there were, move one vertex between those two buckets. Both moves are allowed; the group stays nonempty. The retained within-label edges vary strictly convexly, through binom(u,2)+binom(v,2); every count against other labels varies affinely. There are no retained edges between distinct potential buckets of the same label. Therefore one of the two moves strictly improves the score. At a maximum each label in each group has only one potential, so each permitted seam is whole. A group containing all labels cannot keep all its seams: their successive potential differences would sum to minus one, nonzero in every field. A group missing a label, or missing a full seam, has zero integer winding. Thus the best modular bank is also an integer winding-free bank. The converse follows by reducing the path potentials. This proves equality of the optimized budgets without claiming that the fixed-pattern kernels coincide.

For A_c there are no potential restrictions. If two nonsingleton groups share a label, shift one vertex of that label from one to the other. Both moves keep all groups nonempty; the same strict-convexity argument applies. Thus start by isolating individual vertices, keep the surviving parts of each label intact, and split them only at full seams. Without winding restrictions an uncut full cycle may remain. The ordinary component sweep over these choices gives A_c.

The replay exhausts all retained-edge subsets for eight small complete clocks and matches the full weight hierarchy in characteristics 2, 3 and 5 against the integral-winding calculation. The result concerns complete comparison clocks; arbitrary sparse subgraphs can retain their characteristic dependence even in optimal thresholds.

```js
const n=(()=>{
function scan(n,p){
 const M=n.length,lab=n.flatMap((a,i)=>Array(a).fill(i)),N=lab.length,edges=[];
 for(let u=0;u<N;u++)for(let v=u+1;v<N;v++)if([0,1,M-1].includes(lab[v]-lab[u]))edges.push([u,v,lab[v]-lab[u]===M-1?-1:0]);
 const d=Array(N+1).fill(Infinity),P=edges.length;d[0]=0;
 for(let keep=0;keep<2**P;keep++){
  const A=lab.map(()=>[]);let e=P;
  edges.forEach(([u,v,w],i)=>{if(keep>>i&1){A[u].push([v,w]);A[v].push([u,-w]);e--;}});
  let x=Array(N).fill(null),comp=0,free=true;
  const red=z=>p?((z%p)+p)%p:z;
  for(let i=0;i<N;i++)if(x[i]===null){comp++;const Q=[i];x[i]=0;
   for(let j=0;j<Q.length;j++)for(const [v,w] of A[Q[j]]){
    let y=red(x[Q[j]]+w);if(x[v]===null){x[v]=y;Q.push(v);}else if(x[v]!==y)free=false;
   }
  }
  for(let k=1;k<=comp-1+ +free;k++)d[k]=Math.min(d[k],e);
 }
 return d.slice(1);
}
let cases=0;
for(const n of [[1,1,1],[1,2,1],[2,1,2],[2,2,2],[1,1,1,1],[1,2,1,2],[1,2,2,2],[1,1,1,1,2]]){
 const ref=scan(n,0);for(const p of [2,3,5]){if(scan(n,p).join()!==ref.join())throw Error([n,p]);cases++;}
}
return cases;
})();
if(n!==24)throw Error(n);
```
