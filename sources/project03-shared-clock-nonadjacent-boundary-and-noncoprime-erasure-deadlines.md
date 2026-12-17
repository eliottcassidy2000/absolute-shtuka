# Shared erasure clocks: the equality boundary and noncoprime ranks

Work in the [physical shared clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md): time t reports the two residue classes of t, or both are flagged erased. Times are distinct and may be queried out of order. For ranks A>B put g=gcd(A,B), a=A/g, b=B/g, and s=a−b+1. Write the erasure budget h=qs+r, 0≤r<s. Suppose
```
b≥s+1, q≥1, q≥r, and H₀=qab+rb≥a(h+1)−1.
```
Then **the sharp deadline at the optimal A+h reads is gH₀+g−1**. Divisor ranks can be added to the two named ranks. This covers the critical equality q=r that the [nonadjacent coprime calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3ed61ccb2cb17b80ac707a48006f5687c6147c4/sources/project03-two-coprime-ranks-multiple-period-erasure-height.md) left open, as well as g>1. For instance ranks 7 and 5 with four erasures need 11 reads by time **40**, and with eight erasures need 15 by time **80**. Doubling the ranks to 14 and 10 at four erasures gives 18 reads by time **81**, not 80.

## Lower bound: spend the erasures in one component

At optimal query count any successful query must cover a new residue modulo A. Otherwise an adversary can spend its remaining erasures and force more than A+h reads. Wrong answers are not needed. The two-shore CRT graph splits into g components according to t mod g. Within component z its physical times are z+gτ, and the edge coordinates in τ are modulo a and b. Before time gH₀+g−1 the component z=g−1 has reduced deadline below H₀. Let the adversary allow all queries outside this component and its first b−1 successes inside. At least one of its right residues remains unseen, with at most s usable left rows in the component. Before H₀ any r+1 extra edges in the same right column cannot yet appear: the extra CRT prefix has not reached rb. The s usable cells have at most qs+r=h physical times in the unseen column. Erase them all if queried, answering success elsewhere. This leaves a target-changing invisible class. The argument in particular gives the lower bound even if other ranks are imposed.

## Upper bound: the last two columns matter when q=r

It suffices to give a strategy for one coprime component with its entire reduced interval 0,…,H₀ and budget h, since all components together use A successes and at most h actual erasures. There are q slots in every cell. The extra prefix t=0,…,rb of the next CRT period adds r+1 slots in right column zero, on distinct rows because a,b are coprime and r<a. Reserve these r+1 rows. Process right columns one by one, using only left rows still without a success. Always try nonreserved rows before using any reserved row. Retire a row only after a success.

Before the last right column there are at least s+1 open rows, hence at least one nonreserved row. A reserved row being retired in such a column certifies at least q erasures in that column from a nonreserved row. These charges are disjoint across retirements. If q>r, every nonfinal right column has at least q(s+1)>h fresh slots. If q=r>0, the same is true until only two right columns remain; then q(s+1)=h.

For that equality case, preselect a nonzero penultimate column c whose enhanced row c is not reserved. It exists: the extra prefix includes times 1,…,b−1, and b−1>r. Keep that row unused on the clean path until column c, as well as reserving the enhanced rows for column zero. There are at least two open nonreserved rows at each of the earlier clean choices. When reaching column c, if any erasure has already occurred its ordinary slots suffice. Otherwise its one preselected enhanced cell supplies the extra slot beyond h. This is why saving only column zero is not enough to justify the equality case.

At the final column zero there are s open rows. If j reserved rows were retired during the prefix, its untouched capacity is at least qs+r+1−j=h+1−j; by the distinct prefix charges the remaining erasure budget is at most h−qj. Thus a success is forced. The open rows after that can be filled anywhere. Every row had at least h+1 physical slots by H₀≥a(h+1)−1; all its previously used slots were erased, and all those erasures count against the same global allowance. Filling thus succeeds with no duplicated time and no extra successful read. This proves attainability of both bounds.

The adjacent all-erasure [result of Hadamard](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7fc93cf258632783787ad8be4796a3910d11130e/sources/project03-adjacent-rank-arbitrary-erasure-sharp-height.md) is recovered in these hypotheses. The argument does not treat q<r, narrow components with too few slots, chronological access, or additional unrelated ranks. Its only analogy to the actual span-116 erasure guards is that a named degree constraint can dominate a global budget; prime-divisor banks are not these freely queried CRT edges.

Three archive draws: the [October knight-torus blocking calculation](https://github.com/eliottcassidy2000/math/blob/c76dac97681b4ec10300978fff056ac21f246f31/05-knowledge/hypotheses/HYP-9211-knight-torus-blocking-number-is-seven-by-stars-only.md) motivates a local degree certificate but has no adaptive read interpretation; the [March cycle-nullspace experiment](https://github.com/eliottcassidy2000/math/blob/e29aac28b829cb595c4b09929b69006dd76be8e0/04-computation/P_constraint_analysis.py) distinguishes a total census from what remains invisible, prompting the missing-class adversary; the [March cubic-graph carrier analogy](https://github.com/eliottcassidy2000/math/blob/1e11f50c5c6ae8ec924da13c50053dddac44a6b4/05-knowledge/results/graphs_as_numbers_s116k.out) supplies a test for decomposition by a shared factor, but the component split here is proved by congruences alone. The atlas’s joint-switch and exact/noisy distinction keeps the available physical edge separate from its residue label.

## Finite scheduler replay

The proof above supplies the lower bound; this tests the construction. It exhausts erased-query placements on the small boards and samples schedules on larger boards (30,105 trials total).
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function play(a,b,h,erase){
 const s=a-b+1,q=Math.floor(h/s),r=h%s,H=q*a*b+r*b;
 if(gcd(a,b)!==1||q<1||q<r||H<a*(h+1)-1)throw Error("hypotheses");
 const reserve=new Set(Array.from({length:r+1},(_,i)=>i*b%a));
 const c=q===r?Array.from({length:b-1},(_,i)=>i+1).find(x=>!reserve.has(x)):null;
 if(q===r&&c===undefined)throw Error("pivot");
 const cols=Array.from({length:b-1},(_,i)=>i+1).filter(x=>x!==c);
 if(c!==null)cols.push(c);
 const used=new Set(),closed=new Set(),seen=new Set();
 let spent=0,reads=0;
 function read(t){
  if(used.has(t)||closed.has(t%a)||t>H)throw Error("condition");
  used.add(t);reads++;
  if(erase(reads,t,spent)){if(++spent>h)throw Error("erasure budget");return false}
  closed.add(t%a);seen.add(t%b);return true;
 }
 function aim(j,protectPivot){
  let rows=Array.from({length:a},(_,i)=>i).filter(i=>!closed.has(i));
  const priority=x=>(reserve.has(x)?2:0)+(protectPivot&&x===c?1:0);
  rows.sort((x,y)=>priority(x)-priority(y)||x-y);
  for(const x of rows)for(let t=j;t<=H;t+=b)if(t%a===x&&read(t))return;
  throw Error("missed column");
 }
 for(const j of cols)aim(j,j!==c&&spent===0);
 aim(0,false);
 for(let x=0;x<a;x++)if(!closed.has(x)){
  for(let t=x;t<=H&&!closed.has(x);t+=a)if(!used.has(t))read(t);
  if(!closed.has(x))throw Error("missed row");
 }
 if(closed.size!==a||seen.size!==b||reads!==a+spent)throw Error("not optimal");
 return reads;
}
let count=0;
for(const [a,b,h] of [[4,3,2],[4,3,3],[5,3,3],[5,4,5],[7,5,4],[7,5,8],[9,7,10],[9,7,13],[13,9,14],[13,9,28]]){
 const s=a-b+1,q=Math.floor(h/s),r=h%s;
 if(q<r||q*a*b+r*b<a*(h+1)-1)continue;
 if(a+h<=15){
  for(let z=0;z<(1<<(a+h));z++){
   let n=0;for(let x=z;x;x&=x-1)n++;
   if(n>h)continue;
   play(a,b,h,(j)=>!!(z&(1<<(j-1))));count++;
  }
 } else {
  let z=230;
  for(let i=0;i<2000;i++){
   play(a,b,h,(j,t,e)=>{z=(z*48271)%2147483647;return e<h&&z%3===0});count++;
  }
 }
}
console.log(count);
```
