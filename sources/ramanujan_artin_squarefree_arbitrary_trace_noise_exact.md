# Exact arbitrary-error trace distance for squarefree permutation Frobenius

The [named rational chain model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/989f2e53d03365ead5cfacfcf07dc07fea6d766a/sources/artin-rational-prime-chain-error-erasure-threshold.md) prices faults confined to one line. Here allow arbitrary errors or erasures across **all proper divisor reads** for a permutation operator of squarefree order dividing m=p_1…p_w, with p_1<…<p_w. The rank R (the trace at m) is trusted. Let D_t=p_1…p_t and t be the largest index with D_t≤R. If t=0 there is just one factor. Otherwise the exact minimum Hamming distance is
```
2^(w−t).
```
Hence with e errors and u marked erasures the first ambiguous rank is D_t for the smallest t≥1 with 2^(w−t)≤2e+u. If e=u=0 there is no ambiguity. These are arbitrary adversarial fault positions, not permission to reread a divisor. For m=30 the first ambiguity is rank 30 with one erased report, rank 6 with one wrong report, and rank 2 with two wrong reports.

## Why the Boolean carrier gives the exact distance

For any equal-rank distinct factors write z_d for d times the signed difference of cycle counts. Index each divisor by Boolean variables x_i indicating whether p_i divides it. The difference of traces is the multilinear polynomial
```
F(x)=sum_(d|m) z_d product_(p_i|d) x_i .
```
Every nonzero z_d has d≤R, since a cycle of length d uses d points. Thus its monomial degree is at most t. Choose a nonzero monomial of largest degree s with variable set S. For every fixed assignment outside S, take the alternating sum over the S cube. It equals z_S since no monomial properly containing S can occur. Hence each of the 2^(w−s) fibers contains a nonzero report, proving the lower bound. The all-ones coordinate makes no contribution because the ranks agree.

For equality take one D_t-cycle versus p_i cycles of length D_t/p_i for any i≤t, and pad both by R−D_t common fixed points. The trace difference is nonzero exactly when all p_j with j≤t, j≠i divide the read and p_i does not. This gives 2^(w−t) different reports. At most u of them can be erased; the others can be split into two groups of size ≤e precisely when the discrepancy count is ≤2e+u.

## Rigidity at a jump rank

At R=D_t, equality in the Hamming lower bound requires a degree-t monomial. There is only one possible t-prime divisor of length at most R, namely D_t, so one inventory is the single D_t-cycle. Now set all outside variables to one. Its trace vanishes on every proper subset of S={1,…,t}; the opposite inventory gives a nonzero trace at a proper subset whenever that subset contains the S-part of one of its cycle lengths. This fiber must have exactly one differing read. Thus all the opposite cycle lengths have the same S-part, which must omit exactly one prime p_i. They cannot use an outside prime q because (D_t/p_i)q>D_t. They are therefore exactly p_i cycles of length D_t/p_i. There are precisely t unordered minimum-distance pairs at rank D_t, all sharing the single-cycle inventory, but their erased subcubes are different. This concerns minimum-distance pairs, not arbitrary joint erasures of size larger than the minimum. Compare [coatom collisions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md), where several of these single-read directions can form one common fiber.

The assertion does not cover nonsquarefree orders, rational or nonrational spectra, or global Artin factors. The finite replay checks all cycle inventories through rank 30 for six squarefree moduli.

```js
const pop=n=>n.toString(2).replaceAll('0','').length;
for(const P of [[2,3],[2,5],[3,5],[2,3,5],[2,3,7],[3,5,7]]){
 const w=P.length,n=1<<w,d=Array.from({length:n},(_,s)=>P.reduce((t,p,i)=>t*(s>>i&1?p:1),1));
 for(let R=1;R<=30;R++){
  let t=0,p=1;while(t<w&&p*P[t]<=R)p*=P[t++];
  const F=[];
  function go(i,r,A){
   if(i===n){if(!r)F.push(d.map((_,j)=>A.reduce((s,m,k)=>s+((j&k)===k?m*d[k]:0),0)));return;}
   for(let k=0;k*d[i]<=r;k++)go(i+1,r-k*d[i],[...A,k]);
  }
  go(0,R,[]);
  let best=Infinity,count=0;
  for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){
   const h=F[i].reduce((s,x,k)=>s+Number(x!==F[j][k]),0);
   if(h<best){best=h;count=0;}if(h===best)count++;
  }
  if(best!==(t?1<<(w-t):Infinity)||(t&&p===R&&count!==t))throw Error([P,R,best,count]);
 }
}
```
