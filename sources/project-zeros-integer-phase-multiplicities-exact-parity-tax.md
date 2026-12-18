# Whole phase copies incur exactly a parity tax

The [optimal sparse coarse-phase bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0150f17266654be3d29ee3406f6ed405400957a9/sources/project-zeros-same-object-phase-bank-exact-refinement-and-sparse-loss.md) permits arbitrary real weights. In an integral comparison one may instead be allowed a bank of exactly Bk equal-weight reads, each choosing one of the k named phases, with B a positive integer. There is a sharp rounding theorem for that restriction: **doubling the copy budget once removes all additional cost**. At odd budgets it is exactly a parity interaction between the gaps, with a universal coefficient.

## Fixed phase support

As before, target fine width δ using the midpoint relabelings of coarse width kδ on a single input law of mass M. Select m phases with clockwise positive integer gaps g_i of sum k. Write O=Σ_(g_i odd)g_i and E=k−O. Each selected phase must have positive integer multiplicity N_i and ΣN_i=Bk. With one uniform common shift the sharp averaged squared loss is

    M δ² [ Σ_i g_i(g_i²−1)/(12k) + 1_(B odd)·O E/(4B² k²) ].

If B is even, or all gaps have the same parity, the optimal multiplicities are unique. Otherwise there are exactly two optimizing integer multiplicity vectors.

**Proof.** Express the error in fine-step units. On gap i its values are g_i descending consecutive steps, with mean b_i. Each gap contributes intrinsic variance g_i(g_i²−1)/12 plus g_i b_i². The whole error has mean zero over the coarse period, so Σg_i b_i=0. The jump from one gap to the next is N_i/B−1, hence

    b_i − b_(i−1) = N_i/B − (g_(i−1)+g_i)/2.

If B is even all means may be exactly zero, yielding N_i=B(g_(i−1)+g_i)/2. With B odd the lattice differences between means on same-parity gaps are multiples of 1/B; opposite-parity gaps differ by an odd multiple of 1/(2B). The extra averaged variance is

    (1/k²) Σ_(i<j) g_i g_j (b_i−b_j)²,

bounded below by O E/(4B² k²). To attain this, assign one mean to all even gaps and another to all odd gaps, separated by either sign of 1/(2B). Center both means using Σg_i b_i=0. The stated jump relation gives positive integer multiplicities: when two neighboring gaps differ in parity their lengths sum to at least three, and the adjustment is only ±1/2 in the integer count. The counts telescope to Bk. Equality in the pair formula forces exactly these means; thus the claim on the number of optima follows. The weights and centers are therefore in the same physical phase frame, not independently rounded copies of a continuous optimum.

## Free choice of m positions

Gap lengths differing by at most one still give precisely the minimizing gap multisets. For g≥h+2, replace g,h by g−1,h+1. The continuous part of the loss drops by (g+h)(g−h−1)/(4k) per M δ². The total odd-gap mass changes by at most g+h. If B is odd, the change in the parity term is strictly less than (g+h)/(4k): the function x(k−x) has secant slopes with absolute value strictly below k on distinct x in [0,k]. (If the odd mass does not change, there is no penalty change.) Smoothing therefore improves the total strictly. If B is even the penalty vanishes. Finally all balanced gap multisets have the same odd mass, so their cyclic order cannot affect the minimum.

For k=12,m=5 the balanced gaps (2,2,2,3,3) give equal odd and even masses. The real-weight loss is 11δ²/24 per unit input mass. Twelve equally weighted reads cost **25δ²/48**; twenty-four equally weighted reads recover **11δ²/24**. Only when every phase is present does the error itself become zero.

The [Lean same-input addition and comparison maps](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53332.lean) motivate asking whether a proposed chart supplies actual repeated phase reads or merely real weights. This calculation is the exact price of that particular integral restriction, not evidence that the chart or its phase reads exist across primes.

## Exact integer replay

This exhausts 52,895 positive integer banks in 551 fixed-support and budget cases and checks both the energy and the number of optima.

```js
let profiles=0,banks=0;
for(let k=1;k<=7;k++)for(let B=1;B<=3;B++){
 if(B===3&&k>5)continue;
 for(let mask=1;mask<1<<k;mask++){
  const S=Array.from({length:k},(_,i)=>i).filter(i=>mask>>i&1),m=S.length;
  const G=S.map((r,i)=>(i+1===m?S[0]+k:S[i+1])-r);
  const O=G.filter(g=>g%2).reduce((x,g)=>x+g,0),sum=G.reduce((x,g)=>x+g*(g*g-1),0);
  const F=Array.from({length:k},(_,j)=>S.map(r=>2*r+2*k*Math.floor((j-r)/k)+k));
  const N=[];let best=Infinity,count=0;
  const walk=(i,left)=>{
   if(i===m-1){
    N[i]=left;let T=0;
    for(let j=0;j<k;j++){
     const v=F[j].reduce((v,y,t)=>v+N[t]*y,0)-B*k*(2*j+1);T+=v*v;
    }
    banks++;if(T<best){best=T;count=1;}else if(T===best)count++;return;
   }
   for(let n=1;n<=left-(m-i-1);n++){N[i]=n;walk(i+1,left-n);}
  };
  walk(0,B*k);
  if(3*best!==B*B*k*k*sum+(B%2?3*k*O*(k-O):0))throw Error([B,k,S,best,sum]);
  if(count!==(B%2&&O&&O<k?2:1))throw Error([B,k,S,count]);profiles++;
 }
}
if(profiles!==551||banks!==52895)throw Error("coverage");
```
