# Eight-cube three-hole faces: the exact mark surplus

Extend the [two-hole parity-face audit](split-witt-eight-shore-two-hole-completion-five-mark.md) by one removed center. Among the 2,604 normalized 13-center faces, exactly 2,184 complete to 16; their opposite-side hole sets contain at most three mutually compatible marked centers. The remaining 420 do not complete, and their hole sets have an exact compatible mark capacity of **four**. Therefore the exact mixed packing with six marks has **26 centers**. Beyond that frontier the simultaneous compatibility of both faces becomes material.

## Finite certificate

Translations and coordinate permutations again let us insist on centers 0 and 15. A 13-center face must contain a weight-four word after translating one center to zero: without it the weight-six complements are disjoint and there are too few words, while weight eight precludes weight six. Opposite-side holes are the odd words not adjacent to any selected even center. A mark set in those holes is locally legal iff its internal distances are at least four.

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const W=Array.from({length:256},(_,x)=>x).filter(x=>[4,6,8].includes(pop(x)));
const O=Array.from({length:256},(_,x)=>x).filter(x=>pop(x)%2);
function has(L,k){
  if(!k)return true;
  for(let i=0;i+k<=L.length;i++){
    const x=L[i];
    if(has(L.slice(i+1).filter(y=>pop(x^y)>=4),k-1))return true;
  }
  return false;
}
const stats={};
function walk(L,S){
  if(S.length===13){
    const U=W.filter(x=>S.every(y=>pop(x^y)>=4));
    const V=O.filter(x=>S.every(y=>pop(x^y)>1));
    const complete=has(U,3);
    const h=has(V,5)?5:has(V,4)?4:has(V,3)?3:0;
    const key=Number(complete)+':'+h;
    stats[key]=(stats[key]??0)+1;
    return;
  }
  for(let i=0;i+13-S.length<=L.length;i++){
    const x=L[i];
    walk(L.slice(i+1).filter(y=>pop(x^y)>=4),[...S,x]);
  }
}
walk(W.filter(x=>pop(x^15)>=4),[0,15]);
if(stats['1:3']!==2184 || stats['0:4']!==420 ||
   Object.values(stats).reduce((a,b)=>a+b,0)!==2604)throw Error(JSON.stringify(stats));
```

This labels exact sets, not isomorphism classes. A first noncompletable example is 0,15,51,60,85,90,102,150,153,165,195,232,255.

## Consequence for the mixed frontier

At least 27 centers forces one parity face to contain at least 14, hence it is completable by the earlier finite certificate. The [deficit rule with a completable face](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/split-witt-four-mark-frontier-and-near-perfect-isolation.md) then allows at most five marks. Deleting six opposite partners from the extended Hamming construction attains 26. At 26, a possible improvement over deficit-per-mark must use two noncompletable 13-center faces. Each can expose at most four marks on the other face. Thus seven and eight marks are the only new possibilities at that total; to resolve them one must keep the two hole sets coupled, not multiply the marginal mark capacities.
