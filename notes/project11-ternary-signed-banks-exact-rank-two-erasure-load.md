# Ternary signed-factor banks: exact rank-two and all-rank erasure loads

In the [synchronized scalar-index model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eed693885f7077380eac90dfed0e871153298b4/sources/project11-synchronized-indices-ideal-class-sign-budget.md), take the abstract group B=(ℤ/3)^d. A bank is a list of terms whose binary subset sums cover B after every deletion of at most t terms. Repeated directions are allowed and erasures are of named list slots. Zero terms never help. As in the [single-erasure calculation](https://github.com/eliottcassidy2000/math/blob/9c375ebc34b0db1f2ab9087e924b103f2083b335/research/project11_ternary_rank_six_eleven_signed_factors_and_erasure_repair.md), any prescribed total can be imposed by sign flips: after any deletion, the sign flips still only translate the surviving subset-sum set. If a new total is required *after* erasure, one can reorient the surviving bank. This is robust coverage, not a shared integral comparison or an assertion about specific class groups.

## Rank two: exact at every load

Write k for the bank length, s for the number of occupied projective directions, and M for the largest direction multiplicity. There are four projective directions, represented by the vectors with little-endian ternary encodings 1,3,4,7. A surviving bank covers if and only if it has a duplicated direction with at least two terms outside that direction. Sufficiency: two same-direction terms cover their full line, and two outside terms have nonzero images and cover the entire ternary quotient. For necessity, if some direction is duplicated with fewer than two outside terms, its quotient misses a class. If no direction is duplicated, even all four projective representatives together cover only eight of nine classes, as checked below; scaling individual vectors by −1 just translates the support.

The largest possible **noncovering** subbank has length max(s,M+1) when at least two directions are occupied: either keep one term per occupied direction, or keep every term on one line and just one outside. Thus the exact erasure condition is `k−t > max(s,M+1)`. It yields these minimum lengths:
```
L₂(t) = t+4                              for t=0,1,2,
L₂(t) = max(t+5, ceil(4(t+2)/3))         for t≥3.
```
For t=0,1,2 use respectively balanced multiplicities (2,2), (2,2,1), (2,2,2); every clean surviving bank needs four terms. For t≥3, k=t+4 fails: if s=4, deleting to a simple four-direction set fails, and if s≤3 then M≥ceil(k/3)≥3. The other lower bound follows from M≥ceil(k/4). Balancing counts across all four directions meets both lower bounds. For example loads 0 through 8 give lengths 4,5,6,8,9,10,11,12,14. The change from t+4 to the four-thirds slope is forced by the noncovering four-direction set, not by missing linear rank.

## Fixed rank, large load

Let `q=3^(d−1)` and `v=(3^d−1)/2`. The asymptotic price is
`L_d(t) = (v/q)t + O_d(1) = (3−3^(1−d))t/2 + O_d(1)`.
Every hyperplane must have at least t+2 terms outside it: otherwise erase all but at most one outside and the quotient fails. Averaging over hyperplanes gives the lower bound `ceil(v(t+2)/q)`, since a point lies outside exactly q of the v hyperplanes. For an upper bound put `ceil((t+q+1)/q)` copies on every direction. Every hyperplane has at least q+1 surviving terms outside it, over just q directions, so one of those directions is duplicated. The duplicated directions are therefore not contained in any hyperplane; choose a basis from them. Two copies of a basis cover the group. This is an explicit construction, and it gives the sharp leading constant without assuming distinct representatives after erasures.

## Two erasures in the doubled-basis range

A doubled basis plus two copies of the all-ones vector always handles two erasures. If an entire basis direction disappears, both common copies survive and fill that quotient, with all other coordinates freely adjustable. If two different coordinates each lose one copy, the common contribution may be any 0,1,2; each deficient coordinate forbids just one, so some contribution works. If fewer basis copies are erased the same check is immediate. In ranks 1–5 this is exactly 2d+2 by the [clean 2d bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e747ba4e14ecf7f21692e4f9120192dec5ea0e27/notes/project11-ternary-genus-signed-banks-cube-covering.md). This does not decide whether 12 terms can protect rank six against one erasure.

### Rank-two replay

```js
const V=[1,3,4,7], sum=(x,y)=>((x%3+y%3)%3)+3*((Math.floor(x/3)+Math.floor(y/3))%3);
function covers(a){const seen=new Set([0]);for(let i=0;i<4;i++)for(let j=0;j<a[i];j++)for(const x of [...seen])seen.add(sum(x,V[i]));return seen.size===9;}
function visit(k,a,f){if(a.length===3)return f([...a,k]);for(let j=0;j<=k;j++)visit(k-j,[...a,j],f);}
let checked=0,table=[];
for(let k=0;k<=24;k++)visit(k,[],a=>{
 const predicted=k>Math.max(a.filter(Boolean).length,1+Math.max(...a));
 if(covers(a)!==predicted)throw Error(a);checked++;
});
for(let t=0;t<=20;t++){
 let k=0;
 for(;;k++){
  let ok=false;visit(k,[],a=>{if(k-t>Math.max(a.filter(Boolean).length,1+Math.max(...a)))ok=true;});if(ok)break;
 }
 const expected=t<=2?4+t:Math.max(t+5,Math.ceil(4*(t+2)/3));
 if(k!==expected)throw Error([t,k,expected]);table.push(k);
}
console.log({checked,table});
```
