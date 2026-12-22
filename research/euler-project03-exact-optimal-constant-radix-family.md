# Eleven constant-radix companion matrices at the sharp seven-cycle budget

[Shannon's minimal prime and root budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63b303aaec3666a28289b703d51666ac1c0c0310/research/shannon-project03-exact-disjoint-seven-cycle-third-depth-minimum.md) and the alternate radix in [the seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1797914477027679) leave a finite rigidity question: how many common radices can realize the same two optima? In the ansatz with six rows b e_i−e_(i+1) and one row c, positive determinant P³, the answer is exactly **eleven**, each with a unique last row. This classifies companion matrices with the displayed orientation and row order, not all minimal cycle configurations.

Set P=182059122744415104337, B=3373232152, L=B−6b. The last row must obey separate signed budgets sum(c_i positive)≤L and sum(−c_i negative)≤L. Its weighted sum Σc_i b^i=P³ is at most b^6 L. Over positive b the function b^6(B−6b) increases up to B/7 and decreases thereafter (differentiate), so exact boundary comparisons give 481885873≤b≤481894742, an 8,870-base range. In the range b>1 and L<2b. At a nonterminal carry v, the digit must be congruent to v mod b. At most four representatives in [−L,L] need checking, including r−2b, where 0≤r<b. Carry to (v−digit)/b, discarding either overspent signed budget. At level six, the digit is the last carry and is checked against both remaining sign budgets. The unit six-minor guarantees the advertised Smith channel. No primality or root search is involved in this step.

```js
const P=182059122744415104337n, N=P**3n, B=3373232152n;
const lo=481885873n, hi=481894742n;
const cap=b=>b**6n*(B-6n*b);
if(cap(lo-1n)>=N||cap(lo)<N||cap(hi)<N||cap(hi+1n)>=N)throw Error("bounds");
const out=[];
for(let b=lo;b<=hi;b++){
 const L=B-6n*b;
 if(L>=2n*b)throw Error("digit bound");
 function walk(v,i,pos,neg){
  if(i===6){
   const pp=pos+(v>0n?v:0n), nn=neg+(v<0n?-v:0n);
   if(pp<=L&&nn<=L)out.push([b,pp,nn,L]);
   return;
  }
  const r=((v%b)+b)%b;
  for(let k=-2n;k<=1n;k++){
   const d=r+k*b, pp=pos+(d>0n?d:0n), nn=neg+(d<0n?-d:0n);
   if(pp<=L&&nn<=L)walk((v-d)/b,i+1,pp,nn);
  }
 }
 walk(N,0,0n,0n);
}
if(out.length!==11||new Set(out.map(x=>String(x[0]))).size!==11)throw Error("census");
console.log(out.map(x=>x.map(String)));
```
The radices are 481885901, 481886231, 481886310, 481886434, 481886846, 481886855, 481894153, 481894183, 481894250, 481894425, 481894509. In all eleven the positive budget is tight, as also follows from minimality of B since the negative side has slack. The largest negative slack is 162225829, at the largest admissible radix.

Archive transfers: [shortest signed carry resonance](https://github.com/eliottcassidy2000/math/commit/6e248fb25d4ca64690644a9bff11a8497c0a529a) suggests tracing actual digit carries; [four-mark signed carry exclusion](https://github.com/eliottcassidy2000/math/commit/359b856a0df90470ef32a5bb42ea5ba53c613fd7) suggests marking the finite carry search and then replaying it exhaustively; [physical root-distance marks](https://github.com/eliottcassidy2000/math/commit/e9c16be3498dda27987673ab3cb4f99afb0b6dba) suggest pricing the two traversal signs independently instead of using total digit mass. Local Project03 only.
