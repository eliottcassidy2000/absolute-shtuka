# Uncalibrated binary signs: exact near-ceiling affine complements

This is the binary **single-read-per-character, unknown common scale** model of the [sharp one-error result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a156fb155819b26f986069fdf683de479f8b27f0/sources/project04-binary-projective-one-error-exact-all-ranks.md), with rational base known and known nonzero reference values at the read point. Work at sign rank r≥4. The character 0 can be read but is not assumed trusted. These are coding budgets inside the degree-three geometric sign model, not arithmetic height or global shtuka statements.

Put the desired projective distance equal to 2^(r−1)−s. The threshold for e erasures and t wrong reports is distance at least e+2t+1. Let M(r,s) be the maximum number of distinct labels one can leave unread. Then:
```
0 ≤ s ≤ r−1:   M(r,s)=s.
s=r:            M(r,s)=r+1 if r is odd, r+2 if r is even.
s=r+1:          M(r,s)=r+3.
```
The budget is 2^r−M(r,s). In rank 4 the entire table of M for s=0,…,8 is (0,1,2,3,6,7,10,11,16), where s=8 is the formal zero-distance case.

There is also an exact wider range. Set h=s−r+1≥2. If s+4>2^(h+1), and m=s+2 is at least 4h when m is even or at least 4h+3 when odd, then M(r,s)=s+2. In particular this applies for each fixed positive s−r once r is sufficiently large, subject to positive target distance.

## Convert omissions to affine geometry

For a nonzero sign difference a, an unknown scale can align either half a·x=0 or a·x=1. Thus the projective distance on the **read** labels is the smallest read count in either of those halves. If T is the unread set, distance equals 2^(r−1) minus the largest number of elements of T in any affine hyperplane. This is the affine-complement analogue of the [linear simplex-complement bound for a partially erased numerator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a61d0c388964f30d856dba94b9db84f7e9c36e3/sources/project04-partial-sign-recovery-and-simplex-complements.md). The two models are not interchangeable: here both halves are candidates.

If s≤r−1, any s+1 labels lie in a hyperplane, because their affine span has dimension at most s. So one may omit at most s labels, and any s labels work. If s=r, every r+1 unread labels must be affinely independent. Begin with an affine basis B of size r+1. A new point has unique binary barycentric coefficients with sum one. Replacing any basis point with it must still give a basis, forcing every coefficient to be one. This extra point exists iff r+1 is odd, and is then unique. It indeed gives a set for which every basis replacement works.

## Convert larger omissions to a short redundancy problem

If m=|T|>s, T must affinely span F₂^r. Evaluate affine forms on T to obtain a binary linear code of length m and dimension k=r+1. It contains the all-ones word, and distinctly indexed points give dual distance at least three. Conversely any such code recovers distinct points of F₂^r by using the all-ones word as the first generator row. Its minimum distance is exactly m minus the largest hyperplane occupancy, so the condition is d≥m−s. (The constant word of weight m does not reduce this distance.)

If m≥s+3, puncture m−s−3 coordinates. Since that is fewer than d coordinates, dimension is unchanged, leaving a binary code of length s+3 and distance at least three. The elementary one-error sphere bound gives s+4≤2^(s−r+2). This use of the ordinary sphere bound needs no assumption about the punctured code's dual. It excludes m≥s+3 in the stated range, and in particular at s=r+1, r≥4.

For the matching s=r+1 construction, take m=r+3 parity-check columns in F₂². Use the three nonzero vectors with multiplicities (2,2,m−4) for even m or (1,3,m−4) for odd m. In both cases the total XOR is zero, and every nonzero functional sees at least three 1s. Thus the code contains the all-ones word, its dual has distance at least three, and its distance is at least two (no zero check column). It has dimension m−2=r+1, so gives the required unread set.

For the wider range take h=s−r+1 check dimensions. Start with four copies of each of the h unit columns. In the odd case append the three nonzero columns in a fixed binary plane, and fill the rest with pairs of a unit column. The columns are nonzero, sum to zero, and span, and any nontrivial functional sees at least four ones. Thus the code has dimension m−h=r+1, primal distance at least two, dual distance at least three, and contains the all-ones word. Repeated *check* columns here do not repeat the resulting character labels; distinctness is ensured by dual distance. It realizes m=s+2.

## Replay the two small ranks

```js
const wt=x=>{let n=0;for(;x;x&=x-1)n++;return n};
for(const [r,expected] of [[3,[0,1,2,4,8]],[4,[0,1,2,3,6,7,10,11,16]]]){
 const N=1<<r,M=Array(N/2+1).fill(0);
 for(let T=0;T<1<<N;T++){
  const m=wt(T);let s=0;
  for(let a=1;a<N;a++){
   let w=0;for(let x=0;x<N;x++)if((T>>x)&1)w+=wt(a&x)%2;
   s=Math.max(s,w,m-w);
  }
  for(let i=s;i<=N/2;i++)M[i]=Math.max(M[i],m);
 }
 if(String(M)!==String(expected))throw Error(JSON.stringify([r,M]));
}
```

## Three cross-checks

The [cyclic projective decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbeff8d30870641933e1d60cdf196dc1098170c0/sources/project04-cyclic-projective-phase-erasure-and-error-sharp.md) sees only one busiest family of prime-order buckets in its cyclic indexing. Here different binary directions produce genuinely different halfspaces. The [Pascal fault guard](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fault-tolerant-parity-guards-paired-pascal-fold.md) separates surviving disagreements from a merely nonzero dual check, as the distance threshold does here. The [Fano modular seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-modular-joint-return-rank-and-shared-seam.md) is a different instance of keeping the relative marks; using separate gauges for each character would erase all of the present distance, regardless of budget.
