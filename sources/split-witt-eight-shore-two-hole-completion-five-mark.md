# Two-hole completion in the eight-cube settles five marks

Every 14-point same-parity distance-four code in the eight-cube extends to a full 16-point same-parity code. This is an exact finite certificate, not an extrapolation to larger powers of two. Combining it with the [completion deficit rule](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/split-witt-four-mark-frontier-and-near-perfect-isolation.md) gives the exact five-mark mixed neighborhood frontier: **27 total centers**.

## Complete, symmetry-reduced replay

Translate a center to zero. Some other center has weight four: otherwise all remaining words have weight six or eight, and at most one of those can be present, since distinct weight-six words are at distance at most four and their two-element missing supports must be disjoint. More conservatively, there can be at most four weight-six words (disjoint complements), and a weight-eight word forbids every weight-six word. Either bound is far below 14. Permute the coordinates so a weight-four center is 15. The search below enumerates every 14-set containing 0 and 15, checking for a compatible pair of completion words. No numerical floating point is used.

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const W=Array.from({length:256},(_,x)=>x).filter(x=>[4,6,8].includes(pop(x)));
let total=0;
function walk(L,S){
  if(S.length===14){
    total++;
    const U=W.filter(x=>S.every(y=>pop(x^y)>=4));
    if(!U.some(x=>U.some(y=>pop(x^y)>=4)))throw Error(S);
    return;
  }
  for(let i=0;i+14-S.length<=L.length;i++){
    const x=L[i];
    walk(L.slice(i+1).filter(y=>pop(x^y)>=4),[...S,x]);
  }
}
walk(W.filter(x=>pop(x^15)>=4),[0,15]);
if(total!==546)throw Error(total);
```

The initial candidate list contains exactly the even nonzero words at distance at least four from both anchors. Every recursive list imposes the already selected distances and increasing order; the size check only prunes lists that are too short. The compatibility test checks distance from all chosen centers and between the two additions. Thus the 546 normalized labelled instances certify the assertion.

## The mixed frontier

A valid open-neighborhood packing has at most 16 centers on either parity face. If it had at least 28 centers in total, at least one parity face would have at least 14 centers. That face completes by the replay or by the [one-hole completion theorem](split-witt-one-hole-parity-face-rigidity.md). The combined deficit from 32 is at most four, so the completion deficit rule allows at most four marked centers. Conversely take a full extended Hamming face and an odd translate, remove five opposite partners and mark the resulting unmatched centers. This gives 27 centers with exactly five marks. The exact result is for eight independent shores in a full syndrome cube, not for arbitrary forbidden sets or the sixteen-cube.
