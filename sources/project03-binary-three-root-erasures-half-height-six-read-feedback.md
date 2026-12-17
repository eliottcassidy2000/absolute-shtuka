# Binary three-root feedback need not pay eight time slots per erasure

For one wrong reply and h≥1 flagged erasures, the [six-plus-h adaptive optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee3369678764bcbff3ca569fc5c4092121192afd/sources/project03-binary-three-root-adaptive-six-with-one-error.md) can always be realized by **physical time 4h+4**, with no long exact repeats. This halves the leading coefficient of the [8h+6 retry bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8773c0ec716b7ea3bb3136730a1fc43044beb5b0/sources/project03-binary-three-root-adaptive-sharp-physical-height.md). At h=1,2,3 the new times **8,12,16 are exact** at the optimal read count, by the hard triple (1,3,5) and exact finite decision replay. Sharpness for arbitrary h is not claimed.

## The comparison survives arbitrary first arrivals

Read one nonerased sample from each class 0,1,2,3 mod 4, using the smallest unused time within its class. The four row vectors in the recurrence chart have a single relation with unit coefficients (any three form a basis modulo two; the fourth has all coefficients one in that basis). A nonzero relation discrepancy δ spends the one wrong reply and produces at most four corrected candidates. Each candidate changes only the corresponding report by δ times a unit. A zero discrepancy recovers directly as before.

In the recurrence algebra modulo 4,
```
X^4 = 1 + 2(X²−1),   X^8=1.
```
This follows from c₁≡1 and c₀+c₂≡0 mod 4 for the odd roots. Hence a new time of class r whose lift mod 8 differs from its first report has row congruent to minus that first row plus twice the first row of class r+2. In the unit relation, the four competing corrections therefore have the following coefficients after dividing by δ: odd for candidate r, 2 mod 4 for candidate r+2, and 0 mod 4 for the other two. Corrections remain exact in the true recurrence chart; the modulo-4 calculation only certifies distinct predictions.

If δ is not of order two, this refinement separates the first two candidates and leaves at most the opposite-parity pair. A new read in either class of that pair resolves it, since the corresponding recurrence row compares them by a unit times δ. If δ has order two, **any** new time in class r isolates candidate r; no lift constraint is needed. Among the other three candidates, the two of parity opposite to r have the same coefficient target. Indeed their difference normalized by δ has equal entries in the original initial time 0 and time 2 modulo two, and the scaled initial inverse has `Z_0=Z_2,Z_1=0` there. This is the same Lagrange numerator cancellation despite changing the first representatives. Thus a read in class r+2 alone decides the target.

## Never exceed time 4h+4

In times 0,…,4h+4, class 0 has h+2 slots and the other classes have h+1 each. After the four first successes let f_j be the number of erasures in class j and f=sum f_j.

* If δ is not of order two, there are at least `ceil((4h+1−f)/2)` fresh opposite-lift slots among all classes, because the remaining slots in each class alternate mod 8 and start opposite to its first success. This exceeds h−f for h≥1, so probing such slots until one survives is safe. The final choice can use either opposite-parity class; these two initially have at least 2h−f available slots combined. Erasures during refinement reduce both the future budget and any affected availability by the same amount. The successful refinement is outside those two classes, so a deciding reply is guaranteed.
* If δ has order two, try class 2 until success, then class 0 to decide. The latter always has more available slots than remaining erasures. If class 2 is exhausted without success, all h erasures have already occurred in that class (it had h slots beyond its original success). Switch to class 1 and then 3, which both retain a fresh slot.

This spends four successful initial samples and at most two further successful samples. Every flag costs one read, and no query goes above the claimed horizon. For h=0 retain the sharper 0,…,6 bank.

## Exact physical lower check at h=1,2,3

For (1,3,5) at target one bit, the 256 image words repeat modulo four at the clean precision 16. A horizon of 4h+3 has exactly h+1 usable times in each class. The recursive checker below tries every next class with remaining capacity, and both an erasure (if legal) and every possible reply after that choice. The clean target partitions its surviving words. The first nonerased reply can be normalized to zero if it occurs on the first query: translating all words by a constant coefficient preserves both the target-equivalence relations and any later fault budget. The erasure branch is still tested unrestricted. Scaling gives the same lower bound at every higher target precision.

```js
const A0=new Map();
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
 const y=[a+b+c,a+3*b+5*c,a+9*b+25*c,a+27*b+125*c].map(x=>x%16);
 A0.set(y.join(),{y,t:a%2+2*(b%2)+4*(c%2)});
}
const A=[...A0.values()],bit=i=>1n<<BigInt(i),ALL=bit(A.length)-1n;
const Q=Array.from({length:4},(_,j)=>Array.from({length:16},(_,r)=>A.reduce((m,a,i)=>a.y[j]===r?m|bit(i):m,0n)));
const C=Array.from({length:8},(_,r)=>A.reduce((m,a,i)=>a.t===r?m|bit(i):m,0n));
for(let h=1;h<=3;h++){
 const memo=new Map();
 function f(a,b,L,T,E){
  const s=a|b;if(C.some(c=>(s&c)===s))return true;if(!L)return false;
  const key=[L,a,b,T.join(","),E].join(":");
  if(memo.has(key))return memo.get(key);
  for(let j=0;j<4;j++)if(T[j]){
   const R=T.slice();R[j]--;
   if(E&&!f(a,b,L-1,R,E-1))continue;
   if(Q[j].every(u=>f(a&u,(b&u)|(a&~u),L-1,R,E))){memo.set(key,true);return true;}
  }
  memo.set(key,false);return false;
 }
 const T=[h,h+1,h+1,h+1];
 // The equal initial capacities allow the first class to be shifted to zero.
 const u=Q[0][0];
 if(f(ALL,0n,h+5,T,h-1)&&f(u,ALL&~u,h+5,T,h))throw Error(h);
}
```

The scheduler uses the [distinct physical erasure slots](https://github.com/eliottcassidy2000/math/blob/c98d89c5400df0a5f3da37d090561a7a1c788892/research/lonely-runner-sixteenth-physical-complements-exact-erasure-budget.md), [shared-clock time capacity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/55f7f907e93303c87b53231d227c7666d0b6e142/sources/project03-divisible-shared-clock-one-error-erasures-sharp-height.md), and [marked modulo-four inverse cancellation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md) separately. It pays for finer residue availability only when the discrepancy can see the extra digit.
