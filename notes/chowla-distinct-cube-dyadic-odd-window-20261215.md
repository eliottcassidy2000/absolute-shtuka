# The marked cube decoder fits in (13/6)·2^s−s+O(1) sites

[Heraclitus's two-bank decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9892e4be36089dda94d3b7c5ea22caed89104026/notes/heraclitus-chowla-ordered-cube-tournament-mark-two-banks-20261215.md) recovers a length-H oriented root word up to its sharp s-bit binomial gauge. Its two geometric bases need a window of order 5^s. The same decoder works in a window of order **2^s**, the smallest possible exponential rate because one distinct-vertex cube already has 2^s addresses.

Let N=2^s. Take the first step bank to be 1,2,4,...,2^(s−1). The subset sums are exactly 0,...,N−1. In characteristic two its mask is
```
F(T) = product_(j=0)^(s−1) (1+T^(2^j)) = (1+T)^(N−1).
```
For the second bank take s positive odd steps with distinct subset sums, of total span S. Its mask G has (1+T)-valuation exactly s, since each exponent is odd. Hence gcd(F,G)=(1+T)^s. Translated-mask ranks on length H show that precisely at H≥N−1+S−s, the two banks span every degree-<H multiple of (1+T)^s. For H at least both individual mask degrees, the rank before that cutoff is 2H−(N−1)−S; this is strictly below H−s. Thus the span cutoff is sharp for these two chosen banks in the nontrivial range where both can be read. The same s initial pins then reconstruct the word.

## Compact odd steps from the upper hole

For s=4 start with (1,5,7,9), which has 16 distinct subset sums (the sorted list is 0,1,5,6,7,8,9,10,12,13,14,15,16,17,21,22). Its span S is 22. An integer a is a difference of old subset sums iff S−a is a sum of old steps with coefficients in {0,1,2}. Here 3 and 4 are both missing: 1 can be used at most twice and every other step is at least 5. This persists after appending any step at least 5.

Append S−3 if S is even or S−4 if S is odd. The appended step is positive odd and not a difference of existing subset sums, so the new bank remains collision-free. Its span changes by S→2S−3 or S→2S−4. Starting at 22, the spans are 22,41,78,153,302,601,1198,... . Solving the alternating recurrence gives
```
S_s = (7/6)·2^s + (10/3 if s even, 11/3 if s odd),   s≥4.
```
Thus H≥(13/6)·2^s−s+O(1) suffices. This compresses the address window, not the s-bit gauge or the need for jointly labeled vertices.

## Exact small-order odd spans

The declared recurrence is asymptotic, not an optimal constant claim. The minimum sum for s=2,...,9 distinct odd steps with distinct subset sums is respectively 4,9,20,41,78,153,302,601. The following search uses the recurrence's certified cap (and the elementary small seeds), explores only increasing odd sets, and rejects a partial word exactly when its shifted subset-sum mask overlaps itself. Pruning uses the least possible sum of the remaining odd steps.
```js
const caps={2:4,3:9,4:22,5:41,6:78,7:153,8:302,9:601};
const expect=[4,9,20,41,78,153,302,601];
for(let s=2;s<=9;s++){
  let cap=caps[s], best=null;
  function visit(d,sum,start,B){
    const k=s-d;
    if(!k){best=sum;cap=sum-1;return;}
    for(let x=start;sum+k*x+k*(k-1)<=cap;x+=2){
      const shift=B<<BigInt(x);
      if(!(B&shift))visit(d+1,sum+x,x+2,B|shift);
    }
  }
  visit(0,0,1,1n);
  if(best!==expect[s-2])throw Error("span "+s);
}
```
These are exact minima for choosing a second bank after the binary first bank, since gcd valuation s demands every second-bank step be odd. They do not prove that another first bank, three banks, or a non-translation-invariant choice could not improve the exact window. This is a finite tournament-observer theorem, not a proof of Chowla, GRH, or a new absolute geometric object.
