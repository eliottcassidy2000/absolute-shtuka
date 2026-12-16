# Exact closure tests for signed Boolean donor mass caps

The [period-two donor board](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e14e216b9af128b65089e8586b8a00c622161324/sources/bombieri-lang-donor-mass-caps-neither-lattice-operation.md) shows that a mass cap can destroy both meet and join, even while min-cut finds the minimum mass. The [integer-lift sidecar](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md) suggests keeping the independent carry coordinates rather than only the minimum. In the Boolean case that gives a complete closure test and a distinction between degree data and compressed weights.

## Two residual-budget tests

Let independent binary carries have mass M_0+sum w_i x_i and cap K. Ignore weights zero, which are free factors. List positive magnitudes A and negative magnitudes N, and center the budget at C=K−M_0+sum N. Write X for the positive carries turned on and Y for the negative carries **turned off**. Feasibility is a(X)+n(Y)≤C. For r≥0 put F_A(r)=sum of those a in A with a≤r, counting marked entries separately.

- **Join fails** iff some subset of N has weight s≤C and F_A(C−s)>C−s.
- **Meet fails** iff the same test holds with A and N interchanged.

Indeed, at fixed Y, the feasible X form a down-set, and the union of its singletons fits iff F_A(C−s)≤C−s. If that union does not fit, iterating unions of feasible singletons must eventually give a failed pair. Conversely, the original join of two lifts uses X_1∪X_2 and Y_1∩Y_2. Both X_1 and X_2 remain affordable at that last fiber, so fiberwise union closure suffices. Swapping roles proves the meet statement. In the example A=(8,8), N=(1,1), M_0=32, K=47, the centered budget is 17. Negative subset weight 2 leaves only 15 for two 8s; positive subset weight 16 leaves only 1 for two 1s. Both faults come from different named fibers.

The bad **caps**, not just a single test, have a compact interval description when the opposite subset weight support is available. For distinct positive magnitudes u_i in increasing order let S_i be the total of all entries up to u_i. The offending residual budgets in this step are [u_i,min(u_(i+1)−1,S_i−1)] (omit empty intervals and set the next breakpoint to infinity at the end). Translate these intervals by each opposite subset weight and then undo the centering. This classifies the whole cap axis.

## Compressed weights versus physical arcs

With arbitrary binary-encoded magnitudes, finding a join failure is NP-complete, already on A=(1,1). The only offending residual budget is 1. Taking C=T+1 makes the test exactly whether N has a subset of sum T, the standard [0–1 subset-sum problem](https://www2.seas.gwu.edu/~simhaweb/champalg/tsp/papers/KarpOriginal.pdf). The witnesses are the two singleton lifts at that same Y. Interchanging A and N gives the meet version. Testing preservation is therefore coNP-complete in this encoding. The hardness is for detecting a failure, not cap feasibility.

On an explicit Boolean donor board with e arcs, w_i=B out_i−in_i. Record the achievable pairs (sum out_i,sum in_i) for each sign group by ordinary two-coordinate subset DP. Both coordinates lie in [0,e]. Each occupied pair gives the subset magnitude by one evaluation at B. Thus the full interval description and either closure decision take polynomial time in the physical graph size and the bit lengths of B and K. This bound does not require DP through the numerical value of B or K. It requires independent Boolean carries; it is not asserted for an arbitrary implication poset.

The difference is not that a simple physical board forbids these weight lists. At B=3 take R right vertices, a multiple of 3 chosen large enough. Use three neutral left hubs, each receiving from all R right vertices and sending to a distinct R/3 block. The hubs have weight zero and connect the graph strongly. For any desired signed weight w, use another left vertex with out-degree d≥1 and in-degree c=3d−w≥1, choosing R≥max(c,d) for all vertices. All arcs run between shores; some hub arcs are reciprocated, so the strong graph has period two. At the same marked (0,2) phase as the earlier example, right carries are forced zero, all left carries are independent bits, and the extra vertices have exactly the selected weights. The graph can be exponentially larger than the binary weight list. This is a realization of the affine chart, not a claim about the original Lean gate or global shtuka descent.

## Replay

The following exhausts 85,938 signed-cube cap cases of dimension at most five, comparing the residual-budget tests to direct meet and join.
```js
const subs=w=>w.reduce((a,x)=>a.concat(a.map(y=>y+x)),[0]);
function fiber(A,B,C){
  return subs(B).some(s=>s<=C&&A.filter(x=>x<=C-s).reduce((p,x)=>p+x,0)>C-s);
}
function brute(w,C){
 const s=subs(w),out=[false,false];
 for(let i=0;i<s.length;i++)if(s[i]<=C)for(let j=0;j<i;j++)if(s[j]<=C){
  if(s[i|j]>C)out[0]=true;
  if(s[i&j]>C)out[1]=true;
 }
 return out;
}
let checked=0;
for(let n=0;n<=5;n++)for(let a=0;a<5**n;a++){
 let z=a,w=[];
 for(let j=0;j<n;j++){w.push(z%5-2);z=Math.floor(z/5);}
 const P=w.filter(x=>x>0), N=w.filter(x=>x<0).map(x=>-x);
 const offset=N.reduce((x,y)=>x+y,0);
 for(let cap=-2*n-1;cap<=2*n+1;cap++){
   const C=cap+offset;
   if(brute(w,cap).join()!==[fiber(P,N,C),fiber(N,P,C)].join())throw Error("bad "+w+" "+cap);
   ++checked;
 }
}
console.log(checked);
```
