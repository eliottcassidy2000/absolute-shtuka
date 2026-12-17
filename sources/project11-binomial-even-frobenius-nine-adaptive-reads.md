# The alternating Frobenius promise saves one read and halves the degree cap

At p=1801, t=900 and with one arbitrary wrong root count, knowing the binomial wing has **even local permutation** cuts the exact adaptive read budget from ten to **nine** and the sharp distinct-degree cap from 2250 to **1125**. The bounds are simultaneously attained. The promise holds for the alternating Galois global construction in [the binomial-wing criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40c3ef832607d273c192534db6a3deb2523186bb/sources/project11-binomial-wing-alternating-frobenius-complete-criterion.md). This is still the binomial model, not the terminal Witt witness.

Here p≡1 mod 900, so Frobenius is a translation on 900 labels. At shortest degree L, it consists of 900/L cycles of length L and has sign (−1)^(900−900/L). Thus it is even precisely when L has 2-adic valuation 0 or 1. The promise leaves the product of chains 2×3×3. In the [two-mask minimax](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba15d055cc5db5d1a6fd7f71fa8114a13d16cf6a/sources/project11-binomial-frobenius-ten-adaptive-reads-at-sharp-degree-cap.md), restricting only the initial candidate set proves eight impossible even at unbounded degree. The nine-read strategy starts at degree 225 and assigns increasing unused physical degrees realizing each box. It is checked over 140 terminal histories, comparing all transcript bits with actual divisibility for each admissible L.

For the cap lower bound, L=225 and L=450 are both even-permutation profiles. Only odd multiples of 225 distinguish them. Three distinct separators are necessary on their common adversarial history (as in [the earlier six-class adaptive cap proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/79699c8aaf5e868deb7e80c07be8ebff920d089c/sources/project11-binomial-frobenius-noisy-extension-degree-budget.md)), and the third is 1125. The executable strategy below reaches that bound.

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
const E=states.reduce((m,v,i)=>v[0]<2?m|(1<<i):m,0);
if(solve(E,0,8)!==-1) throw Error("nine unexpectedly succeeds");
memo.clear();
if(solve(E,0,9)!==24) throw Error("unexpected first query");
const available=states.map(q=>Array.from({length:1125},(_,i)=>i+1).filter(n=>
 q.every((v,j)=>{const p=[2,3,5][j]; return n%p**v===0&&(v===2||n%p**(v+1)!==0)})));
const used=Array(27).fill(0), cover=Array(27).fill(0);
let leaves=0, worst=0, maxDegree=0, nonempty=0;
function replay(a,b,d,history){
 if(pop(a|b)<=1){
  leaves++; worst=Math.max(worst,history.length);
  for(let i=0;i<27;i++){
   const L=states[i].reduce((m,v,j)=>m*[2,3,5][j]**v,1);
   const errors=history.filter(([n,ans])=>Number(n%L===0)!==ans).length;
   if((errors<=1&&states[i][0]<2)!==Boolean((a|b)&(1<<i))) throw Error("misdecoded history");
   if(errors<=1&&states[i][0]<2)cover[i]++;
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
replay(E,0,9,[]);
if(leaves!==140||worst!==9||maxDegree!==1125||cover.some((x,i)=>states[i][0]<2&&!x))throw Error("bad replay");
console.log({leaves, nonempty, worst, maxDegree});
```
