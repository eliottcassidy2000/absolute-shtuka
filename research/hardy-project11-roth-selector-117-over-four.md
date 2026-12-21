# A smaller uniform outer-wrapper Roth witness: e=(117/4)nT

This tightens [Heraclitus's 34nT paper-level selector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/217da296b0bb07b427ad3c80c38e6a8548700078/research/heraclitus-project11-roth-uniform-outer-selector-no-degree-square.md), retaining exactly its outer-wrapper inputs and structural witness construction. For all outer d≥3 and t≥0, take
```
l=floor(log₂ d)+1, n=12l(t+1)²+2, T=12(t+1), β=1/T,
e=(117/4)nT, λ=κ_*−2,
α_*=κ_*+β, r=ceil((e+2)/α_*), ν=r+4n.
```
Here d [4(κ_*−1)/κ_*²]^n=1 as in the source. The budget e is integral because T is divisible by four. Keep all K,h,k,t₀ definitions from the cited witness with this e. The result is a paper-level numerical certificate only, using the source's conditional/structural transport as stated. No Lean rebuild, change of the published Roth statement, or geometric shtuka reconstruction is claimed.

## Inequality to certify

Let x=(κ_*−2)/κ_*. Then 2κ_*/(κ_*−2)=2/x. The strict comparison needed by the source is
```
e/κ_*−r−4n > 2/x.
```
In particular it suffices that C=e/(nT) satisfies
```
C > κ_* (κ_*+β) [4 + (2+2/x)/n].
```
Indeed rounding r costs at most 1+2/α_* in the corresponding subtraction, which is ≤2. All structural margins in the source only use the definitions, α_*≥2, e≥6, and the actual admissible α≥α_*; they are unchanged. Since the aux exponent decreases strictly, so do K and h; the max in k can retain its cubic floor, so no strict decrease of that max is asserted at every rung.

## Two uniform regions, plus 55 exact brackets

The identity x²=1−exp(−log(d)/n), together with log d≥log3>1, implies x>1/sqrt(n+1).

- For t≥1, log d/n < log2/[12(t+1)²] < 1/[16(t+1)²]. Therefore x<1/8, κ_*<16/7 and β≤1/24. Using n≥98, the sufficient bound is at most (16/7)(16/7+1/24)(4+22/98), strictly below 117/4. The function (2+2sqrt(n+1))/n decreases with n.
- For t=0 and l≥32, n≥386. One has κ_*<21/8: at that point x=5/21 and x²+x⁴/2> (25/36)/12 > log2/12. The bound log2<25/36 follows by bounding the positive odd-power series for log2 at 1/3: keep the first two terms and bound the remaining denominators below by five. Thus κ_*α_*<455/64, and the sufficient bound is at most (455/64)(4+42/386)<117/4, using sqrt(387)<20.
- For t=0 and 2≤l≤31, bound κ_* on each dyadic d-range by monotonicity in d at fixed n. For l≤5 use each d separately. Check the rational brackets at mesh 10⁻⁵ by exponentiation. The smooth sufficient inequality passes all groups except d=7 and d=15, where the more precise ceiling r proves the original strict comparison. The replay below checks all 55 groups and both exceptions; it uses no floating-point logarithm or real-root evaluation.

```js
const D=100000n;
function sign(d,n,k){
 const s=BigInt(k);
 return BigInt(d)*(4n*(s-D)*D)**n-s**(2n*n);
}
function bracket(d,n){
 let l=200001,r=300000;
 if(sign(d,n,l)<=0n||sign(d,n,r)>=0n)throw Error("outer bracket");
 while(r-l>1){const m=(l+r)>>1;if(sign(d,n,m)>0n)l=m;else r=m;}
 return [BigInt(l),BigInt(r)];
}
let count=0,rounded=[];
for(let l=2;l<=31;l++){
 const n=BigInt(12*l+2),a=Math.max(3,2**(l-1)),b=2**l-1;
 const groups=l<=5?Array.from({length:b-a+1},(_,i)=>[a+i,a+i]):[[a,b]];
 for(let [d0,d1] of groups){
  count++;
  const [lo]=bracket(d0,n),[,hi]=bracket(d1,n);
  const e=351n*n;
  const lhs=117n*12n*D*D*n*(lo-2n*D);
  const rhs=4n*hi*(12n*hi+D)*((4n*n+2n)*(lo-2n*D)+2n*lo);
  if(lhs<=rhs){
   rounded.push(d0);
   const h=12n*lo+D, rUpper=((e+2n)*12n*D+h-1n)/h;
   if(e*D*(lo-2n*D)<=hi*((rUpper+4n*n)*(lo-2n*D)+2n*lo))
    throw Error("rounded comparison "+[d0,d1]);
  }
 }
}
if(count!==55||rounded.join()!=="7,15")throw Error("coverage");
```

The finite/conceptual separation is important: this proves a uniformly smaller numerical budget on the supplied wrapper parameters, not a different prime theorem, and does not claim that (117/4)nT is optimal.
