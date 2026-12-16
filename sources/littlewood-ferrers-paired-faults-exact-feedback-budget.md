# A faulty Ferrers pair is one symbol: exact feedback budgets

The [Ferrers reserve construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03d94859d0ad4f32e9f67a1078bb10d6a328f0c8/sources/ferrers-marked-integral-carry-exact-erasure-support.md) gives at one fixed exponent a monomial for every missing-prime set F of size at most two. Its coefficient c_F is the product of the primes not in F. Here is an error-correction model on that same physical menu. It distinguishes **zero versus one named marked prime**, or identifies the prime if present.

Let z be an unknown residue modulo the product of the m marked primes, with all residues zero or with a single residue equal to 1. A read at F returns c_F z modulo that product; its informative coordinates are the labels in F. Each monomial is queried at most once, and up to e entire reports are adversarially wrong. A pair is one received symbol, not two independently corruptible bits. A symbol can be normalized to “zero,” a named endpoint, or “invalid.” This does not assume the same read model for the Lean size predicate or for raw Collatz tables.

**Budgets.**
* With one wrong report and m≥3, feedback needs **m+1** reads. Without feedback, m≥4 needs **ceil(3m/2)**, and m=3 needs all six queries. Thus the five-label bank costs **6 versus 8**.
* With e≥2 wrong reports, m≥2e+1, feedback uses **at most me** reads. This is exact at (m,e)=(5,2) by replay. Without feedback, m≥2e+2 needs **ceil(m(2e+1)/2)**; at m=2e+1 it needs **me+m**.
* For m≤2e there is no solution: even querying all pairs and singletons gives at most m distinctions between zero and a single label.

## Lower bounds and the one-error rule

The fixed zero-versus-label distance is its selected degree, with a singleton counted once. Two nonzero labels are separated whenever either is read, including on their shared pair because two named endpoint replies differ. Thus minimum degree 2e+1 is necessary and sufficient for the fixed bank. The [balanced edge-family lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03d94859d0ad4f32e9f67a1078bb10d6a328f0c8/sources/ferrers-marked-integral-carry-exact-erasure-support.md) attains the incidence bound when 2e+1≤m−1. At the boundary all m incident queries per label are necessary.

For one error, the all-zero path genuinely needs at least two touches of every label: otherwise it is indistinguishable from that label with one false negative. Using exactly m queries makes every label degree exactly two. Change the final reply to one of its endpoints. Now both zero and that endpoint are possible with one lie; at least one extra query is necessary. Attain m+1 by reading a cycle and, only if zero and one label remain possible, reading that label's singleton. Two nonzero labels had distance at least three already.

## Multiple errors: a universal upper bound of me

Take a 2e-regular simple circulant graph containing the ordinary cycle. For m≥6, schedule three pairwise disjoint cycle edges last. Read in this order until the first nonzero reply.

If the first reply is invalid, keep the bank; that symbol is already a discrepancy for every candidate, and removing it leaves all pairwise distances at least 2e−1, enough for e−1 further errors. If a named positive v first appears among the last three edges, keep the bank. With 2e touches per label, a transcript compatible with both zero and another candidate u must have exactly e nonzero reports, all naming u: u needs at least e correct positive reports, while zero allows at most e. Thus u would have to be v, which is impossible since v has no more incident edges in the last three and e≥2.

Otherwise first read a positive v on pair {v,w}. Of the final three disjoint edges, some edge avoids both v and w. Replace that still-unread edge with the singleton {v}. Now v has degree 2e+1 and distinguishes itself from zero. An unchanged label u≠v has degree 2e, and cannot be ambiguous with zero because the transcript has already named v. The two dropped-degree labels each have degree 2e−1, but the first positive was outside their incidences and therefore consumed one error in either of the two relevant worlds. Their remaining zero-versus-label distance 2e−1 is enough against e−1 more errors. Finally any two nonzero candidates are separated on at least 4e−3≥2e+1 reports. All cases fit me physical reads.

For m=5,e=2, the exact feedback recursion below constructs a policy of depth 10 and tests smaller depths directly. Its state keeps the unused monomials and the number of discrepancies incurred by each hypothesis; each possible reply adds a discrepancy to exactly the hypotheses it contradicts.

## Scope of the lower bound

The upper bound me is proved above for all e≥2 and m≥2e+1. A universal matching lower bound from only the all-zero transcript is not established: after e≥2, e+1 touches per label already reject that transcript, and adaptive branches can change the bank. The exact general adaptive lower bound remains open in this note. The five-label/two-error claim should be read from the recursion with an explicit depth-9 test. The fixed budgets and one-error adaptive budget are exact.

```js
function exact(n,e,depth){
 const Q=[];for(let i=1;i<=n;i++){Q.push([i]);for(let j=1;j<i;j++)Q.push([j,i]);}
 const M=new Map(),END=(1<<Q.length)-1;
 function win(mask,z,t){
  const live=z.map((k,i)=>k<=e?i:-1).filter(i=>i!==-1);
  if(live.length<=1)return true;if(!t)return false;
  const key=mask+','+t+','+z.join('');if(M.has(key))return M.get(key);
  const qleft=END^mask;
  for(let i=0;i<live.length;i++)for(let j=0;j<i;j++){
   const [a,b]=[live[i],live[j]];let c=0;
   for(let u=qleft;u;u&=u-1){const k=31-Math.clz32(u&-u);if(Q[k].includes(a)||Q[k].includes(b))c++;}
   if(Math.min(t,c)<=2*e-z[a]-z[b]){M.set(key,false);return false;}
  }
  const cand=[];for(let u=qleft;u;u&=u-1){const k=31-Math.clz32(u&-u),q=Q[k];const score=q.reduce((s,j)=>s+(z[j]<=e?e+1-z[j]:0),0);cand.push([k,score]);}
  cand.sort((a,b)=>b[1]-a[1]);
  for(const [k] of cand){
    const q=Q[k], mask2=mask|(1<<k), answers=[0,...q,-1];
    const tests=answers.map(ans=>z.map((c,i)=>Math.min(e+1,c+(ans===(q.includes(i)?i:0)?0:1)))).sort((x,y)=>y.filter(t=>t<=e).length-x.filter(t=>t<=e).length);
    if(tests.every(x=>win(mask2,x,t-1))){M.set(key,true);return true;}
  }
  M.set(key,false);return false;
 }
 const yes=win(0,Array(n+1).fill(0),depth);return {yes,states:M.size};
}
const r=exact(5,2,10);if(!r.yes||exact(5,2,9).yes)throw Error('five-label special case');
```
