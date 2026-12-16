# Largest complex coatom fiber at every rank for an erased binary and odd axis

Erase just the conductor orbits 2 and q for an odd prime q dividing the even order bound m, with rank R trusted. Put L=m/(2q), N=floor(R/L), h=N mod 2. Then the **exact maximum fiber size** is
```
sum_(j>=0) binom((N-h)/2 - qj + q-1, q-1)
  + sum_(j>=1) binom((N+h)/2 - qj + q-1, q-1),
```
where a term with negative budget (upper argument less than q−1) counts zero. This holds after the [first mixed-direction threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfb2f7c3e51e24866041074d0c13e292d25897d1/sources/weil-complex-first-mixed-coatom-fibers-binary-count.md), not just in the [single-direction regime](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70874190c1c1b46aa5370f6771da7c7324515c5e/sources/heraclitus_artin_complex_coatom_all_ranks_one_direction_fibers.md). For m=30 with 2 and 5 erased the maximum is 15 at ranks 12 and 15, and 128 at rank 30.

## Compress to two row minima and balance the column differences

Write spectrum multiplicities in 2q cells, indexed by x modulo 2 and q, each cell having L labeled eigenvalues. The [integral coatom decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6686c6353f5da5ba58ceb73c624079c099f9fdfa/sources/artin-complex-coatom-erasure-collision-and-mixed-axis-ranks.md) says each fiber consists of legal translates by (a,-a) on the rows and a centered integral vector (b_1,...,b_q) on the columns. Let u_j and v_j be the smallest multiplicities in column j in the respective rows. Every translate is legal exactly when
```
b_j >= -min(u_j+a, v_j-a)  for every j,   sum b_j=0.
```
For a fixed integer a, shifting by these lower bounds gives precisely binom(S(a)+q−1,q−1) candidates if S(a)=sum_j min(u_j+a,v_j-a) is nonnegative. Otherwise none. Each (a,b) gives a distinct translate, with no double counting. Only the cell minima are needed; the nonuniform features among the L eigenvalues in a cell are carried unchanged.

The minima intersect at most N units of budget: L sum_j(u_j+v_j)≤R. To upper bound the count one may increase any entries until their sum is N, because increasing a minimum (as a formal matrix) only loosens the bounds. Conversely any matrix with that total is realized at rank LN by taking constant multiplicities in each cell. Adding common padding reaches rank R without shrinking the fiber.

Now set d_j=v_j−u_j. With total N,
```
S(a)=(N - sum_j |d_j-2a|)/2.
```
If two integers d_j differ by at least two, move each one unit toward the other. This reduces or preserves the sum of absolute deviations from **every** 2a, by convexity. It also preserves sum d_j, keeps sum |d_j|≤N and its parity equal to N, so the changed differences remain realizable by a nonnegative matrix of total N. Repeat until all differences differ by at most one. Translation of every difference by an even constant just reindexes a; overall negation reflects a. Therefore the balanced list can be taken to have s ones and q−s zeros, with s congruent to N modulo two. For a≤0 the remaining budget is (N−s)/2+qa; for a≥1 it is (N+s)/2−qa.

Define G(x)=sum_(j≥0) binom(x−qj+q−1,q−1), taking each negative-budget term as zero. This is discretely convex on the integers: each summand has nondecreasing first differences, including at its first nonzero term. The total count is G((N−s)/2)+G((N+s)/2−q). The two arguments have sum N−q and gap q−s, so moving them farther apart does not lower the count. The maximum is attained by the smallest admissible s, namely h. That pattern is feasible: make one difference 1 if N is odd, and place the rest of the mass in equal row pairs in any column. This proves the formula.

## Consequences and checks

At R a multiple of m the optimum is attained by the uniform spectrum (all differences zero), though the proof allows other maximizers and does not require uniformity. As N grows the leading term is N^q/(2^(q−1) q q!), agreeing with the [translation-averaged volume calculation](https://github.com/eliottcassidy2000/math/blob/18c57b3e45c56518e4625d02c917a347065c2821/research/artin-complex-largest-fiber-uniform-asymptotic.md). If R is not a multiple of L, common padding may be placed at a primitive eigenvalue, so the same maximum is attained even when every spectrum must have exact order m. No exact-order claim when L divides R and no global Artin-realization claim.

The replay compares with all admissible difference vectors for q=3,5,7 and N≤6.

```js
const choose=(n,k)=>{if(n<k)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-k+i)/i;return a};
function count(q,N,d){
 let s=0;
 for(let a=-N;a<=N;a++){
  const b=(N-d.reduce((s,x)=>s+Math.abs(x-2*a),0))/2;
  if(b>=0)s+=choose(b+q-1,q-1);
 }
 return s;
}
let checked=0;
for(const q of [3,5,7])for(let N=0;N<=6;N++){
 let best=0;
 function rec(d,m,par){
  if(d.length===q){
   if((N-par)%2===0){checked++;best=Math.max(best,count(q,N,d));}
   return;
  }
  for(let a=-m;a<=m;a++)rec([...d,a],m-Math.abs(a),par+Math.abs(a));
 }
 rec([],N,0);
 if(best!==count(q,N,[N%2,...Array(q-1).fill(0)]))throw Error([q,N,best]);
}
if(count(5,4,[0,0,0,0,0])!==15||count(5,5,[1,0,0,0,0])!==15||count(5,10,[0,0,0,0,0])!==128)throw Error("order 30");
console.log(checked);

```
