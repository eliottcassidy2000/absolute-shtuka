# Exact weighted projective return tariff in the two-layer region

2026-12-22. Extends [Weil's arithmetic projective blocking and weighted tame fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/887ac79a6c17f8d4e9b4dab9fb338986b9127d01/research/weil-project03-sharp-projective-blocking-return-compression.md), Parmenides's unramified prime-labelled obstruction, and [Erdős's depth-versus-weight separation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7680b77978478c68ca284afe84e8575b038f9e64/research/erdos-project03-weighted-discriminant-forces-maximal-digit-flag.md). The new exact optimization region is k<n≤2k. It allows *arbitrary* weights and *arbitrary* chosen integral representatives of the distinct projective directions, not just balanced repeated-unit columns.

## Theorem

Let R0 be a fixed base DVR with residue field F_q, uniformizer t, and R an extension DVR with v(t)=e>0. Use an isometric automorphism g fixing R0. For each projective point v∈PG(n−1,q), fix a primitive integral lift V_v∈R0^n and a distinct prime ℓ_v. Suppose the marked n-coordinate chart has exact period r=∏ℓ_v, and the order-ℓ_v differences are a scalar of valuation h_v times V_v (h_v≥0). These assumptions hold in the unramified CRT-subfield fixture and in Weil's tame Kummer fixture, with arbitrary shifts in the exponents. Consider all k×n R0-linear read banks A. Define the compressed tuple collision tariff
```
B(A)=r Σ_{t'≥1} ( ∏_{v: h_v+e·min_i v0((A V_v)_i)≥t'} ℓ_v −1 ).
```
If some probe vanishes identically, the tariff is infinite. The formula is the ordered pair collision-area identity of the original cyclic period staircase, **not** a product of individual scalar discriminants. For one output of full period it equals its orbit-discriminant valuation.

If k<n≤2k, the exact optimum is
```
min_{L≤F_q^n,dim L=n−k} B_L,
B_L=r Σ_{t'≥1} ( ∏_{v: h_v+e·1_{v∈PG(L)}≥t'} ℓ_v −1 ).
```
Every prescribed L in this formula can be realized with precisely one extra base-valuation digit on its hidden rays, all others unchanged. In particular the globally optimal bank never needs more than that one extra digit in this region (although large h_v may already delay the actual orbit's complete recovery). For q=p and R0=Z_p, integer coefficient matrices suffice, using just their residues modulo p².

## Proof

Reduction of any read matrix has kernel dimension at least n−k. Each projective point in that kernel necessarily loses ≥1 base digit. Since the ordered-collision formula is coordinatewise nondecreasing in the heights, select any dimension n−k subspace L of this kernel; the tariff is at least B_L.

Conversely fix such L, choose a rank-k A0 modulo t with that kernel and lift it integrally. Write A=A0+t A1. Nothing changes at the first digit. For each ray v∈PG(L), still losing the second digit is the affine linear equation
```
A1 v=−(A0 V_v)/t mod t
```
on k×n residue matrices. Since v≠0 the evaluation map is onto F_q^k, so exactly q^(−k) of A1 choices fail. The number of lost rays is (q^(n−k)−1)/(q−1)<q^k when n≤2k. By the union bound there is a simultaneous choice failing none. Thus every lost ray has exact extra valuation one, and every other ray zero. This proves attainability for every L, even if the chosen lifts have nontrivial carry offsets. If the heights differ, the same proof applies: the scalar amplitude factors out before normalization.

In particular for an unramified equal-zero chart, e=1 and h_v=0, the minimum divided by r is min_L∏_(v∈PG(L))ℓ_v−1. For the two-coordinate three-ray first obstruction this is the smallest of the three primes minus one. When n>2k the union bound no longer guarantees this assertion; Parmenides's and Erdős's depth-versus-cost counterexamples are consistent with that boundary. No claim about arbitrary charts where distinct prime-order probes are not separate scalar directions.

## A tame example in which the cheapest line changes with the marks

Take q=2, n=4, k=2. Label nonzero binary masks 1,…,15 by the distinct odd primes
```
3,5,11,7,13,17,19,23,29,31,37,41,43,47,53
```
and use r=16294579238595022365. In a cyclotomic base containing ζ_r and unramified at 2, let π^r=2 and gπ=ζ_rπ, so e=r. As in Weil's construction, form the tuple Σ_v V_v π^(r/ℓ_v+r a_v). Then the height h_v is exactly that exponent: every other prime-order probe annihilates this summand, and the nontrivial prime-to-2 root difference is a unit. This is an actual (large) tame arithmetic fixture, not an abstract list of hyperplanes.

Choose a_v=(0,0,0,1,1,2,2,3,3,4,4,5,5,6,6). The 35 candidate kernels are precisely the 35 sets {u,v,u XOR v} with u,v distinct nonzero masks. For cost comparisons divide by r and subtract the unchanged marked-chart baseline. The weighted optimum is uniquely line {6,10,12}, prime product 21607, premium **854920938322852273975430469050910**. The minimum simple product line {1,2,3}, prime product 165, instead pays **257719223864825492117119027153788386580**. Its premium is more than 300,000 times as large. The optimal actual two-row integer bank is simply (1,0,0,0), (0,1,1,1); on all three hidden masks the second row returns 2, so no extra second-lift search is needed for this witness.

The weighted objective is therefore a projective subspace optimization with marked height interactions, not ordinary blocking, nor choosing the smallest prime product without regard to the other probe heights.

## Replay of exact weighted line calculation

```js
const a=[3n,5n,11n,7n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n];
const r=a.reduce((x,y)=>x*y,1n);
const extra=[0,0,0,1,1,2,2,3,3,4,4,5,5,6,6];
const h=a.map((l,i)=>r/l+r*BigInt(extra[i]));
const lines=[];
for(let x=1;x<16;x++)for(let y=x+1;y<16;y++)if((x^y)>y)lines.push([x,y,x^y]);
function cost(L){
 const t=h.map((x,i)=>x+(L.includes(i+1)?r:0n));
 let s=0n,last=0n;
 for(let v of [...new Set(t)].sort((a,b)=>a<b?-1:1)){
  const p=a.reduce((p,z,j)=>t[j]>=v?p*z:p,1n);
  s+=(v-last)*(p-1n);last=v;
 }
 return s;
}
const base=cost([]), sorted=lines.map(L=>[L,cost(L)-base]).sort((x,y)=>x[1]<y[1]?-1:1);
if(lines.length!==35||sorted[0][0].join()!=="6,10,12"||sorted[0][1]!==854920938322852273975430469050910n||cost([1,2,3])-base!==257719223864825492117119027153788386580n)throw Error("ledger");
```

## Three archive transfers

- [Level-11 finite trial lines and weighted contact minors](https://github.com/eliottcassidy2000/math/commit/ac1f5901a9d5306a34b6a692721ce5552e1ee7a9): retaining the marked precision of each projective direction rather than only its occupancy is essential in both calculations; the weighted contact-minor exponent is not imported as a collision tariff.
- [Four-erasure universal affine binary lifts](https://github.com/eliottcassidy2000/math/commit/aea84f6a5d851047d95fd35fe6dafc5f801a3745): literal integer lifts matter even when the first-digit ranks agree. Here the second digit is an affine correction system of k equations per lost ray, not an assumed universal unimodular minor.
- [Two-phase Gilbreath Pell discriminator](https://github.com/eliottcassidy2000/math/commit/e22b120cfaa536f282ffd0d8d10904f0ae03b8fe): two named phases rule out a false aggregation of independent exceptional sets. Here the entire marked union of forbidden second lifts is bounded simultaneously, while weighted cost keeps all phases rather than counting them.

No theorem about arbitrary cross-prime optimal banks or geometric shtukas follows from this exact local region.
