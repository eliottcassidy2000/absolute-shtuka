# Erasure-location feedback saves a projective sign read in ranks five and seven

For a known rational base and binary sign sheet u∈F₂^r, label x reports u·x+c, where c is the unknown common sign. Labels may not be reread. There is at most one wrong read and at most one flagged erasure. The [fixed-bank minima](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c76a3bfb47b9e380871ff91a6917a55ec212752/sources/project04-binary-projective-four-distance-large-rank.md#the-remaining-sign-ranks) are 12 and 14 at ranks five and seven. **With feedback the sharp budgets are 11 and 13**, respectively. In fact the successful strategies use only the location of the flagged erasure, not the values of any reported bits.

## Construction

Read the named core below. There are two further reads. If the core has no erasure, read the standard pair. Either member of that pair suffices after the intact core (so a flagged erasure here does not matter). If the core did have an erasure, use the pair in its row instead. The repair pair omits even the erased core label, so no label is reread. Each available bank contains a full distance-three affine evaluation code on its reported coordinates. Nearest-word decoding corrects the one wrong bit. If no erasure occurs, either standard extension is enough.

```js
const banks=[
 {r:5,core:[0,1,2,4,8,16,3,12,21],standard:[26,27],
  repair:[[5,26],[5,26],[10,19],[5,26],[10,25],[18,24],[11,18],[14,24],[22,25]]},
 {r:7,core:[43,77,1,126,2,4,8,16,32,64,0],standard:[23,31],
  repair:[[23,47],[23,79],[7,17],[23,114],[6,26],[6,28],[14,23],[17,22],[23,37],[23,67],[6,17]]}
];
const parity=x=>{let b=0;while(x){x&=x-1;b^=1;}return b;};
function distance(r,S){
 let d=S.length;
 for(let u=1;u<1<<r;u++){
  const w=S.reduce((s,x)=>s+parity(u&x),0);
  d=Math.min(d,w,S.length-w);
 }
 return d;
}
for(const {r,core,standard,repair} of banks){
 if(new Set(core).size!==core.length)throw Error('core');
 for(const p of [standard,...repair]){
  if(p[0]===p[1]||p.some(x=>core.includes(x)))throw Error('reread');
 }
 for(const x of standard)if(distance(r,[...core,x])<3)throw Error('late erasure');
 core.forEach((_,i)=>{
  const S=[...core.filter((_,j)=>j!==i),...repair[i]];
  if(distance(r,S)<3)throw Error([r,i]);
 });
}
```

The rank-seven core can be found by taking the length-12 binary code whose parity-check columns are the twelve vectors outside a 2-space in F₂⁴, taking a generator basis with the all-ones word first, and puncturing a coordinate. Enumerating completion labels finds the displayed repair table. The rank-five table can be found directly in the affine label cube. The replay checks all nonzero sheet differences and both possible differences of the nuisance sign; when only the nuisance sign changes the words are complementary.

## Lower bound including full feedback

The adversary erases the very first query, leaving n binary reads. For one fixed pair (u,c), there are exactly n+1 distinct transcripts consisting of a truthful run or a run with its sole wrong bit at one of the n positions. A strategy that might stop early can be padded with unused labels to its worst-case length. If two sheets differ, their transcripts must be disjoint. Even if the sheet is the same, the two possible values of c are complementary on every query along a shared transcript; for n≥3 there cannot be a common transcript within one error of both. Hence 2^(r+1)(n+1)≤2^n. It first holds at n=10 for r=5 and n=12 for r=7. Adding the erased query gives 11 and 13. The count applies even when labels are chosen using the signs of prior replies, since on any fixed transcript all those labels are determined.

For **erasure-location-only** feedback there is also the bound B₃+1, where B₃ is the fixed one-wrong budget: after an initial erasure every remaining label is fixed. It explains why this restricted kind of feedback does not improve the fixed distance-four prices at ranks eight and nine: the [fixed distance-three fee is already 14 and 15](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c21ff3d3917d881a5c158c4de8383188dd12c69b/sources/project04-binary-projective-sharp-one-error-label-budget.md). This does not exclude strategies that branch on reported signs at those ranks.

The [Collatz Pell one-lie note](https://github.com/eliottcassidy2000/math/blob/4b7960ec5b13ed2c38f1be8e7f682a1c62854781/research/collatz-pell-37643-digit-one-lie-distinct-prime-budget.md) likewise separates fixed-vector ambiguity from an adaptive fresh-label argument, but there is no equivalence between its prime residue reports and these sign bits. The [Davydov–Tombak cap analysis](https://www.mathnet.ru/eng/ppi669) underlies the fixed distance-four comparison, not the adaptive repair proof here. This is a finite known-base model, not an arithmetic calibration or a global shtuka.
