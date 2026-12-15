# Randomly chained filtration tripods have two limiting biases

This sharpens [the random-shuffle tail bound](https://github.com/eliottcassidy2000/math/blob/647b711d649f6e5ddf24a4f11fb83a3469013d57/research/project11_filtration_tripod_all_schedules_and_shuffle_tail.md) for the finite [Project 11 associator model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/afff8421ba4262d9f4468f44613bd5ac840aa15c/sources/project11-filtration-weighted-midpoint-threshold-and-order-bias.md). It does not replace the actual Lean source operation with a random one or change the arithmetic kernels.

Take k≥3 equidistant rays, m equal-radius leaves on every ray, N=km, and a uniform multiset shuffle. Perform sequential weighted geodesic averaging. Write R for the final residual mass so the final radius is ρR/N. The state update is the usual [Boyer–Moore cancellation](https://www.cs.utexas.edu/~moore/best-ideas/mjrty/index.html): raise the counter for the current matching color, otherwise lower it, and start a new counter when entering from zero.

**Limit in total variation.** Along either available parity subsequence N mod 2, the final state tends to the law π conditioned on that parity, where
```
π(center) = (k−2)/(2(k−1)),
π(ray i at height h) = π(center)/(k−1)^h, h≥1.
```
For the tripod, the even-length limit has midpoint probability 1/2 and mean residual mass 4/3. The odd-length limit has probability 3/4 of residual mass one and mean 5/3. Both are substantially narrower than the worst schedules but do not implement the intrinsic midpoint. The mean metric deviation is asymptotic to 4ρ/(3N) or 5ρ/(3N) respectively. The leading mean excess squared loss is 8ρ²/(9N) or 10ρ²/(9N), respectively, using the known objective ρ²[1+s²+2(1−2/k)s] at s=R/N.

## Proof: the iid stationary law is not by itself a shuffle theorem

For independent uniform colors, transitions along a positive ray go up with probability 1/k and down with probability (k−1)/k; from the center each ray gets probability 1/k. Detailed balance yields π. The parity alternates each step and π assigns mass one half to each parity, so its parity-conditioned distributions alternate exactly under iid input.

We transfer this law to the **fixed-count** shuffle. Write q=1/k, choose b=√(k−1)>1 and λ=q b+(1−q)/b<1. First, every prefix residual has a uniform exponential tail. If its state has radius ≥H on a ray, the suffix since the last zero has excess at least H of that ray over the others. For each candidate suffix length t, the count C of its designated color is hypergeometric; expanding the product for b^(2C) and using the upper bound q^j on any j designated draws all matching that color gives E[b^(2C−t)]≤λ^t. Summing b^(−H)λ^t over lengths and colors gives a constant times b^(−H). This also yields uniform integrability of every fixed power of R.

Now couple the last L=floor(N^(1/3)) letters to iid uniform letters: sample labeled leaves with replacement and use the actual without-replacement law when all draws are distinct. The mismatch probability is at most L(L−1)/(2N). Sample the rest of the permutation conditionally on the actual suffix. Its prefix residual need not be independent of the iid suffix; the argument below explicitly avoids that assumption.

Run a parity-appropriate π state on the iid suffix, independent of the suffix at its start. Also run from every possible prefix state at height ≤H₀=C log L of the specified parity, using the same letters. There are O(log L) such deterministic starting states. For any one of them, compare its trajectory to the stationary trajectory. At iid positive radii the exponential moment contracts by λ, while from zero the next b-moment is b. After O(log L) burn-in, both trajectories have uniformly bounded b-moment.

Partition the remaining suffix into disjoint blocks of length 3s, where s is an even integer between H+2 and H+4 and H=floor(log L/(12 log k)). If both radii at the start are at most H, the pattern (ABC)^s on three particular distinct colors coalesces them. Each ABC block reduces a height ≥2 by at least one until it is at most one; on heights zero and one it alternates between zero and height one on C. Same-parity states consequently agree after the pattern. Conditional on the past this reset has probability k^(−3s)≥cL^(−1/4). The expected fraction of starts with a radius above H is O(b^(−H)), by the uniform moment bound. Markov's inequality bounds the probability that more than half the starts are bad by O(b^(−H)). At the successively eligible starts, the conditional probability of failing the reset at every one of the first T trials is at most (1−k^(−3s))^T, also when eligibility is determined from the previous blocks. With T of order L/log L, this term tends to zero faster than any power. A union bound over the O(log L) deterministic initial states still tends to zero; the actual prefix is outside the height limit with probability O(b^(−H₀)). Thus no independence between its state and suffix was used. This proves total variation convergence. The uniform exponential tail just established gives moment convergence, and summing the conditioned geometric series gives the stated constants.

The equal-count finite replay below sums **integer word counts** by residual state; it starts, for example, with means about 1.0963 at m=30 and 1.4690 at m=31, which approach different limits. It also checks the synchronizing word on 1,620 states. The same synchronization distinction appears in [marked Collatz reset interfaces](https://github.com/eliottcassidy2000/math/blob/93ff39db4e36d96013bf64e31d39d55dcb452f8d/05-knowledge/results/frieze_collatz_reset2_20261007.out), and the [filtration median repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b181f3462557f6b4c6cfeaafe09550b043167f1b/sources/heraclitus-project11-three-order-median-repairs-weighted-filtration-20261215.md) uses a genuinely different deterministic protocol. Neither the limiting law nor that repair constitutes cross-place gluing.

```js
const k=3,M=new Map;
function law(a,b,c){
 const key=(a*64+b)*64+c;if(M.has(key))return M.get(key);
 if(!a&&!b&&!c)return new Map([[0,1n]]);
 let A=new Map;
 [a,b,c].forEach((n,i)=>{
  if(!n)return;
  const prev=[a,b,c];prev[i]--;
  for(const [state,ct] of law(...prev)){
   const h=state?Math.floor((state-1)/k)+1:0,j=state?(state-1)%k:0;
   const z=!h?i+1:j===i?state+k:h===1?0:state-k;
   A.set(z,(A.get(z)??0n)+ct);
  }
 });
 M.set(key,A);return A;
}
for(const m of [2,3,8,9,20,21,30,31]){
 const L=law(m,m,m),den=[...L.values()].reduce((a,b)=>a+b,0n);
 let sum=0n,sum2=0n;const H=[];
 for(const [state,w] of L){const h=Math.ceil(state/k);sum+=BigInt(h)*w;sum2+=BigInt(h*h)*w;H[h]=(H[h]??0n)+w;}
 let prefix=H.slice(0,6).map(x=>x?Number(x)/Number(den):0);
 console.log({m,mean:Number(sum)/Number(den),second:Number(sum2)/Number(den),prefix});
}

let resetCases=0;
for(let k=3;k<=6;k++)for(let H=1;H<=12;H++){
 const blocks=2*Math.ceil((H+2)/2);
 for(let h=0;h<=H;h++)for(let i=0;i<k;i++){
  let x=h,d=i;
  for(let j=0;j<3*blocks;j++){const r=j%3;if(x===0){x=1;d=r;}else x+=d===r?1:-1;}
  if(h&1 ? x!==1||d!==2 : x!==0)throw Error('synchronizer');
  resetCases++;
 }
}
console.log({resetCases});
```
