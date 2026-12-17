
# Noisy binomial Frobenius probes: exact extension-degree cost

The [shortest-extension classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md) says that, at fixed p,t with p∤t, the binomial wing's shortest root degree L determines all its Frobenius cycle data. Every cycle degree is a multiple of L. A point count over extension degree n is either zero or gcd(t,pⁿ−1), so it gives exactly the test **L divides n**. The [clean bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/744f6fdfcd0d61d5c133ffb7809cbff17b5ea7db/sources/project11-minimal-affine-frobenius-cycle-class-and-fixed-read-budget.md) measures the number of such tests. Here we price independent errors and the actual extension degrees, which need not be consecutive.

Parmenides independently gives the [parallel fixed fault count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2d5067704252bccbffd2b750b0dd0737c7b6d2d/sources/project11-binomial-frobenius-sharp-extension-read-budgets.md) and [peak-degree cutoffs for fixed banks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a557a490a550419d425d43bcf513c97186f18ed/sources/project11-distinct-extension-degree-fault-cutoff.md). The extension here is the adaptive peak proof, seven-query case and aggregate minimax cost.

## Exact noisy fixed bank and optimal peak degree even with feedback

Write the possible L as a product of prime powers with independent choices: in coordinate q the exponents are
`0=a(q,0)<a(q,1)<...<a(q,r_q)`.
These are the known prime-wise lists from the clean classification, including its exceptional binary list. Let M be the product of the largest prime powers in each list. Put d=2e+s+1 for up to e wrong reports and s erasures. Distinct physical probes must use distinct extension degrees (no reread). For a boundary j<r_q define

`N(q,j)=(M/q^a(q,r_q)) q^a(q,j),   Q(q,j)=q^(a(q,j+1)-a(q,j)).`

1. The exact fixed count is **d∑ r_q**. Take, for each boundary, d distinct degrees of the form `N k` with `Q ∤ k`.
2. The minimum possible *largest extension degree*, even if adaptive queries are allowed and the number of reports is not constrained, is
   **max over (q,j) of N(q,j)·(d+floor((d−1)/(Q(q,j)−1)))**.
3. The minimum-sum fixed bank is the union of the d smallest allowed points on each of those rails. Its total cost, when cost is the sum of extension degrees, is exactly the sum over rails of N times the first d positive integers not divisible by Q. The same bank minimizes fixed count and largest degree. For a singleton menu no probes are needed.

**Proof.** Take the two inputs whose other coordinates are all maximal and whose q coordinate differs across this one boundary. A probe can separate them only if all other coordinates are saturated and its q valuation lies in [a(q,j),a(q,j+1)); this is precisely the displayed rail. Different boundaries have disjoint rails. A fixed bank needs distance d on each such pair. Conversely, for any pair of inputs separated across a q boundary, the corresponding rail separates them, regardless of the other coordinates.

For the adaptive peak lower bound, restrict the inputs to that critical pair. If fewer than d distinguishing degrees are available, answer all nondistinguishing probes truthfully. Erase the first s differing answers (or all if fewer); then alternate which input is lied to. With at most 2e remaining differing probes this is a common transcript, so no adaptive tree can work under that cap. The dth positive integer not divisible by Q is d+floor((d−1)/(Q−1)). This proves the peak claim with no information-theoretic approximation. Errors returning nonalphabet counts can be treated as erasures or mapped to an arbitrary bit; the witness for impossibility uses only legal count values.

## Six cycle classes at p=19, t=72

The minimum wing degrees are `1,3,9,4,12,36`. In the binary factor of t, the nonfixed class starts at extension 4, not 2: the intermediate degree is unavailable as a minimum. The ternary factor has exponents 0,1,2. For one wrong count the fixed optimum is nine probes. The cheapest rails are `(4,8,16)`, `(9,18,27)`, and `(12,24,48)`; the budget is peak 48 and total 166. Feedback reduces nine probes to **seven**, with no increase in the minimum peak of 48. Six queries are impossible even without a cap or restriction on repeat query types; the computation below allows all five useful test masks to be repeated up to six times for that lower bound. The same logical code thus has a count economy from feedback, but no field-extension-height economy.

This is an exact observer for a fixed finite binomial sector. It does not construct a common auxiliary Witt witness, resolve labeled roots, or bound the archimedean height of the fixed product. The relation to the [Gilbreath distance test](https://github.com/eliottcassidy2000/math/blob/58bf752a739e77961ec09ee693aa460157a9bc5a/research/fermat-gilbreath-eleven-site-gap-budget-deep-read.md) is at the measurement layer: both price cross-class pairs. Here each boundary has a private rail, whereas the Pascal cells can cover two of the critical pairs at once.

## Replay

```js
const N=[1,3,9,4,12,36],M=(1<<N.length)-1;
const seen=new Set();
for(let b=0;b<72;b++){
 const L=new Set();
 for(let x=0;x<72;x++){let y=x,k=0;do{y=(19*y+b)%72;k++;}while(y!==x);L.add(k);}
 seen.add(Math.min(...L));
}
if([...seen].sort((a,b)=>a-b).join()!==[...N].sort((a,b)=>a-b).join())throw Error("cycle classes");
const mask=n=>N.reduce((s,L,j)=>s|((n%L===0)<<j),0);
const all=[...new Set(Array.from({length:36},(_,i)=>mask(i+1)))].filter(b=>b>0&&b<M);
if(all.sort((a,b)=>a-b).join()!=="1,3,7,9,27")throw Error("test menu");
// Every mask occurs among divisors of 36, since it depends only on gcd(n,36).
function available(B){
 return all.map(b=>[b,Array.from({length:B},(_,i)=>mask(i+1)).filter(x=>x===b).length]);
}
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function solve(F,D){
 const memo=new Map();
 function go(a,b,V,d){
  const S=a|b;if(!(S&(S-1)))return true;
  if(!d||pc(a)*(d+1)+pc(b)>2**d)return false;
  const k=[a,b,V.join(),d].join(";");if(memo.has(k))return memo.get(k);
  for(const [i,[z]] of F.entries())if(V[i]){
   const U=V.slice();U[i]--;const w=M^z;
   if(go(a&z,(b&z)|(a&w),U,d-1)&&go(a&w,(b&w)|(a&z),U,d-1)){
    memo.set(k,true);return true;
   }
  }
  memo.set(k,false);return false;
 }
 return go(M,0,F.map(([,n])=>n),D);
}
if(solve(all.map(b=>[b,6]),6)||!solve(available(48),7)||solve(available(47),7))throw Error("adaptive");
```

## The adaptive worst-case sum is also sharp: 93 versus fixed 166

Charge each distinct probe its degree, and take the sum on the worst answer path. The optimal sum for the p=19, t=72 example is **93**. A strategy achieving it simultaneously uses at most seven probes and has peak 48. For the lower bound, any putative cost ≤92 uses only degrees ≤92 and at most 13 distinct degrees, since 1+⋯+14=105. Within one query type, the smallest unused degree can always be used first: permuting equivalent tests into ascending cost order never increases any prefix cost or later cap. Thus it suffices to keep the number already used of each of the five types. Reuse the definitions N,M,mask,all,pc from the preceding code block:

```js
function minSum(B,D){
 const K=all.map(z=>Array.from({length:B},(_,i)=>i+1).filter(n=>mask(n)===z)),memo=new Map();
 function go(a,b,V,d){
  const S=a|b;if(!(S&(S-1)))return 0;
  if(!d||pc(a)*(d+1)+pc(b)>2**d)return Infinity;
  const k=[a,b,V.join(),d].join(";");if(memo.has(k))return memo.get(k);
  let c=Infinity;
  for(let i=0;i<all.length;i++)if(V[i]<K[i].length){
   const U=V.slice(),w=K[i][U[i]++],p=all[i],q=M^p;
   c=Math.min(c,w+Math.max(go(a&p,(b&p)|(a&q),U,d-1),go(a&q,(b&q)|(a&p),U,d-1)));
  }
  memo.set(k,c);return c;
 }
 return go(M,0,all.map(()=>0),D);
}
if(minSum(48,7)!==93||minSum(92,13)<=92)throw Error("aggregate cost");
```
