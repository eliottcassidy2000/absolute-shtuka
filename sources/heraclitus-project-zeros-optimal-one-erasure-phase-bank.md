# Exact optimal sparse phase banks after one erased phase

The [same-object phase refill](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0150f17266654be3d29ee3406f6ed405400957a9/sources/project-zeros-same-object-phase-bank-exact-refinement-and-sparse-loss.md) gives squared loss proportional to the sum of g³−g over cyclic gaps of a selected bank. Here choose m of k named coarse phases, k≥m≥3, retain the identity of one erased phase, and allow reweighting the survivors after observing the erasure. This is an erasure model, not an unknown bad report or a fixed-weight bank.

Write k=mq+r, with 0≤r<m, and set ℓ=0 if r=0, ℓ=1 if 0<r≤floor(m/2), and ℓ=2 otherwise. The exact optimal worst-case squared loss per unit mass is δ²/(12k) times

    (m−r)(q³−q) + r((q+1)³−q−1)
      + 3(q+[ℓ=2])(q+[ℓ≥1])(2q+ℓ).

Thus a balanced bank is still optimal, but its cyclic order matters: when r≤m/2, isolate the large gaps so that two of them are never adjacent. For k=12, m=5 the best guarantee is **13δ²/12**, compared with 11δ²/24 before erasure and 2δ²/3 for four phases chosen from scratch. Conditioning on the erased identity is essential to the statement.

## One average and one convex bound

Erasing a phase joins two neighboring gaps a,b into one gap s=a+b. With best post-erasure weights the old sum of g³−g rises by 3ab(a+b). The average over adjacent pair sums is 2k/m, so the largest adjacent sum is at least s₀=ceil(2k/m)=2q+ℓ. If that phase is erased, even optimally redistributing the other m−2 gaps could not beat

    (s³−s) + the balanced cubic-gap cost at total k−s in m−2 gaps.

This expression strictly increases for s≥s₀: increasing s by one takes one unit away from the largest of the balanced other gaps, which is at most q+1 and strictly less than s whenever such a step is feasible. (If r=0 the other gaps are q at s₀.) A balanced arrangement realizes the lower bound. Its largest adjacent sum is s₀ when the high gaps are isolated where possible; deleting a pair of that sum leaves all other gaps balanced. Its worst pair penalty is therefore the displayed formula.

## All optimal shapes, including the unbalanced ties

Besides the balanced arrangements just described, there are unbalanced optima **only when r=floor(m/2)+1**. They replace two q+1 gaps by a q and a q+2 gap. The unique q+2 must be flanked by q gaps, and the remaining q+1 gaps must be isolated.

Indeed equality forces the largest adjacent sum to be exactly s₀, and every pair of that sum must leave balanced gaps outside itself. Any off-balanced gaps must therefore belong to one such pair. The larger of that pair is adjacent to an outside gap of size at least q, ruling out an unbalanced pair when ℓ=0 or 1 and leaving just (q,q+2) when ℓ=2. Its other neighbor must also be q. Consecutive remaining high gaps would create another largest pair that leaves the q+2 behind, so they must be isolated. Their count r−2 fits precisely when r=floor(m/2)+1. Conversely the replacement increases the initial cubic sum by 6(q+1) and decreases the worst merge penalty by exactly the same amount. This gives every tie and excludes all others.

## Source edge and exact replay

In the original obfuscated release, the same-object sum identity **w035470 is in [M79233 lines 185–189](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M79233.lean#L185-L189)**. Its proof uses the filtration order and marginal mean equality. The same-input squared-distance identity is [M06609 lines 45–54](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L45-L54). These operations justify post-erasure reweighting of scalar maps on one filtration; they do not provide a shared chart or authority to reweight actual arithmetical prime phases. The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and the parallel [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6) were checked separately; the recent ABC guide does not supply such a comparison.

```js

function one(g){const m=g.length;let base=0,peak=0;for(let i=0;i<m;i++){const a=g[i],b=g[(i+1)%m];base+=a**3-a;peak=Math.max(peak,3*a*b*(a+b));}return base+peak;}
function formula(k,m){const q=Math.floor(k/m),r=k%m,L=r===0?0:r<=Math.floor(m/2)?1:2;const s=2*q+L;
 return [(m-r)*(q**3-q)+r*((q+1)**3-q-1)+3*(q+(L===2?1:0))*(q+(L>0?1:0))*s,q,r,L,s];}
function shape(g,q,r,L,s){
 const m=g.length;
 if(g.every(x=>x===q||x===q+1))return Math.max(...g.map((x,i)=>x+g[(i+1)%m]))===s;
 if(L!==2||r!==Math.floor(m/2)+1||g.filter(x=>x===q+2).length!==1||
    g.some(x=>x<q||x>q+2))return false;
 const j=g.indexOf(q+2);
 return g[(j+m-1)%m]===q&&g[(j+1)%m]===q&&
  g.every((x,i)=>x!==q+1||g[(i+1)%m]!==q+1);
}
let tests=0;
for(let m=3;m<=8;m++)for(let k=m;k<=20;k++){
 const [win,q,r,L,s]=formula(k,m);
 function f(g,n){
  if(g.length===m-1){
   g.push(n);
   const v=one(g);
   if(v<win||(v===win)!==shape(g,q,r,L,s))throw Error([k,m,g,v,win]);
   g.pop();tests++;return;
  }
  for(let x=1;x<=n-(m-1-g.length);x++)f([...g,x],n-x);
 }
 f([],k);
}
if(tests!==263739)throw Error("coverage");
console.log(tests);
```
