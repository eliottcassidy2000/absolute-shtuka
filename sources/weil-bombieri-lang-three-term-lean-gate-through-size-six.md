# The actual Lean multiplication table survives three terms through size six

Keep the [source algebraic coefficient gate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/098eb48c96907d738a9b58412f96b7ba06370320). For X=t, Y=Ct^D with C a positive integer, D≥2 and D≤g<3D, the exact test through **g=6** is still that C factors as u v with positive integers u,v≤2^g−1. The [two-term theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4ca4441499365df883c30f78dcf199cc2cbfeeae) already covered g<2D. The new three-term cases are (g,D)=(4,2),(5,2),(6,3). At (6,2), four terms can fit and this proof does not classify that case.

There is also a uniform sufficient hypothesis for the multiplication-table classification at **any** block length: every prime power p^k exactly dividing C has k≥floor(log_p(2^g−1)). The proof does not assume the coefficients are rational.

## Joint divisibility and magnitude

Write H=2^g and K=H−1. Strip any power of the variable from the source polynomial of each nonzero coefficient α. Independently choose one extension of the p-adic valuation to the common coefficient field for each prime p dividing C. Put s_p=floor(v_p(α)). Positivity of v_p(α) forces the constant source coefficient to be divisible by at least p^s_p from its equation; for negative valuations apply the reverse equation, where the ceiling of the positive valuation of 1/α is −s_p. Thus the following positive integers divide the source constant and leading coefficients respectively:
```
A = product p^max(s_p,0),     B = product p^max(−s_p,0).
```
In particular A+B≤H. No assertion about preservation of mass by a minimal-polynomial factor is needed. The original source equation also gives
```
min(1,A/(H−A)) ≤ |α| ≤ max(1,(H−B)/B).
```
For |α|≤1 bound the constant by (H−A)|α|; for |α|≥1 divide by the power one below the leading term.

Reindex a same-exponent block so its first nonzero coefficient has j=0. At each p the minimum of the sequence s_(j,p)+j k over surviving places must occur at least twice, since the unrounded valuation minimum must tie and rounding down preserves the tie. Put L_p=floor(log_p K). If k>2L_p, term zero has strictly smaller valuation than every other term: impossible. If k≥L_p, then either s_(0,p)≥k or all terms of index at least two have valuation ≥2k−L_p≥k>s_(0,p). In the latter case term one must be present and tie term zero. Give the prime-power contribution p^k entirely to the first A in the former case, or split it between the first A and the second B as p^max(s_(0,p),0) and its complementary factor in the latter. Combining this allocation over the primes yields u v=C with u≤A_0≤K and v≤B_1≤K (v=1 if term one is absent). The reverse implication follows from Y/v−uX^D. This proves the arbitrary-length claim under the stated saturation hypothesis.

## Exact remaining check through size six

Use the [source archimedean outer bound](https://github.com/eliottcassidy2000/absolute-shtuka/commit/098eb48c96907d738a9b58412f96b7ba06370320), C≤K². Any non-table multipler has C>K. Two nonconsecutive terms would have ratio at least C²>K², so only three consecutive terms need to be tested in the three-term window. After the prime-power and saturation tests, the numbers of remaining candidates at H=16,32,64 are 5,65,265. For each candidate enumerate all signed prime valuations compatible with A+B≤H, check the prime-wise minimum ties, and impose the necessary triangle inequality C²·lower(α₂)≤C·upper(α₁)+upper(α₀). None survives. The proof of exclusion uses exact integer multiplications; no conjecture about simultaneous algebraic representatives is needed, because the relaxation is necessary and all non-table candidates fail it.

Archive cross-checks: the [pair-exchange Smith chart](https://github.com/eliottcassidy2000/absolute-shtuka/commit/42240c06dad25887a2a71b418da57defa59b5c05) preserves named local primes; the [Ferrers height reserve](https://github.com/eliottcassidy2000/absolute-shtuka/commit/a3fab79529eeeb63dafbdc2ec50e44d7e9397665) keeps height separate from support; the [rational two-term table](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c7d0afc57acbbb92bf39d37c24de99e4a6ae8c52) tests the earlier window with both numerator and denominator. This is a source carry-fiber result, not absolute shtuka descent.

```js
function screen(H){
 const K=H-1,table=new Set(),count=[0,0,0],holes=[];
 for(let a=1;a<=K;a++)for(let b=1;b<=K;b++)table.add(a*b);
 for(let C=1;C<=K*K;C++)if(!table.has(C)){
  let n=C,P=[];
  for(let p=2;p<=n;p++)if(n%p===0){let k=0,l=0;while(n%p===0){n/=p;k++;}for(let u=p;u<=K;u*=p)l++;P.push([p,k,l]);}
  if(P.some(([p,k,l])=>k>2*l))continue;count[0]++;
  if(P.every(([p,k,l])=>k>=l))continue;count[1]++;
  const types=[];
  function go(i,a,b,V){
   if(a+b>H)return;
   if(i===P.length){types.push({V,L:[Math.min(a,H-a),H-a],U:[Math.max(b,H-b),b]});return;}
   const [p,k,l]=P[i];go(i+1,a,b,[...V,0]);
   for(let j=1,u=p;j<=l;j++,u*=p){go(i+1,a*u,b,[...V,j]);go(i+1,a,b*u,[...V,-j]);}
  }
  go(0,1,1,[]);
  let ok=false;
  for(const b of types){
   const [u,v]=b.U;if(C*C*v>K*(u*C+K*v))continue;
   for(const d of types){
    const [x,y]=d.L;if(x*C*C*v>y*(u*C+K*v))continue;
    for(const a of types){
     const [w,z]=a.U;if(x*C*C*v*z>y*(u*C*z+w*v))continue;
     if(P.every(([p,k],i)=>{const x=a.V[i],y=b.V[i]+k,z=d.V[i]+2*k;
       return x===y&&x<=z||x===z&&x<=y||y===z&&y<=x;})){ok=true;break;}
    }if(ok)break;
   }if(ok)break;
  }
  if(ok){count[2]++;holes.push(C);}
 }
 return {count,holes};
}
for(const [H,want] of [[8,[3,0,0]],[16,[13,5,0]],[32,[81,65,0]],[64,[318,265,0]]]){
 const r=screen(H);if(String(r.count)!==String(want)||r.holes.length)throw Error(JSON.stringify(r));
}

```

## Additional check at size seven

The same exact scan at H=128 gives counts (1367,1226,0), so the multiplication-table rule also holds for (g,D)=(7,3), its additional three-term case. This does not include the four-term case (7,2).

```js
const next=screen(128);
if(String(next.count)!=='1367,1226,0'||next.holes.length)
 throw Error(JSON.stringify(next));
```
