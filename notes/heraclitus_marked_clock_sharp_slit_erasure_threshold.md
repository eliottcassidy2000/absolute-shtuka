# A marked clock loses saturation first by a full slit

**PROVED** sharp cross-seam erasure law for the complete label comparison graph, with a separate connectivity clause for arbitrary erasures. Not a global shtuka construction.

In the [marked winding model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02a310bf9ae65e05bbde5322dc894d24ccd97099/notes/marked-winding-saturation-versus-quadratic-repair-length.md), first allow every permissible comparison: the M≥3 label classes V_i have n_i>0 vertices; each is a clique (step 0), and cyclically adjacent classes have a complete bipartite seam (steps ±1). For the first theorem, delete only cross-seam edges; the cliques are retained. Write L=min_i n_i n_(i+1). The three certificates are a monotone unit cycle (one vertex per class), a simple unit cycle (vertices may repeat a *label*), and generation of the target lattice by named rows.

1. Fewer than L deletions preserve a monotone unit cycle, so preserve a basis of named rows and saturation.
2. At exactly L deletions, the only way to lose a monotone unit cycle is either to empty a minimum seam, or to split one class V_j into two nonempty sides and delete all left incidences of one side and all right incidences of the other. The two incident seams in the split case must both have size L.
3. A full slit destroys every nonzero winding, but a split retains a simple unit cycle of length M+1. Thus at the optimum deletion budget, losing the lattice or a basis of actual rows is possible **only** through a full slit. The split case separates named-basis protection from protection of the one-vertex-per-label carrier.

Choose a random independent uniform vertex in every V_i. A deletion in seam i kills the resulting monotone cycle with probability 1/(n_i n_(i+1))≤1/L; a within-class deletion cannot kill it. The union bound gives the first claim. If every cycle is killed at equality, all deletions are on minimum seams and no tuple can contain two deleted edges. Deleted edges from disjoint seams would occur together in a tuple, hence the active seams are pairwise adjacent. At a shared label class, the supports of deletions toward the two sides have to be disjoint. For M≠3 there are therefore at most two active seams. For M=3, if all three were active, choose in each class a vertex supporting a deletion toward its successor. It cannot support a deletion toward its predecessor, so all three selected pair edges survive, a contradiction. With one seam active, it must be entirely erased. With two seams, every central vertex must lose all of one side (otherwise use its two surviving neighbors and any choices in other classes); their supports are disjoint, yielding exactly the split.

All within-class edges survive at equality. For a split, enter V_j through a vertex with preserved left incidences, use a within-class edge to a vertex with preserved right incidences, then go forward on the right; the rest of the seams are complete. This cycle has M forward steps and one zero step. Its minimality follows from failure of monotone cycles: length M at winding +1 would force every step to be +1. For a full slit choose integer lifts for the labels after cutting the clock at that seam. Every allowed step is now an ordinary difference of these integer labels, so the step sum of every closed walk is zero. Invoke the cited named-row criterion on the surviving graph; it is connected in the no-slit case (in particular it contains a unit cycle and has intact cliques), and all individual row combinations lack the missing determinant direction in the slit case.

**Exact number of destructive optimum banks.** Let J be the set of minimum seams. The count for lattice failure is |J|. The count for failure of the monotone carrier is |J| plus the sum of (2^(n_j)−2) over centers j whose two adjacent seams lie in J. All endpoints/labels are named. For equal class size q these are M and M(2^q−1).

## Arbitrary erasures: connectivity must be paid for

If within-class edges may also be destroyed, the first threshold for losing a named-row basis or lattice saturation is min(L,δ), where δ=min_i(n_(i−1)+n_i+n_(i+1)−1) is the minimum vertex degree. Monotone and simple winding-cycle thresholds still equal L; every budget-L obstruction to a simple unit cycle is a full slit, because a budget-L obstruction to a monotone cycle cannot spend any of its deletions inside a class. The lattice threshold may be lower: for equal q≥3, a vertex can be isolated for 3q−1 deletions, less than q².

Here is the needed connectivity argument. A cut consisting of whole classes costs at least 2L. A minimum vertex cut in edge-count sense whose selected side partially occupies a class, with vertices of both sides outside that class, cannot be optimal: with all other choices fixed its edge count as a function of the occupancy x is strictly concave, with quadratic term −x². One endpoint x=0 or x=n_i strictly improves it and both are proper cuts. In the remaining partial case one side is contained in a single class, and a side of k vertices there has cut k(d_i+1−k), where d_i is that class's common degree. This is at least d_i, strictly for k>1 in the allowed range since d_i≥n_i+1. So at any minimum connectivity threshold ≤L, a minimum cut isolates a minimum-degree vertex. A surviving connected graph with a simple unit cycle has a named basis. Thus the minimum failure banks are precisely full slits if L<δ, minimum-degree isolations if δ<L, and either kind if L=δ.

This is an edge-erasure analogue of the distinction between a missing mark and a physical itinerary. The [circulation–Steiner formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb70d7aa2d2a9329ca4d8aac0c3104056eb47e44/notes/unit-clock-repair-circulation-and-steiner-cost.md) prices arbitrary sparse graphs; here near the complete graph, an entire additional edge of length is forced by a split, not a long Bézout word. Erasing more edges is outside the equality classification.

## Standalone replay
The loop checks 5,907 deletion subsets at or below the sharp threshold on four small size vectors. It enumerates monotone cycles and independently searches simple cycles in the surviving graph. All within-class edges are retained by the replay; the connectivity clause handles their deletion separately.
```js
function run(s){
 const M=s.length,C=s.flatMap((n,i)=>Array(n).fill(i)), N=C.length;
 const B=s.map((_,j)=>C.flatMap((c,i)=>c===j?[i]:[]));
 const T=Math.min(...s.map((n,i)=>n*s[(i+1)%M]));
 const cross=[],within=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
   const u=(C[j]-C[i]+M)%M;
   if(u===0)within.push([i,j,0]);
   if(u===1||u===M-1)cross.push([i,j,u===1?1:-1,(u===1?C[i]:C[j])]);
 }
 let count=0, monofail=0, unitfail=0;
 for(let mask=0;mask<2**cross.length;mask++){
   let q=0;for(let k=mask;k;k&=k-1)q++;if(q>T)continue;
   const A=Array.from({length:N},()=>[]);
   const add=(i,j,w)=>{A[i].push([j,w]);A[j].push([i,-w]);};
   within.forEach(e=>add(...e));
   cross.forEach((e,k)=>{if(!(mask>>k&1))add(...e)});
   const mono=(i,u,f)=>i===M?A[u].some(([v,w])=>v===f&&w===1):
       B[i].some(v=>A[u].some(([x,w])=>x===v&&w===1)&&mono(i+1,v,f));
   const hit=B[0].some(v=>mono(1,v,v));
   const dfs=(f,v,m,h)=>A[v].some(([x,w])=>x===f?h+w===M:
       !(m>>x&1)&&dfs(f,x,m|(1<<x),h+w));
   const unit=hit||B[0].some(v=>dfs(v,v,1<<v,0));
   const slit=s.some((_,i)=>cross.every((e,k)=>e[3]!==i||(mask>>k&1)));
   if(!hit&&q<T||unit===slit)throw Error(JSON.stringify([s,mask,hit,unit,slit]));
   count++;if(!hit)monofail++;if(!unit)unitfail++;
 }
 return [s,count,monofail,unitfail];
}
const claims=[[2,2,2],[1,2,2,2],[2,2,2,2],[2,3,2]].map(run);
const expected=[[[2,2,2],794,9,3],[[1,2,2,2],79,2,2],
 [[2,2,2,2],2517,12,4],[[2,3,2],2517,1,1]];
if(JSON.stringify(claims)!==JSON.stringify(expected))throw Error(JSON.stringify(claims));
```
