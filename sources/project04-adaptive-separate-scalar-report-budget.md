# Project 04: feedback saves separate numerator and denominator reports

Retain the [two-sided fixed report model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca4317658bc37ed4588b43aca0afd0b720c869d7/sources/project04-ground-scalar-two-sided-report-budget.md): a nonzero rational witness has a coefficient space of dimension d over k, with target the ground scalar D/U up to units. D is the least ground clearing denominator; U is the removable ground numerator content. The report oracle is queried with a ground-linear coefficient row and returns either numerator only, denominator only, or both according to the allowed model. A shareable denominator readout need not identify any branch individually. Count t arbitrary wrong reports and h flagged erasures **globally**. Allow the next query to depend on all reports so far.

* With paired reports the exact worst-case budget is still **d+2t+h** over a field large enough for that many moment-curve rows.
* With separate reports the adaptive worst case is **at most 2d+3t+h**, compared with the fixed **2d+4t+2h**.
* For d=1 the separate bound is **exact**: **2+3t+h**. For one fault and no erasure, this is five separate reports, not six. No claim of sharpness for separate reports when d>1.

## Stop when two order statistics agree

On each side sequentially take different moment-curve rows among the non-erased reports, so any d are independent. Reuse a row after a flagged erasure. For a ground irreducible f on the denominator side let the signed score be its exponent; on the numerator side let the signed score be minus its exponent (−∞ for a zero numerator). The target M_f is the greatest possible score from a truthful linear projection; at most d−1 truthful rows can score strictly below it. This last bound follows from the leading residue vector argument, with independence preserved over the residue field. Every truthful score is ≤M_f.

When n≥d+t reports have been retained on a given side, the **(t+1)-st largest** score is a lower bound on M_f, and the **(n−d−t+1)-st largest** is an upper bound. The former holds because at most t reports exceed the truth. The latter holds because at least n−d−t+1 truthful rows attain it. Take both order statistics as whole polynomials via gcd/lcm, using the reverse order for numerator exponents; stop this side when the two polynomials coincide. At n=d+t+a, where a is the actual number of wrong retained reports on that side, both bounds equal M_f simultaneously for all f: at least t+1 reports attain M_f and at most a reports exceed it. Thus the side stops no later than d+t+a retained reports. Formally, at the stopping round n−a_n can have increased by at most one since the previous round, so n≤d+t+a_n; an earlier agreement only saves calls. Run the two sides in either order and charge only the global sum of their actual wrong reports and erasures. The degree of the target polynomials and number of factors do not enter.

The paired lower bound is the [hidden-direction proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c8e65b87c10419091b7d49295b9a74547eebe64/sources/project04-adaptive-denominator-reads-and-constant-field-separation.md) with a nonzero constant baseline y and a second witness y+v/T₁. Both give identical *full* projected values on the first d−1 rows if v is in their common kernel, then their paired replies can be interleaved for 2t rounds within the two fault budgets. The targets differ because v≠0. The fixed paired upper bound is unchanged.

## Sharp separate lower bound in degree one

A nonzero degree-one probe just reports U or D, after removing a known scalar. Instantiate their two independent binary choices by U∈{1,T₁}, D∈{1,T₁−1}; all fractions are nonzero and reduced. Erase h queries first. Answer truthfully for the base pair (1,1) until one side has t+1 non-erased informative queries. Any side seen at most t times could still conceal its other value. At that first crossing the other side has at most t truthful queries, so answer its next t informative queries with the other value. Then go back to the base pair. The alternative in that side remains possible until it has received t+1 truthful base answers; recovering the ground scalar therefore costs at least t+1 first-side queries, 2t+1 other-side queries and h erasures. Continuing to ask the first side or querying a zero row does not help. The same argument for m independent repeatable symbol types gives exactly m(t+1)+t+h: wait until m−1 sides reach t+1, then use the t lies on the last. This is a restricted-query [search-with-errors](https://www.sciencedirect.com/science/article/pii/0097316589900757) argument, not an unrestricted Twenty Questions bound.

The [older Collatz boundary selector](https://github.com/eliottcassidy2000/math/blob/a0d56c5607ce0fe302f6ffdbf00736310b995c67/05-knowledge/results/adaptive_boundary_selector_20261004.out) is a motivation for stopping at a certified branch boundary rather than paying every branch's maximum. It is an analogy, not a transfer of an arithmetic proof. The oracle results here neither bound the coefficient field of the assembled proof nor construct an absolute shtuka.

## Small audit

Binary minimax and score-interval checks return 36 and 9519 respectively.

```js
function exact(m,t,h,max){
 const N=1<<m, memo=new Map();
 function win(ds,h,q){
  if(ds.filter(d=>d<=t).length<=1)return true;
  if(!q)return false;
  const key=[ds.join(','),h,q].join(';');
  if(memo.has(key))return memo.get(key);
  const eraseOK=!h||win(ds,h-1,q-1);
  const ans=eraseOK&&Array.from({length:m},(_,j)=>j).some(j=>[0,1].every(b=>
   win(ds.map((d,x)=>Math.min(t+1,d+(((x>>j)&1)!==b))),h,q-1)));
  memo.set(key,ans);return ans;
 }
 const start=Array(N).fill(0);
 return !win(start,h,max-1)&&win(start,h,max);
}
let checks=0;
for(let m=1;m<=3;m++)for(let t=0;t<=3;t++)for(let h=0;h<=2;h++) {
 if(!exact(m,t,h,m*(t+1)+t+h))throw Error([m,t,h]);checks++;
}
let ledgerChecks=0;
for(let d=1;d<=4;d++)for(let t=0;t<=2;t++)for(let a=0;a<=t;a++){
 const n=d+t+a, M=5;
 function walk(i,bad,miss,v){
  if(i===n){
    const s=v.slice().sort((a,b)=>b-a);
    if(s[t]!==M||s[n-d-t]!==M)throw Error([d,t,a,v]);ledgerChecks++;
    return;
  }
  walk(i+1,bad,miss,[...v,M]);
  if(miss<d-1)walk(i+1,bad,miss+1,[...v,M-1]);
  if(bad<a)for(const w of [M-1,M+1])walk(i+1,bad+1,miss,[...v,w]);
 }
 walk(0,0,0,[]);
}
console.log(checks,ledgerChecks);
```
