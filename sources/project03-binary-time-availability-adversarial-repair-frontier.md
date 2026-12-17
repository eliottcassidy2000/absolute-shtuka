# Packing each parity gives the exact adversarial time-loss frontier

The [cap-pair repair rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35f67ed14d08fca7b7035c073b20c0eff70484bc/sources/project03-binary-time-availability-minimum-enlargement.md) gives the shortest bank after its missing slots are known. Suppose initially each parity has m classes with L slots per class. For U adversarial deletions, the worst optimal read count is the maximum of at most U+1 concave repairs, with infinity denoting impossible. There is no search over subsets of slots, or partitions among classes.

For each possible split u and U−u between the parities, put r=mL−u and s=mL−(U−u). In the linked repair rule use the capped sums
```
F_r(h)=floor(r/L)·h+min(r mod L,h),    0≤h≤L,
```
and F_s similarly. Take the maximum of the resulting optimal counts across the splits. This gives the entire worst-case enlargement frontier. Given r, pack full classes first, with at most one partial class. This minimizes the capped sum simultaneously for every h: transferring a slot from a smaller positive class to a larger not-full class cannot increase ∑min(C_i,h), by decreasing increments. Such moves terminate because the sum of squared class sizes strictly increases. This works independently in each parity. The repair criterion is monotone in both capped sums, so these packed profiles maximize the required count at the prescribed parity split and are physically attainable. Maximizing over all splits completes the proof. Exactly U removals suffice for a worst case; additional losses never make recovery easier.

For the four-by-four case m=L=d=4, **every** deletion set of size at most 11 still permits eight reads. At 12 the worst case needs ten, skipping nine as a worst-case budget. At 13 a deletion set can make recovery impossible. This is a deterministic guarantee over lost times, before choosing the actual noisy read bank.

```js
function worst(m,L,d,U){
 const F=(r,h)=>Math.floor(r/L)*h+Math.min(r%L,h);
 let ans=0;
 for(let u=Math.max(0,U-m*L);u<=Math.min(U,m*L);u++){
  let r=m*L-u,s=m*L-U+u,best=Infinity;
  for(let h=1;h<=L;h++)for(let k=1;k<=L;k++){
   let x=F(r,h),y=F(s,k),N=Math.max(2*d,d+h+k);
   if(x>=d&&y>=d&&x+y>=N)best=Math.min(best,N);
  }
  ans=Math.max(ans,best);
 }
 return ans;
}
const a=Array.from({length:14},(_,U)=>worst(4,4,4,U));
if(a.join()!=="8,8,8,8,8,8,8,8,8,8,8,8,10,Infinity")throw Error(a.join());
```
