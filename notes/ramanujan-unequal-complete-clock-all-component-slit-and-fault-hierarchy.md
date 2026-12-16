# An unequal complete clock with an exact all-component formula

The [uniform packed-survivor theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ece416848512f65ab2091144b4317c09d9482819/notes/complete-uniform-clock-all-component-threshold-closed-form.md) makes one nonsingleton component optimal. Here is a contrasting **unequal** family where the optimum is explicit at every component count, but at the early thresholds **every** component is nonsingleton. The same formula gives the entire generalized fault hierarchy in every characteristic. This is a finite marked comparison graph, not a cross-prime gluing claim.

Take R≥2 repetitions of cyclic label-class sizes (1,H,1), H≥2, with complete internal edges and complete adjacent seams. Cut the description at the singleton-singleton seams. One gets R copies of K_(H+2) minus its edge between two named terminals; the R outer seams now each consist of one edge joining neighboring terminal pairs. Put n=H+2, N=Rn and
```
c(0)=0,  c(s)=s(2n−s−1)/2 − 1  for 1≤s≤n−1.
```
The exact budget to kill winding and leave k components, 1≤k≤N, is
```
D(k) = k                                      when k≤R;
       R + floor((k−R)/(n−1))·c(n−1)
         + c((k−R) mod (n−1))                  when k>R.
```
The same budget works for *at least* k, since this scale increases. In particular when k≤R every optimum consists of k of the pendant-free outer seams, with no internal cuts whatsoever. The k survivor components are made of connected runs of intact blocks.

## Cut cost

If there are s+1 components within one block, complete-graph convexity puts n−s vertices in one component and all others in singletons. The complete graph would lose binom(n,2)−binom(n−s,2) edges. At most one absent edge can lower that cost; isolating one named terminal realizes the saving for every s≥1. This proves c(s). Its successive increments are H,H,H−1,…,1.

Contract each remaining internal component. The remaining outer edges are a subset of the edges of a cycle after possibly splitting its vertices. A cycle exists exactly if no outer edge was cut and every block kept its terminals connected; any such cycle winds once. After killing winding the contracted graph is a forest, so if j outer edges were cut and block r has s_r+1 components,
```
k = j + sum_r s_r.
```
The cost is at least j+sum_r c(s_r). Increasing j by replacing one internal split does not increase cost, since every increment of c is at least one. Thus take j=min(k,R). The increments of c decrease, so the remaining splits cost least by filling one block completely at a time, followed by one partially split block. These choices are realizable and give D. If k≤R, any internal split makes the cost strictly higher: c(s)>s for every s>0 when H≥2. This proves the assertion about all optima at the early thresholds. Ordering all outer deletions first, then isolating terminals and core vertices block by block, also gives one nested optimal bank.

## Generalized fault weights

Use the [rooted potential and normalized winding code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8c312902a7214fdbc90c927ffc89331ebdd901df/notes/complete-clock-normalized-carry-edge-code-exact-fault-decoder.md), with the root fixing the global additive gauge. A survivor with k components and no detectable winding hides k directions. With winding detected it hides k−1. There is no characteristic exception here: a winding survivor always contains a circuit of winding one, by the block cycle description.

If a survivor instead keeps winding alive and hides k≥1 directions, no outer edge was cut and the two terminals of every block share one component. The local split counts sum to k. With terminals together each split count s costs at least binom(n,2)−binom(n−s,2), at least 2 per added component (the pair of terminals cannot be split, so s≤n−2). Choose any block with s>0. Reduce that block's split count by one, realize the local budgets by isolating the needed number of core vertices, and cut one outer edge. This gives a winding-free survivor with exactly k components, at strictly smaller cost: the saved last internal increment is at least 2, while the outer cut costs 1. Thus all generalized weights are D(k). Compare the [uniform mixed-fault hierarchy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/009173f51ddebf776e64ba7c89f3c635d2a8d0bc/notes/complete-clock-full-generalized-hamming-weight-hierarchy.md): the same observable has a different first optimum sequence, with cheap seams before isolation.

The outer connectors can disappear from the signed flow ledger without disappearing from the fault model. This parallels the [physical circulation-and-Steiner price](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb70d7aa2d2a9329ca4d8aac0c3104056eb47e44/notes/unit-clock-repair-circulation-and-steiner-cost.md), but here the key price is the cut between dense blocks rather than the cost of joining a circulation's support.

## Replay

All retained-edge sets on three small boards; winding is computed by checking consistency of vertex potentials carrying a unit across one outer seam.

```js
const C=(H,s)=>s===0?0:s*(2*(H+2)-s-1)/2-1;
function theory(R,H,k){
 if(k<=R)return k;
 const x=k-R;
 return R+Math.floor(x/(H+1))*C(H,H+1)+C(H,x%(H+1));
}
function brute(R,H){
 const N=R*(H+2), M=[];
 for(let r=0;r<R;r++){
  const j=r*(H+2), next=((r+1)%R)*(H+2);
  for(let u=j;u<j+H+2;u++)for(let v=u+1;v<j+H+2;v++)
   if(u!==j||v!==j+H+1)M.push([u,v,0]);
  M.push([j+H+1,next,+(r===R-1)]);
 }
 const out=Array(N+1).fill(Infinity), weights=Array(N+1).fill(Infinity);
 for(let a=0;a<1<<M.length;a++){
  const V=Array.from({length:N},()=>[]);
  let k=0,del=0,wind=false;
  for(let i=0;i<M.length;i++)if(a>>i&1){
    const [u,v,g]=M[i];V[u].push([v,g]);V[v].push([u,-g]);
  }else del++;
  const seen=Array(N).fill(null);
  for(let u=0;u<N;u++)if(seen[u]===null){
   k++;seen[u]=0;const q=[u];
   for(let j=0;j<q.length;j++)for(let [v,g] of V[q[j]]){
    let s=seen[q[j]]+g;if(seen[v]===null){seen[v]=s;q.push(v);}else if(seen[v]!==s)wind=true;
   }
  }
  if(!wind)out[k]=Math.min(out[k],del);
  const dim=k-Number(wind);weights[dim]=Math.min(weights[dim],del);
 }
 return [out.slice(1),weights.slice(1)];
}
for(const [R,H] of [[2,2],[2,3],[3,2]]){
 const c=brute(R,H);
 if(c.some(row=>row.some((x,i)=>x!==theory(R,H,i+1))))throw Error("check");
}
```
