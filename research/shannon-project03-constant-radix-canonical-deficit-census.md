# Sharp constant-radix census through intrinsic depth four

[Euler's seven-cycle census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fbcbf5f0c569a48a9770e5511efb5863d8d186b5/research/euler-project03-exact-optimal-constant-radix-family.md) extends to a simple signed-budget criterion and an exact census at each of the first four [sharp disjoint rungs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c488600d38df41ae84d5f072e815ab6769e368da/research/shannon-project03-exact-disjoint-nine-cycle-fourth-depth-minimum.md). This is a census of constant-radix companion matrices, not all disjoint fixtures.

Let s=2E and N=p^E, B the optimal half-length budget. The first s rows are b e_i-e_(i+1), terminal row c=(c_0,...,c_s), determinant sum c_i b^i=N. Both sign sums must be <=L=B-sb. Thus N<=C(b)=b^s(B-sb). The feasible b form one interval [a,z] since this real polynomial increases up to B/(s+1) and then decreases. Assume a>=2 and max C-N < a^(s-1)(a-1). For any feasible base, C(b)-N < b^s-b^(s-1). If c_s<=L-1, the maximum weighted positive contribution is (L-1)b^s+b^(s-1), below N. Thus c_s=L and every lower digit is nonpositive.

Write d_i=-c_i>=0, D=C(b)-N. Then D<b^s, and sum d_i b^i=D. The canonical ordinary base-b digits minimize digit sum S_b(D): every carrying operation of b units decreases sum by b-1, and carrying terminates at the canonical representation (no overflow since D<b^s). Consequently a base is feasible iff S_b(D)<=L; if L-S_b(D)<b-1 the row is unique. This is both necessary and sufficient, and avoids signed search trees entirely in this regime.

Exact census, using the known optimal primes/budgets:

| E | Base interval inclusive | # feasible bases | # rows | max negative slack |
|---|---|---:|---:|---:|
|1|73–75|3|3|41|
|2|89944–90063|8|8|28441|
|3|481885873–481894742|11|11|162225829|
|4|6887475033985–6887475686021|17|17|1882846397806|

The fourth-depth admissible bases are:
6887475035000, 6887475039173, 6887475040195, 6887475041677, 6887475048269, 6887475051323, 6887475051429, 6887475075912, 6887475126434, 6887475573855, 6887475577181, 6887475636625, 6887475657352, 6887475663232, 6887475669477, 6887475673597, 6887475685999.

## Replay

```js
for(let [E,P,B,lo,hi,expected] of [
 [1,404969n,222n,73n,75n,3],
 [2,2430237605701n,450018n,89944n,90063n,8],
 [3,182059122744415104337n,3373232152n,481885873n,481894742n,11],
 [4,76848453272142893668147220461n,61987278240029n,6887475033985n,6887475686021n,17]
]){
 const A=x=>{if(!x)throw Error("census")};
 let s=BigInt(2*E),N=P**BigInt(E),b0=B/(s+1n),cap=b=>b**s*(B-s*b);
 A(cap(lo-1n)<N&&cap(lo)>=N&&cap(hi)>=N&&cap(hi+1n)<N);
 let maximum=cap(b0)>cap(b0+1n)?cap(b0):cap(b0+1n);
 A(maximum-N<lo**(s-1n)*(lo-1n));
 let count=0,maxSlack=0n;
 for(let b=lo;b<=hi;b++){
  let L=B-s*b,v=cap(b)-N,sum=0n;
  for(let i=0;i<2*E;i++){sum+=v%b;v/=b}
  A(v===0n);
  if(sum>L)continue;
  count++;
  let slack=L-sum;
  A(slack<b-1n);
  if(slack>maxSlack)maxSlack=slack;
 }
 A(count===expected);
}
```

Three archives: [denominator-only Farey returns](https://github.com/eliottcassidy2000/math/commit/29060c5b559fc9e9de8f6d341718b2ec8e3629ca) suggests the sharply bounded feasible denominator interval; [Rule30/Nim query reductions](https://github.com/eliottcassidy2000/math/commit/568312d43d7136ee5271ebe0123719c749c3ac9e) suggests reducing many signed words to one canonical read; [masked tropical minors on cactus graphs](https://github.com/eliottcassidy2000/math/commit/13493b96ffaef1cb60b4adc7f65e15b6408f2b9e) suggests keeping the dominant determinant term and its exact lower-order cost separate. These are transfer heuristics, not identity claims.

At the larger fifth-depth minimum reported by Lagrange, the same canonical criterion can be applied if the maximum-cap condition passes; the wider interval demands a faster census. [Weil's all-exponent BV construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5659254009044678f08b88dd91cde003a18384f5/research/weil-project03-rank-optimal-disjoint-torsion-all-exponents-bv.md) gives infinitely many rank-optimal fixtures at arbitrary depth, but not this exact minimal-base census.
