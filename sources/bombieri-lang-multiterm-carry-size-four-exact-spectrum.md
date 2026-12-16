# The multiterm isolated Lean carry spectrum is complete at size four

At size g=4, with H=16 and M=15, the positive integer carry multipliers admitted by the actual coefficient gate are exactly the **89 entries of the 15×15 multiplication table** (distinct products). This holds for all allowed D=1,2,3,4 in X=t, Y=Ct^D, even where a block has more than two terms. The classification is a finite closure of three independently proved exclusions, not an algebraic-coefficient enumeration.

* Above M² there is no relation by the archimedean outer bound.
* The [all-window valuation fence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c867565744ad8ee57e331404e14a93e3ce427cc/sources/bombieri-lang-coefficient-gate-all-window-valuation-fence.md) eliminates any hole with a prime exponent e_p>2 floor(log_p M).
* The [endpoint allocation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/360ff54036143fd594e00a15c329eaea0f292400/sources/bombieri-lang-multiterm-carry-size-three-exact-integer-spectrum.md) eliminates any hole whose prime exponents all satisfy e_p≥floor(log_p M).
* The [two-numerator Horner fence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce799519c9d5cf2b7515336af6c3e3c2ee4fc02c/sources/bombieri-lang-upper-table-two-numerator-horner-fence.md) eliminates holes from 108 upward at M=15.

Every table entry has the explicit two-term relation. As a check on the scope, at size 5 the same filters leave precisely **245, 363, 385, 429, 455** among the nontable multipliers. No claim about their actual admission is made here.

```js
function audit(g){
 const M=(1<<g)-1,T=new Set(),missing=[];
 for(let a=1;a<=M;a++)for(let b=1;b<=M;b++)T.add(a*b);
 for(let C=1;C<=M*M;C++)if(!T.has(C)){
  let n=C,F=[];
  for(let p=2;p<=n;p++)if(n%p===0){
   let e=0;while(n%p===0){e++;n/=p;}
   let b=0,z=1;while(z*p<=M){z*=p;b++;}
   F.push([p,e,b]);
  }
  const high=(2*C-M*(M-1))*(C-1)>2*M*M&&(C-1)**2>M**3;
  if(F.some(([,e,b])=>e>2*b))continue;
  if(F.every(([,e,b])=>e>=b))continue;
  if(high)continue;
  missing.push(C);
 }
 return [T.size,missing];
}
if(JSON.stringify(audit(4))!=='[89,[]]'||
   JSON.stringify(audit(5))!=='[339,[245,363,385,429,455]]')throw Error('table');
```
