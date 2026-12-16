# First live rank-five and rank-six binary degrees: exact relaxed place profiles

Following the [82 and 205 exclusions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35b1f93a6428b40e1d4ab6471100fd9b9900b8e1/sources/project04-binary-log-ledger-excludes-rank-five-82-and-rank-six-205.md), both next degrees still satisfy the [projection-collapse hypothesis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66de4481e16af340fb82a93d4e533688a818944c/sources/project04-binary-all-rank-projection-collapse-log-code.md). The joint ledger leaves **ten** place profiles at rank five, degree 83, and **three** at rank six, degree 206. These are count profiles only, not realizable labeled ledgers.

For rank six the budget is 12,978. All three profiles spend at least **12,958**, leaving only twenty combined degrees. There are no extra poles, and the selected quadratic is active. The remaining choices are:
- Pole degree 410, all selected places active, the cheapest histogram with one septic exchanged for an octic.
- Pole degree 410, all active, the cheapest histogram with one octic exchanged for a nonic.
- Pole degree 408, the cheapest histogram with exactly one inactive rational place.

For rank five at degree 83, the available budget is 2,573. Five fully active profiles have pole degree 165 and bill 2,565; the cheapest fully active profile has pole degree 163 and bill 2,535. The other four profiles all have bill 2,565: two at pole degree 163 with one inactive rational place, one at pole degree 161 with the quadratic inactive, and one at pole degree 161 with two inactive rational places. There are no unselected poles in either chart. In particular the affine infinity may have inactive status in some profiles and must not be silently treated as another finite witness.

## Exact count rule

For each closed-place degree m, enumerate i selected poles, j selected nonpoles, and a extra poles. Use the actual place supply, with three degree-one projective places. Their shared cost is (b_d(m)(i+j+a)+(2^{d-1}-1)mj), with the odd-order price (b_d) from the linked exclusion. Keep total selected count (2^d), total pole degree congruent to D mod two, and budget ((2^d-1)D). A cutoff at degree 14 is safe: using any degree ≥15 as one selected place instead of the last cheapest degree (7 or 8) would already increase the minimum by at least 120 or 217, respectively, much more than the budget slack; an extra pole is even more expensive. The pruning lower bound counts the cheapest remaining selected places in increasing degree. The only out-of-order prices occur for degrees 1 and 2 in rank six; at the initial node the target size includes both entire supply classes anyway, and later nodes start after degree 1. Thus the bound never discards a feasible state.

```js
function profiles(d,D){
const k=2**d,C=(k-1)*D,half=k/2-1, cap=[0,3,1,2,3,6,9,18,30,56,99,186,335,630,1161];
const w=m=>m*(half+2*Array.from({length:d-2},(_,i)=>2**Math.max(0,d-1-(i+1)*m)-1).reduce((a,b)=>a+b,0));
function cheapest(n,j){let c=0;for(let a=j;a<cap.length&&n;a++){let h=Math.min(n,cap[a]);c+=h*w(a);n-=h;}return n?Infinity:c;}
const out=[];
function go(m,n,E,Z,b,v){
 if(b+cheapest(k-n,m)>C)return;
 if(m===cap.length){if(n===k&&E%2===D%2)out.push([E,Z,b,v]);return;}
 for(let j=0;j<=Math.min(k-n,cap[m]);j++)for(let i=0;i<=Math.min(k-n-j,cap[m]-j);i++){
 if(m===1&&i+j===0)continue;
 for(let a=0;a<=cap[m]-i-j;a++){
  let p=b+w(m)*(i+j+a)+half*m*j;
  if(p>C)break;
  go(m+1,n+i+j,E+m*(i+a),Z+m*j,p,v.concat([[i,j,a]]));
 }
 }
}
go(1,0,0,0,0,[]);return out;
}
for(const [d,D,n,result] of [[5,83,10,'161,163,165'],[6,206,3,'408,410']]){
 const C=profiles(d,D);
 if(C.length!==n||String([...new Set(C.map(x=>x[0]))].sort((a,b)=>a-b))!==result||
 C.some(([E,Z,b,W])=>W.some(x=>x[2])))throw Error(JSON.stringify(C));
 console.log(C.map(([E,Z,b,W])=>[E,Z,b,W.map(x=>x.join('')).join('/')]));
}
```

This supplies a finite starting list for named Walsh flags and the orbit-syndrome test, not new threshold exclusions or a global comparison.
