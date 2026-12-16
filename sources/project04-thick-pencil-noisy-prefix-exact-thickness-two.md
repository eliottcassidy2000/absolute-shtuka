# Thick-pencil noise: exact one-lie budget at thickness two

**PROVED in the genus-three prefix model.** The [clean thick-pencil probe](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ee088095fa5bfdf1b384e5d1777a9fba9f54582/sources/project04-genus3-thick-pencil-probe-exact-budgets.md) reads the longest common prefix with a named test leaf. There are M eligible root branches, b=q² children per further level, and one blind class returning zero. A wrong report can be any valid length, and a flagged erasure is a known missing report. Treat repeated measurements of a given pencil as distinct physical reads only in the repeat-allowed model.

At thickness two with one wrong report, the exact adaptive budget **with rereads** is
```
max( M + 2b - 2,  2M + max(1,b - 2) ).
```
For the Fermat quartic over F_13 (M=151, b=169), this is **487 reads**, or **488** with one additional flagged erasure. If rereading any pencil is forbidden, one wrong report is uncorrectable even with full feedback.

## Adaptive upper bound at thickness two

Write the truthful reply from a probe as 0 (outside its root), 1 (different leaf in its root), or 2 (exact leaf). For a known set of c possible leaves and at most one lie, binary equality queries take at most 2c−1 reads: test the first c−1 leaves twice, and if the readings conflict, a third resolves it and spends the lie. The last leaf is inferred. If c=1 no read is required.

First pass: query one fixed leaf per root until the first positive.

* Repeat a positive probe. Two 2s finish; two 1s prove that the root is right and its queried leaf is wrong, leaving b−1 candidates with at most one lie. This costs at most M+2b−2 in total.
* If the two positives disagree, the lie is spent and the root is known. Finish by uncorrupted equality search on b leaves. If the second answer instead is zero, a third probe at a different leaf decides root membership without error. For a confirmed root at most b−2 further binary tests are needed; if it is absent, all earlier zeros are now trusted and one resumes a clean search on the untested roots. These cases use at most M+b reads.

If the first pass is all zeros, repeat those probes in a second pass. If all are zero again the target is blind. At the first positive of the second pass, the only possibilities are blind with the new false positive, or the indicated root with its first-pass positive hidden by the lie. In both cases the lie is spent. A positive 2 leaves one candidate leaf; a positive 1 leaves b−1. One fresh candidate probe tests blind and can eliminate a leaf at the same time. This costs at most 2M+max(1,b−2).

## Matching lower bounds

For M+2b−2, answer zero until the first query in the last previously untouched root. The blind class makes every root necessary. Answer 1 there after at least M reads. There are c=b−1 fresh clean leaf candidates in that root, and the tested leaf z is still possible with its lie spent (its true answer was 2).

In this state at least 2c additional probes are necessary. Follow the baseline transcript of 1 in this root and 0 elsewhere. If z is never queried, it stays possible and each clean leaf must be tested twice. If z is queried, a putative shorter baseline path of length <=2c−1 must test z exactly once, test c−1 clean leaves exactly twice each, and leave one clean leaf untouched. Flip the last baseline response from 1 to 2. If it was a test of z, z and the untouched leaf both survive; if it was a clean leaf's second test, that leaf and the untouched leaf both survive. Thus no such short tree works.

For 2M+max(1,b−2), follow the all-zero transcript until the last root to be queried a second time. Twice per root is necessary to separate blind from a hidden positive, so this is at least read 2M. Change that reply to 1. There are now b−1 possible true leaves from that root (their first positive was erased by a lie), as well as blind (this 1 was its lie); all these hypotheses have spent their lie. The remaining equality search costs at least b−2, and blind versus a nonblind candidate costs at least one test. This proves both bounds. With repeats allowed, each flagged erasure adds exactly one to the adaptive minimax cost: retry its probe for the upper bound; erase the first reads for the lower bound.

## Fixed banks and the no-reread boundary at all thicknesses

Let delta=e+2t+1 for e flagged erasures and t wrong reports, and allow repeats. At thickness N>=2 the exact fixed cost is
```
M b^(N-2) * [ b ceil(delta/2) - (delta mod 2) ].
```
At N=1 it is M*delta. Sibling leaves differ only on tests of those two leaves; hence their two multiplicities must sum to at least delta. For one sibling group the minimum total is b ceil(delta/2), except for a saving of one when delta is odd (use one floor and all other ceilings). To check the minimum, if the smallest count is x<delta/2, all other counts are at least delta−x, so the total decreases as x increases up to floor(delta/2); otherwise all counts are at least ceil(delta/2). Between different sibling groups every read in either own group separates the pair, and blind differs on the entire own root, so no other constraints are stronger. At thickness two over F_13 this gives **50,887** fixed reads for one wrong report.

Without rereads, one lie is uncorrectable even adaptively: select two deepest siblings and give their common report everywhere else, then give one sibling's answer on its own probe and the other's answer on the other probe, choosing opposite candidates on the two differing coordinates. Equivalently give 1 at both separating probes relative to their common parent: each hypothesis attributes just its own exact-match coordinate to a lie. At thickness one use the blind class and any single leaf instead, indistinguishable after lying on that one query. Two flagged erasures can likewise erase the two separating probes.

A single flagged erasure **without** rereading at N>=2 does work: the fixed cost is the number of leaves; the adaptive cost is the clean adaptive cost plus one. In the clean strategy always probe a previously untested candidate child. No such child's subtree contains a prior nonerased probe: the prefix answer either excludes that child or moves into it while excluding the probe's next child. If a probe is erased and the candidate child contains multiple leaves, use a fresh leaf in that child. If the child is a single leaf, hold it in reserve as the last inference instead of testing it again. This is one additional read in the usual per-level counts. Erasing the very first probe gives the matching lower bound even if repeats were allowed. At thickness one without rereading, an erased leaf probe is indistinguishable from blind. The F_13 thickness-two flagged-only costs are **25,519 fixed and 319 adaptive**.

This separates preserving the chosen leaf under a missing observation from rereading the same physical pencil, an instance of the [noisy-trace atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces). No arithmetic fault model in the original Lean source is assumed.

## Small-board replay

The following state search enumerates both zero-lie and spent-lie candidate sets, and directly verifies small thickness-two counts.

```js
function game(M,b,d,withErasure=false,noRep=false){
 const N=M*b**(d-1),blind=N,lim=(1<<(N+1))-1;
 if(N>20)throw Error("small boards only");
 const ans=(u,v)=>{if(u===N)return 0;let l=0;for(let P=b**(d-1);P>=1;P/=b){if(Math.floor(u/P)!==Math.floor(v/P))break;l++;}return l;};
 const H=Array.from({length:N},(_,v)=>Array.from({length:d+1},(_,r)=> {
  let S=0;for(let u=0;u<=N;u++)if(ans(u,v)===r)S|=1<<u;return S;
 }));
 let calls=0;
 for(let k=0;k<=40;k++){
  let memo=new Map;
  const ok=(x,y,t,U,E)=>{
   calls++;const s=x|y;if(!(s&(s-1)))return true;if(!t)return false;
   const ky=[x,y,t,U,E].join(',');if(memo.has(ky))return memo.get(ky);
   for(let v=0;v<N;v++){if(U>>v&1)continue;let out=U|(noRep?1<<v:0);
    if(E&&!ok(x,y,t-1,out,false))continue;
    if(H[v].every(z=>ok(x&z,((y&z)|(withErasure?0:x&~z)),t-1,out,E))){memo.set(ky,true);return true;}
   }
   memo.set(ky,false);return false;
  };
  if(ok(lim,0,k,0,withErasure))return [k,calls];
 }
 return null;
}
for(let M=1;M<=4;M++)for(let b=2;b<=4;b++)if(M*b<=12){
 const u=Math.max(M+2*b-2,2*M+Math.max(1,b-2));
 if(game(M,b,2)[0]!==u||game(M,b,2,true,true)[0]!==M+b-1)throw Error([M,b]);
}
```
