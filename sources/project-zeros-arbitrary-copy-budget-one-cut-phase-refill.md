# Arbitrary integral phase budgets reduce to one circular cut

The [exact parity tax](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6df036b894a064bcffc83c8c4b2bf7b50f6fbb5b/sources/project-zeros-integer-phase-multiplicities-exact-parity-tax.md) covers N=Bk equal reads from k potential coarse phases. Here the total read count N need not be a multiple of k. For any fixed phase support the exact optimum is obtained by a one-dimensional circular sweep whenever N≥k, and sometimes for smaller budgets. This returns integer multiplicities on the actual named support, not just optimal real weights.

## Exact reduction

Let δ be the fine width and kδ the coarse width. Pick phase indices s_i in increasing cyclic order, gaps g_i=s_(i+1)−s_i>0, and impose s_(m+1)=s₁+k. Use positive integer multiplicities n_i of total N. The fine cells in gap i have midpoint index t_i=s_i+(g_i−1)/2, ignoring an immaterial global coordinate origin. Set q_i=(N/k)t_i. Write A_i for the cumulative integer count attached to that gap, with A_(i+1)−A_i=n_(i+1) and A_(m+1)=A₁+N.

In units of δ, the block means of the error are b_i=(k/N)(A_i−q_i)+c for one constant c. This follows by subtracting adjacent means: at the start of gap i+1 the contribution of the coarse bank jumps by k n_(i+1)/N; the fine midpoint advances by (g_i+g_(i+1))/2. The mean error over the common period is zero, so c subtracts the weighted mean of the A_i−q_i values. The energy per unit input mass equals

    δ²/(12k) Σ_i g_i(g_i²−1)
    + (δ²/k)(k/N)² min over x∈R of Σ_i g_i (A_i−q_i−x)².

At fixed x ignore the positivity condition first. Choose A_i=round(q_i+x), using upper ties. If N≥k, the quantities q_i have every consecutive cyclic gap at least one, because each average of consecutive integer g's is at least one. Thus the rounded A's automatically increase by at least one, including across the period, where q increases by exactly N. The relaxed minimum is physically admissible. The same proof works at smaller N whenever N(g_i+g_(i+1))≥2k on every seam.

## One cut and the exact budget threshold

Modulo one, q_i+x crosses a nearest-integer boundary at x=1/2−q_i. Sort these marks. On an interval between successive marks the nearest A_i are fixed, and the objective is one quadratic with common positive leading coefficient Σ_i g_i=k. Sweep the intervals; when an A_i jumps, update the first and second weighted sums. Check the weighted-mean vertex clipped to the interval. This computes the exact minimum and its actual integer weights in O(m log m) arithmetic operations. At rational marks all tests use rational arithmetic. Equivalently, enumerate the rounded count vectors in the open intervals and evaluate the unconstrained variance for each: the closest-vector argument guarantees at least one optimizer in this list, and every listed vector is legal.

Without a size hypothesis the **least** positive read budget that realizes the real-weight optimum is exactly

    lcm_i [ 2k / gcd(2k, g_i+g_(i+1)) ].

Indeed zero extra variance means all A_i−q_i agree, or equivalently every consecutive increment N(g_i+g_(i+1))/(2k) is integral. It is then positive and the construction is legal. This includes supports whose weight denominator is smaller than k.

For equal gaps, so m divides k, the fractional q_i are s=m/gcd(m,N) equally spaced points of the circle with equal multiplicity. Any one cut produces the same minimal variance (s²−1)/(12s²) in count units. Thus the extra energy per unit mass is exactly δ²(k/N)²(s²−1)/(12s²). The selected multiplicities are the differences of one rounded arithmetic progression: they are floor(N/m) or ceil(N/m), not independent per-phase roundings.

The finite result tests an arithmetic chart that supplies only a fixed number of equally weighted reads. Its source connection is the [same-object fusion of monotone maps](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53332.lean) and the [same-object squared comparison](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L58). It does not prove the named phases are accessible across the original prime comparisons.

## Replay against exhaustive positive integer multiplicities

```js
const md=(x,n)=>(x%n+n)%n;
function cost(G,N){
 const k=G.reduce((s,v)=>s+v,0),m=G.length,M=2*k;let s=0;
 const q=G.map(g=>{let z=N*(2*s+g-1);s+=g;return z;});
 const cuts=[...new Set(q.map(x=>md(k-x,M)))].sort((a,b)=>a-b);
 let F=Infinity;
 for(let i=0;i<cuts.length;i++){
  const t=cuts[i]+(i+1<cuts.length?cuts[i+1]:cuts[0]+M);
  const X=q.map(x=>M*Math.floor((2*x+t+M)/(2*M))-x);
  const c=X.reduce((r,x,j)=>r+G[j]*x,0),d=X.reduce((r,x,j)=>r+G[j]*x*x,0);
  F=Math.min(F,k*d-c*c);
 }
 const S=G.reduce((r,g)=>r+g*(g*g-1),0);
 return [k*N*N*S+3*F,F];
}
let checks=0;
for(let k=1;k<=7;k++)for(let N=k;N<=2*k+1;N++)for(let mask=1;mask<1<<k;mask++){
 const S=Array.from({length:k},(_,i)=>i).filter(i=>mask>>i&1);
 const G=S.map((r,i)=>(i+1===S.length?S[0]+k:S[i+1])-r);
 let a=[],best=Infinity;
 function brute(i,left){
  if(i===S.length-1){
   a[i]=left;let sum=0;
   for(let j=0;j<k;j++){
    const z=S.reduce((v,r,l)=>v+a[l]*(2*r+2*k*Math.floor((j-r)/k)+k),0)-N*(2*j+1);
    sum+=z*z;
   }
   best=Math.min(best,sum);return;
  }
  for(let x=1;x<=left-(S.length-i-1);x++){a[i]=x;brute(i+1,left-x);}
 }
 brute(0,N);
 if(3*k*best!==cost(G,N)[0])throw Error([k,N,S,best,cost(G,N)]);
 checks++;
}

if(checks!==2004)throw Error("coverage");
```
