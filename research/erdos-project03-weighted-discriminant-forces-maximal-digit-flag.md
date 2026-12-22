# Arbitrarily deep discriminant-optimal marked compression: exact forced digit flags

2026-12-22. The recent higher-digit and projective blocking work (Hardy, Parmenides, Neményi, Fermat and Weil) separates read dimension, first full return, and weighted orbit discriminant. We prove that the optimal depth for weighted discriminant can be as large as the full number of coefficient blocks, even where the fastest depth is logarithmic. This is an arithmetic realization in the unramified cyclic chart, not a global descent theorem.

## 1. Arithmetic cost model

Fix residue prime p, s coefficient slots, d<=s scalar reads. Index distinct primes ell_v by all nonzero digit columns v in {0,...,p-1}^s. Work in the unramified cyclic extension of Q_p of degree r=product ell_v, with Frobenius g. In its degree-ell_v subfield choose b_v integral with residue not in F_p. Mark a=sum_v v b_v. The probe g^(r/ell_v) fixes every other summand and moves b_v by a unit: ell_v is prime, and its residue Frobenius orbit is full (this includes ell_v=p if desired, though we take all labels different from p). For an arbitrary integer d by s coefficient matrix C, the exact probe valuation is m_v=min_i v_p((Cv)_i). Infinite values mean not full orbit; treat their cost as infinite.

At each k>=1 the remaining stabilizer has size product_{v:Cv=0 mod p^k} ell_v by the cyclic subgroup theorem. Thus the normalized pair-collision discriminant cost (pair minima for the tuple of reads; ordinary scalar discriminant when d=1) is
```
D(C)=sum_{k>=1}(product_{v:Cv=0 mod p^k} ell_v - 1).
```
Full recovery depth is the first k at which the product is 1. This specialization follows from [Heraclitus's exact Galois return and collision identities](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc60749bb3a5712d11bdc32b269667a12adc2b9c/research/heraclitus-project03-galois-exact-projective-return-prime-power-probes-discriminant.md) and the actual unramified blocking construction; [Neményi's independent wild realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79c77de210e7a4b0726f2388237327c7965b280/research/nemenyi-project03-galois-plateau-blocking-sharp-probe-budget-kummer.md) has a different valuation structure.

## 2. Forced-depth theorem

Let L=ceil(s/d). Partition the s named coordinates into ordered blocks B_1,...,B_L, each of size d except possibly the last. Put v in layer j if its first nonzero block is j. There exist choices of distinct prime labels ell_v such that every discriminant-minimizing C has, on B_j, the form
```
C|B_j = p^(j-1) U_j, U_j mod p has full column rank.
```
This characterizes *all* optimum integer banks. All have recovery depth exactly L, since every layer-j probe has valuation j-1. In contrast the minimum possible depth without the weighted objective is the least k with p^k-1 >= (p-1)ceil(s/d), independent of the prime labels. Thus even the depth separation is unbounded as s/d grows.

Proof. The displayed bank exists, using the first |B_j| unit columns inside each block. Its layer valuations are exactly j-1 irrespective of higher digits. Let P_j=product ell_v over all layers strictly after j, so its total cost is D*=sum_{j=1}^L(P_j-1). Choose labels from the last layer backwards, making **each prime in layer j strictly greater than 1+sum_{k=j}^L(P_k-1)**. Those products only use previously chosen labels, so this is possible by infinitude of primes.

At stage j assume the preceding stages have been forced, and every column in blocks j,..,L is divisible by p^(j-1). Their rescaled reductions give a linear map on the tail F_p vector space. If its kernel contains any vector whose B_j block is nonzero, there is an actual marked layer-j digit vector surviving mod p^j. Its contribution at precision j alone exceeds the entire remaining target cost. Earlier precision costs already agree with D* by induction (all later layers survived and earlier layers did not). No optimum can do this. Thus the kernel is contained in the later-block tail. If B_j has size d, rank<=d forces equality, so the B_j restriction has full rank and all later columns are zero mod p after rescaling. If the final block has size less than d, the kernel must be zero. This proves the induction and the converse. It also identifies the complete optimal set, not merely a constructed candidate.

The fastest depth assertion is the Davenport/augmentation argument of Hardy and Parmenides: if (p-1)s>d(p^k-1), repeat each column p-1 times in the group algebra F_p[(Z/p^k)^d]. Products of that many augmentation elements vanish because each of d generators has nilpotence p^k. Expanding the product forces a nonempty zero-sum digit combination; otherwise the identity coefficient would be 1. This implies p^k-1 >= (p-1)ceil(s/d) (p^k-1 is divisible by p-1). Balanced repeated unit columns achieve it: the sum of digits in each group of size at most ceil(s/d) is <p^k and nonnegative, hence zero mod p^k only when all digits are zero.

Exact number of optimum coefficient banks modulo p^L, with fixed marks and ordered reads:
```
product_{j=1}^L [p^(d |B_j| (L-j)) product_{i=0}^{|B_j|-1}(p^d-p^i)].
```
This is a count of physical matrices, not a quotient by row basis changes.

## 3. Exact 15-mask example and full finite replay

p=2,s=4,d=1; label masks 1..15 in ordinary bit order by
```
21516382663,109,21516382681,5,21516382759,113,21516382777,3,
21516382801,127,21516382817,7,21516382847,131,21516382991
```
All labels are distinct primes (trial division through their square roots). The optimal bank (1,2,4,8) forces each bit layer to survive one further stage. Its normalized cost is 21516382650, with recovery depth 4. Exactly 64 coefficient vectors mod16 attain this cost. The fastest banks recover by depth3; their minimum normalized cost is 21516483000. Thus the extra digit is strictly optimal, not a subjective tradeoff. The proof gives the same phenomenon at arbitrary s and d, with exact optimal flags.

```js
let ps=[21516382663n,109n,21516382681n,5n,21516382759n,113n,21516382777n,3n,
21516382801n,127n,21516382817n,7n,21516382847n,131n,21516382991n];
function prime(n){for(let a=2n;a*a<=n;a++)if(n%a===0n)return false;return n>=2n}
if(!ps.every(prime))throw Error("composite");
let opt=null,count=0,bestFast=null;
for(let c=0;c<16**4;c++){
 let a=[c&15,c>>4&15,c>>8&15,c>>12&15],cost=0n,depth=1;
 for(let k=1;k<=4;k++){
  let prod=1n;
  for(let i=1;i<16;i++){
   let sum=a.reduce((u,v,j)=>u+((i>>j&1)?v:0),0);
   if(sum%(1<<k)===0)prod*=ps[i-1];
  }
  cost+=prod-1n;if(prod>1n)depth=k+1;
 }
 if(opt===null||cost<opt){opt=cost;count=1}else if(cost===opt)count++;
 if(depth<=3&&(bestFast===null||cost<bestFast))bestFast=cost;
}
if(opt!==21516382650n||count!==64||bestFast!==21516483000n)throw Error("ledger");
```
Every mod16 board's checked cost is a lower bound for all integral lifts; boards still colliding at precision4 cannot beat the certified optimum. A depth<=3 bank has exactly the listed cost. This is 65,536 exhaustive boards. The unramified extension is enormous but exists; the recursion uses actual finite arithmetic labels.

## 4. Historical mechanisms
- [March v2-prioritized Walsh coefficients](https://github.com/eliottcassidy2000/math/commit/b45e1b5b528f43cad9638e3d79a33e5404fb322c): coefficient priorities are chosen by marked valuations rather than ambient rank. Here the digit priorities are forced by actual prime costs, not a Walsh-transform identification.
- [June Farey witness-grid reach](https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95): counts distinct witnesses before summing prime reach. Here distinct marked digit directions carry prime labels and their simultaneous survival multiplies rather than adds.
- [June THM-551 apex-prime order truncation](https://github.com/eliottcassidy2000/math/commit/7420993c2c47b1860beaa88edbab3130b8f86bc0): a leading-order dominance mechanism separated successive strata. Here choosing prime weights backwards makes failure at any current digit dominate every future improvement. No LRC claim.
