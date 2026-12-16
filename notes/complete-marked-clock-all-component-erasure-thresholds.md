# Exact erasure thresholds for every number of components in a complete marked clock

The [joint slit-and-disconnection formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f65e09e71c12f6949b473b36ca0c07fcc321f6e5/notes/marked-clock-joint-disconnection-and-winding-erasure-threshold.md) handles two components. The same restriction admits an exact reduction for every k: **all optimal banks isolate individual vertices and cut full surviving seams.** Partial splits between two nonsingleton components never buy anything.

Use M>=3 cyclic classes with sizes n_i and require at least k surviving components and no nonzero winding in any component. Choose u_i vertices to isolate in each class, let h=sum u_i, and let w_i=n_i−u_i. Their isolation toll is the exact number of edges incident to any chosen vertex:
```
I(u) = Σ_i [ binom(n_i,2) − binom(w_i,2)
           + n_i n_(i+1) − w_i w_(i+1) ].
```
The remaining candidate slits have costs w_i w_(i+1)>0. If all w_i are positive, pay the smallest max(1,k−h) slit costs. One slit kills winding and leaves one component; s>=1 slits leave s. If some w_i vanish, winding is already impossible, and the remaining graph has r positive cyclic runs (r=0 if none). Pay the smallest max(0,k−h−r) slit costs. Any unpayable choice is infeasible. Minimize the resulting bill over u. For four binary classes the complete vector for k=1,...,8 is **4, 7, 9, 12, 14, 17, 19, 20**.

## Why no partial bank does better

Take any partition into k nonempty labeled groups. The exact winding-free cost for this partition is its crossing edge count plus the smallest seam within each induced group that contains all labels. Groups missing a label need no further cuts. This quantity is achievable and has at least k resulting components. Conversely any valid erasure bank yields a partition into k groups by merging components as groups (not restoring edges), so minimizing the quantity over partitions is exact.

Suppose two nonsingleton groups share a label class. Transfer one vertex of that class between them. Both transfers, one in each direction, are feasible: even the depleted group remains nonempty. The number of deleted within-class edges is strictly concave along this transfer; the seam crossing terms are affine, and each affected group's minimum seam cost is a minimum of affine functions, hence concave. The present integer point is therefore strictly more expensive than at least one of its two neighbors. A minimizing partition cannot have such a share. Remove its singleton groups. Each surviving label class then belongs to precisely one nonsingleton group. All crossings left are full seams, and any remaining winding is removed by a full slit; at an optimum there is no budget left for other deletions. For a fixed singled-out set, the cheapest sufficient seams are precisely those in the formula above.

The argument works with unequal class sizes and at any k. The replay compares the formula against every set partition in five small clocks. These are complete local marked clocks, not arbitrary comparison graphs or global gluing.

```js
const verify=(n)=>{
const M=n.length, N=n.reduce((a,b)=>a+b,0), labels=n.flatMap((a,i)=>Array(a).fill(i));
const best=Array(N+1).fill(Infinity), out=Array(N+1).fill(Infinity);
function part(i,G,U){
 if(i===N){
  const k=U.length;
  let bill=0;
  for(let a=0;a<k;a++){
   const A=U[a];bill+=Math.min(...A.map((x,j)=>x*A[(j+1)%M]));
   for(let b=a+1;b<k;b++)for(let j=0;j<M;j++)bill+=A[j]*(U[b][j]+U[b][(j+1)%M]+U[b][(j+M-1)%M]);
  }
  best[k]=Math.min(best[k],bill);return;
 }
 let j=labels[i];
 for(const A of U){A[j]++;part(i+1,G+1,U);A[j]--;}
 const A=Array(M).fill(0);A[j]=1;U.push(A);part(i+1,G+1,U);U.pop();
}
function hours(i,U){
 if(i<M){for(let a=0;a<=n[i];a++){U.push(a);hours(i+1,U);U.pop();}return;}
 let loss=0;const h=U.reduce((a,b)=>a+b,0), w=n.map((x,i)=>x-U[i]);
 for(let i=0;i<M;i++){let j=(i+1)%M;loss+=n[i]*(n[i]-1)/2-w[i]*(w[i]-1)/2+n[i]*n[j]-w[i]*w[j];}
 const C=w.map((x,i)=>x*w[(i+1)%M]).filter(x=>x>0).sort((a,b)=>a-b);
 const all=w.every(x=>x), R=w.filter((x,i)=>x&&!w[(i+M-1)%M]).length;
 for(let k=1;k<=N;k++){
   const s=all?Math.max(1,k-h):Math.max(0,k-h-R);
   if(s<=C.length)out[k]=Math.min(out[k],loss+C.slice(0,s).reduce((a,b)=>a+b,0));
 }
}
part(0,0,[]);hours(0,[]);
if(best.some((x,i)=>x!==out[i]))throw Error(JSON.stringify({n,best,out}));
return out.slice(1);};
for(const n of [[2,2,2,2],[1,2,1,2],[3,2,1,2],[1,1,1,1,1],[2,2,2]])
 console.log(n,verify(n));
```
