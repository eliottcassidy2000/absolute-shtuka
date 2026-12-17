# Ten adaptive reads at the sharp degree cap for the 27-state Frobenius model

**Exact, finite:** At (p=1801,t=900), one arbitrary wrong count costs **10 adaptive reads**, versus [18 fixed reads](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2d5067704252bccbffd2b750b0dd0737c7b6d2d/sources/project11-binomial-frobenius-sharp-extension-read-budgets.md). Ten remains attainable with distinct extension degrees on each run, all at most **2250**. Neither a ninth read nor a smaller degree cap is possible. This decodes the binomial Frobenius cycle profile, not the terminal Witt witness.

## Rules and reduction

Write the shortest degree as L=2^a 3^b 5^c, with a,b,c independently in {0,1,2}. The normalized answer to degree n is the membership bit of the anchored box with upper corner `min(2,v_q(n))` for q=2,3,5. A correct count has one of two known values. Any malformed count may be normalized to 0; flipping the bit remains an admissible adversarial count, so the binary minimax value is exact.

Use disjoint masks A and B for candidates consistent with exactly zero and exactly one wrong reply. For a box Q the yes child is `(A∩Q,(B∩Q)∪(A\Q))`; the no child uses the complement. A union of size at most one wins. Otherwise test every one of the 27 boxes and require both children to win. With d calls left the weight bound is `(d+1)|A|+|B|≤2^d`: a zero-error candidate has d+1 possible future transcripts (no error or any one error position), and a one-error candidate has one. Early leaves can be padded for this bound. In fact eight already fails at the root split: its first box would have to contain 13 or 14 states, which no box does. The full memoized recursion below excludes nine even without a cap or distinctness. For ten it picks first corner (2,1,1), i.e. degree 60.

## Simultaneously attaining the distinct degree cap

For each corner list the positive degrees at most 2250 that induce it, increasing. Whenever the strategy uses a corner yet again on the current branch, take the next degree on its list. The replay checks every branch: all 231 terminal histories identify one profile, every profile is reached, no actual degree repeats on a branch and the maxima are 10 reads and degree 2250. At every leaf a separate check compares the full transcript directly against divisibility for all 27 profiles.

The cap lower bound does not need a search. For the pair L=450 and 900, distinguishing degrees are the odd multiples of 450. Answer identically on nonseparating reads, and answer the first separator as for 450 and the second as for 900. Both candidates are still consistent with at most one fault. Thus along that history the observer must use a third distinct separator, at least 2250. More generally this proves the cap lower bound in the [distinct-degree fixed theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a557a490a550419d425d43bcf513c97186f18ed/sources/project11-distinct-extension-degree-fault-cutoff.md) for adaptive strategies too: each critical top edge needs m=2e+f+1 distinct separators, by spending up to f erasures and then assigning the first 2e separating replies alternately to the two profiles. A fixed bank already attains that cap, though not necessarily the adaptive query count.

## Executable replay (JavaScript)

```js
const states=Array.from({length:27},(_,i)=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
const boxes=states.map(q=>states.reduce((m,v,i)=>v.every((a,j)=>a<=q[j])?m|(1<<i):m,0)), U=(1<<27)-1;
function pop(x){x-= (x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
const memo=new Map;
function solve(a,b,d){
 if(pop(a|b)<=1)return 27;
 if(d===0||pop(a)*(d+1)+pop(b)>2**d)return -1;
 let key=a+2**27*b+':'+d; if(memo.has(key))return memo.get(key);
 let C=boxes.map((q,i)=>[a&q,(b&q)|(a&~q),a&~q,(b&~q)|(a&q),i]).filter(([c,e,f,g])=>pop(c)*d+pop(e)<=2**(d-1)&&pop(f)*d+pop(g)<=2**(d-1));
 C.sort((x,y)=>Math.abs(pop(x[0])*d+pop(x[1])-pop(x[2])*d-pop(x[3]))-Math.abs(pop(y[0])*d+pop(y[1])-pop(y[2])*d-pop(y[3]))||x[4]-y[4]);
 for(const [c,e,f,g,i] of C){if(solve(c,e,d-1)>=0&&solve(f,g,d-1)>=0){memo.set(key,i);return i;}}
 memo.set(key,-1);return -1;
}
// Lower bound: even when degrees can repeat and the cap is unlimited.
if(solve(U,0,9)!==-1) throw Error("nine unexpectedly succeeds");
memo.clear();
if(solve(U,0,10)!==14) throw Error("unexpected first query");
const available=states.map(q=>Array.from({length:2250},(_,i)=>i+1).filter(n=>
 q.every((v,j)=>{const p=[2,3,5][j]; return n%p**v===0&&(v===2||n%p**(v+1)!==0)})));
const used=Array(27).fill(0), cover=Array(27).fill(0);
let leaves=0, worst=0, maxDegree=0, nonempty=0;
function replay(a,b,d,history){
 if(pop(a|b)<=1){
  leaves++; worst=Math.max(worst,history.length);
  for(let i=0;i<27;i++){
   const L=states[i].reduce((m,v,j)=>m*[2,3,5][j]**v,1);
   const errors=history.filter(([n,ans])=>Number(n%L===0)!==ans).length;
   if((errors<=1)!==Boolean((a|b)&(1<<i))) throw Error("misdecoded history");
   if(errors<=1)cover[i]++;
  }
  if(a|b)nonempty++;
  return;
 }
 const i=solve(a,b,d);if(i<0)throw Error("failed strategy");
 const n=available[i][used[i]++];if(!n||history.some(([u])=>u===n))throw Error("bad degree");
 maxDegree=Math.max(maxDegree,n);
 const q=boxes[i];
 replay(a&q,(b&q)|(a&~q),d-1,history.concat([[n,1]]));
 replay(a&~q,(b&~q)|(a&q),d-1,history.concat([[n,0]]));
 used[i]--;
}
replay(U,0,10,[]);
if(leaves!==231||worst!==10||maxDegree!==2250||cover.some(x=>!x))throw Error("bad replay");
console.log({leaves, nonempty, worst, maxDegree});
```
