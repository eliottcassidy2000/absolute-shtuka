# Project 04 Serre WB: exact degree thresholds for integer exponents 179–193

The [original caller w421437](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M18681.lean) uses exponent 600. The [decoded interface](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a725e1bed78e1f5c19932e090adb717ee74d869/sources/heraclitus_project04_serre_wb_sharp_real_cutoff_193.md) makes 193 the best uniform integer exponent. The [caller audit](https://github.com/eliottcassidy2000/math/blob/230af19fc3ae4c8c42c783100d5e910cb3eaf7d3/research/absolute-shtuka-project04-caller-max-cutoff-and-degree-floor.md) separates this from the radical guard. Here are exact cutoffs for an **integer degree bound d**, uniformly over all eligible A≥10^30 d^7 at that d.

| Integer exponent k | First degree at which k suffices |
|---:|---:|
| 193 | 1 |
| 192 | 2 |
| 191 | 2 |
| 190 | 4 |
| 189 | 7 |
| 188 | 15 |
| 187 | 39 |
| 186 | 115 |
| 185 | 409 |
| 184 | 1,818 |
| 183 | 10,705 |
| 182 | 90,661 |
| 181 | 1,244,897 |
| 180 | 33,117,196 |
| 179 | 2,249,271,882 |

For example, **192 is never the least uniform integer exponent at a fixed integer degree**: degree one needs 193, but degrees two and three already work with 191. At degree one with A given, 192 suffices as soon as log10 A passes a single threshold in **(30.19772710, 30.19772712)**. These are real-interface thresholds. The failure below a degree threshold means the five inequalities still admit a real tuple at the floor value of A; it does not exhibit a curve, prime counterexample, or violation of the full caller premises.

## Why checking a pair of consecutive integers suffices

Use the exact height estimate H and feedback from the [worst-point analysis](https://github.com/eliottcassidy2000/math/blob/debfed9c4da4c753bea2782ea55ecb6b39b9791e/research/absolute-shtuka-project04-exact-uniform-real-exponent.md). At p=A^k write t=log A, x=kt and W=(d+H)/(7200 A d³ x²). At *fixed d*, W decreases as t grows: the displayed normalized terms either decrease directly with x and A, or contain the exponentially decreasing factors exp(−x/4) and 1/(1+exp x). In the latter terms, the t derivative of a factor A times either exponential dominates the polynomial x factor since k≥179 and t≥30 log 10. The log feasibility ratio at fixed d is
```
700 log 10 +120 log(7200 d³)+240 log(kt)+120 log W−(k−120)t.
```
Its t derivative is at most 240/t−(k−120)<0. So at each integer d it is enough to check the floor A=10^30 d^7. As d increases *along that floor*, the sharp exponent decreases by the worst-point monotonicity result: there the fixed-A maximizing d is exactly the chosen d. Accordingly each integer threshold is certified by a passing rung and its immediately preceding failing rung. Strict feasibility at a failing rung persists for a nonempty interval in real p above A^k, so it also disproves this strict p-cutoff for the isolated interface. Monotonicity in p follows from the same worst-point expression with d fixed.

## Directed exact comparisons

For the numerical checks let
```
R=1+d x+d log 6+80 d²+2d³ x+d² log d,
H0=3600 A x R.
```
On this range the earlier explicit J and feedback a are both <10^−30. The exact d+H is ≥H0; dividing its formula by H0 shows an upper ratio 1+10^−25 (the remaining terms are bounded by 1/A and d/H0, both below 10^−30). Hence the log feasibility ratio is bounded by the one using H0, with upward error at most 120·10^−25. The code computes rational directed intervals for all logs in units of 10^−40, using 64 terms of the atanh series after power-of-two range reduction. It never constructs the enormous p.

```js

const S=10n**40n,N=64n, ceil=(x,y)=>(x+y-1n)/y;
function series(a,b){
 let l=0n;for(let i=0n;i<N;i++){let k=2n*i+1n;l+=2n*S*a**k/(k*b**k);}
 const k=2n*N+1n;return [l,l+N+ceil(2n*S*a**k*b*b,k*b**k*(b*b-a*a))];
}
const l2=series(1n,3n);
function logRat(n,d=1n){
 let s=0n;while(n>=2n*d){d*=2n;s++;}
 if(n<d)throw "range";
 let v=series(n-d,n+d);return v.map((x,i)=>x+s*l2[i]);
}
const L10=logRat(10n),L6=logRat(6n),L3600=logRat(3600n);
function signBound(k,d,t){
 k=BigInt(k);d=BigInt(d);
 const ld=logRat(d), x=t.map(v=>k*v);
 const R=x.map((v,i)=>S+(d+2n*d**3n)*v+d*L6[i]+80n*d*d*S+d*d*ld[i]);
 const lx=[logRat(x[0],S)[0],logRat(x[1],S)[1]];
 const lr=[logRat(R[0],S)[0],logRat(R[1],S)[1]];
 return [700n*L10[0]+120n*(L3600[0]+lx[0]+lr[0])-(k-120n)*t[1],
 700n*L10[1]+120n*(L3600[1]+lx[1]+lr[1])-(k-120n)*t[0]+120n*10n**15n];
}
const ladder=[[192,2],[191,2],[190,4],[189,7],[188,15],[187,39],[186,115],[185,409],[184,1818],[183,10705],[182,90661],[181,1244897],[180,33117196],[179,2249271882]];
function rung(d){d=BigInt(d);const l=logRat(d);return l.map((v,i)=>30n*L10[i]+7n*v);}
for(const [k,d] of ladder){const fail=signBound(k,d-1,rung(d-1)),pass=signBound(k,d,rung(d));if(fail[0]<=0n||pass[1]>=0n)throw [k,d,fail.map(String),pass.map(String)];}
const div=10n**8n;
function logA(a){return [a*L10[0]/div,ceil(a*L10[1],div)];}
if(signBound(192,1,logA(3019772710n))[0]<=0n||signBound(192,1,logA(3019772712n))[1]>=0n)throw "degree one bracket";

```

In the separately traced caller the cutoff can therefore be specialized to max(1000 B(60 d²), A(d)^k) for the listed degrees, holding all arithmetic premises fixed. This is an ordinary argument audit; no modified Lean build or reconstruction of absolute shtuka is asserted.
