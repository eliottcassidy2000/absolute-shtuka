# The reciprocal shrink has a sorting law, despite greedy failure

Follow [the source trace and two-step counterexample](https://github.com/eliottcassidy2000/math/blob/7b0d51e1b06e9cb8048c9d04199259c364b26f09/research/project11_preliminary_prime_scope_and_shrink_margin_20261215.md), original Project 11 [M67108](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67108.lean#L29-L34) and [M56765](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56765.lean#L14-L30). The guarded numerical model updates x to (1+x)(1−1/E)−1 with integer E≥4 and x≥2/E. No claim here that each formally legal numerical choice realizes the separate length/layout witnesses in Lean.

## Sorting is exact

Use y=1+x and compare A<B with both ≥4. Executing A then B requires y at least the larger of 1+2/A and A(B+2)/[B(A−1)]. That first requirement is already implied by feasibility of B then A, which requires y≥B(A+2)/[A(B−1)] (and y≥1+2/B). The second requirement is also weaker: subtracting the two order-specific bounds gives
```
B(A+2)/(A(B−1)) − A(B+2)/(B(A−1))
= (B−A)[AB−2(A+B)] / [AB(A−1)(B−1)] ≥ 0.
```
The inequality uses A,B≥4. Both schedules leave precisely the same y. Thus any adjacent inversion can be swapped without hurting feasibility or the rest of the schedule. **The best ordering of a given feasible multiset is nondecreasing denominators.** This does not choose the multiset. For x=3/4 and two steps, the source's (5,5) remains better than greedy (4,7).

## Finite optimization without an arbitrary denominator cap

At a recursive suffix with k remaining moves and minimum allowed denominator m≥4, construct any legal sorted continuation (for example, greedily take the larger of m and ceil(2/x), resetting the lower bound after the step). Let its product multiplier be P<1. If an optimal sorted continuation starts at E, all its subsequent denominators are ≥E, so its product is at least (1−1/E)^k ≥ 1−k/E. It must be ≤P. Hence only E≤k/(1−P) need be searched, in addition to the guard and the prefix lower bound. Induction on k gives a finite exact algorithm for rational x>0. At x=0 no nontrivial step can be taken.

Over x=3/4 the exact minima for lengths 1…6 come from (4), (5,5), then successive extensions by 17, 37, 79, 159. This is an observed finite prefix, not a recurrence conjecture. The replay compares against unsorted bounded enumeration on 468 starting-margin and horizon instances as a separate check.

## The optimal tail has a positive limiting constant

Write x_k for the minimum residual at horizon k. Once x_k≤1/2, appending a greedy move is legal and gives a residual ≤x_k/(2+x_k)≤x_k/2, since ceil(2/x)≤2/x+1. Such a small residual is eventually reachable: above x=1/2, greedy takes E=4, reducing y by 3/4. Therefore 2^k x_k is eventually decreasing. For a lower bound on any continuation from a horizon-k snapshot, relax to real moves and take the real greedy minimum, which is monotone in the starting margin by the source trace. From x_k≤1/2 that relaxed recurrence is z→z(1−z)/2. Later real minima are z_s=x_k 2^(−s) product_(i<s)(1−z_i), and Σ z_i≤2x_k. Thus if x_k<1/2, the limiting constant λ satisfies
```
0 < 2^k x_k (1−2x_k) ≤ λ ≤ 2^k x_k.
```
This provides a computable two-sided rate for the numerical model, but does not transport a witness across primes.

## What transfers from the archive

The [Gilbreath winner chamber](https://github.com/eliottcassidy2000/math/blob/d518016a551e6abbf7588870154d23b1adfe192e/research/gilbreath_prime_exit_winner_chamber_interval_20261215.md) motivated the exchange test: equality of composites alone does not license changing order. Our inequality supplies the missing guard proof for this particular shrink. The [abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) and the [translations chart for the A203069 marked frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) likewise retain the state that controls admissibility. The [numerology interval-vs-frame comparison](https://github.com/eliottcassidy2000/numerology/blob/main/153/rule90-frame-pairs-and-three-scc-tilings.md) warns against inferring physical order from a count. The [each-problem frontier](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson) records the stronger open goal with actual comparison maps and height bounds.

## Replay (Node.js)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;const R=(a,b)=>{let d=gcd(a,b);return[a/d,b/d]};const lt=([a,b],[c,d])=>a*d<c*b;const step=([a,b],E)=>R((E-1n)*a-b,E*b);
function greedy(x,k,min=4n){const word=[];for(let i=0;i<k;i++){const e=x[0]>0n?(2n*x[1]+x[0]-1n)/x[0]:0n,E=e>min?e:min;word.push(E);x=step(x,E);min=E;}return{x,word};}
function opt(x,k,min=4n){
  if(!k||x[0]===0n)return{x,word:[]};
  let best=greedy(x,k,min), lo=(2n*x[1]+x[0]-1n)/x[0];if(lo<min)lo=min;
  const [a,b]=x,[c,d]=best.x;const hi=BigInt(k)*(a+b)*d/(a*d-c*b);
  for(let E=lo;E<=hi;E++){
    const candidate=opt(step(x,E),k-1,E);
    if(lt(candidate.x,best.x))best={x:candidate.x,word:[E,...candidate.word]};
  }return best;
}
function brute(x,k,limit){
  if(!k)return{x,word:[]};
  let best=null;
  for(let E=4n;E<=limit;E++)if(E*x[0]>=2n*x[1]){
    const t=brute(step(x,E),k-1,limit);
    if(t&&(!best||lt(t.x,best.x)))best={x:t.x,word:[E,...t.word]};
  }return best;
}
let count=0;for(let b=1n;b<=12n;b++)for(let a=1n;a<=2n*b;a++)for(let i=1;i<=3;i++){let z=opt(R(a,b),i),w=brute(R(a,b),i,20n);if(w&&lt(w.x,z.x))throw Error('brute beat sorted');if(z.word.every(E=>E<=20n)&&(!w||lt(z.x,w.x)))throw Error('brute missed');count++}
for(let k=1;k<=6;k++){let ans=opt([3n,4n],k);console.log(k,ans.x.join('/'),ans.word.map(String).join(','));}
console.log(count,'instances');
```
