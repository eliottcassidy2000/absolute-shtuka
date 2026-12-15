# Exact noisy survival-flag prices for the two Fano families and their degree-eight counterpart

Question from [the rare-third-ray discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797320759575119): after choosing omitted triples, suppose the read gives only whether any prime-field direction survives. How many probes distinguish the responsive families from the nonresponsive class? This is a decision about known finite signature classes, not recovery of a coefficient direction or proof that a released pivot belongs to any class. The input census is [degree seven](https://github.com/eliottcassidy2000/math/blob/6e71d89f694fe2920fe5c4d7d48236d21f09b368/research/project11_degree7_three_omissions_partial_descent_exact_census.md) and [degree eight](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3312df632675165659c40a6b90ee985c096b4cd/notes/project11-degree8-three-omission-partial-descent-census.md).

## A star of Boolean reports

For k needle classes and one background class, test i answers 1 exactly on needle i. With at most e wrong flags and s known erasures, the exact worst adaptive cost is **(k+1)e+k+s**; fixed cost is **k(2e+s+1)**. This holds with distinct allowed addresses if there are at least 2e+s+1 copies of each test. If a needle has fewer copies and repetition is forbidden, it cannot be distinguished from background at that fault level.

For the adaptive upper bound, repeat one test until receiving e+1 equal responses. If yes wins, all other classes are excluded. If no wins, that needle is excluded; if t yes replies were seen, every surviving class has spent t lies. Recurse with e−t lies on the remaining needles. At each stage no more than 2e+1 non-erased replies of a given test are needed, and erasures add at most s across the decision. When no wins while k≥1, the total ignoring erasures is at most
```
e+1+t + k(e−t)+(k−1) = (k+1)e+k−(k−1)t.
```
For the lower bound, spend the first s replies as erasures and answer no until k−1 needles are excluded. Each exclusion costs e+1 queries on its own test. If the final live needle has already received j no replies, the background still tolerates e mismatches and that needle e−j. The adversary can keep them both feasible for another 2e−j useful queries by splitting their incompatible replies. Thus at least 2e−j+1 further queries are needed. The fixed-bank bound follows by comparing each needle only to the background.

## Degree seven and degree eight

In binary degree seven the two Fano families and background give a two-needle star. Each of the two test types has seven distinct translated omissions. So the answer to the clean question is **two**; with one wrong flag it is **five adaptive** or **six fixed**. In general the exact prices are 3e+s+2 and 2(2e+s+1). This intentionally does not read the underlying stable subspace.

In binary degree eight there are five signatures for a two-dimensional trace annihilator. Ignore universally zero tests, and name the remaining tests by types A=013, B=016, C=014 or 015, and the complement of the survival flag at 024 as D. All translate equivalently within each type. The table of Boolean flags is:
```
class                   A B C D
full-period generic     0 0 0 0
full-period A only      1 0 0 0
full-period B only      0 1 0 0
relative degree four    1 1 1 0
relative degree two     0 0 1 1
```
The exact costs are **4e+s+3 adaptive** and **3(2e+s+1) fixed**, provided the corresponding useful test types have at least 2e+s+1 available addresses. Here A and B each have eight, so this covers the distinct-address model exactly up to 2e+s+1≤8; beyond that background and an A-only packet cannot be separated. For fixed cost, background vs A and B each forces its own count; background vs degree two forces the combined number of C and D, and buying that many C's attains the three constraints. For the adaptive lower bound restrict to background, A-only, B-only and degree two: C and D then serve the same third needle. For the upper bound query A until e+1 equal non-erased replies. A yes win leaves only A-only and degree four, distinguishable by B. A no win leaves a two-needle star with remaining budgets e−t, using B and C. Both branches attain the claimed upper bound. Thus one wrong flag costs **seven adaptive** or **nine fixed**, despite only three queries being needed clean.

This is a different use of the [private-block direction matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/dba61d3b33d587be2233051100970ebf92398f7d/abstract-concepts/frobenius-many-stride-private-blocks-and-matroid.md): the read records survival yes/no, not which directions coexist or what linear dependencies they have. Compare [complete trace-dual Frobenius recovery](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e8f270e359b00b6418aec5503da38adbe1775ff/notes/project11-frobenius-erasure-trace-dual-rank.md) and the [signed-quotient witness dictionary](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md); neither model follows from recognizing a signature. No common comparison map is produced.

```js
const memo=new Map;const dec=x=>Math.max(x-1,-1);
function f(o,a,b,s,v=99,w=99){
 if(+(o>=0)+ +(a>=0)+ +(b>=0)<=1)return 0;
 let key=[o,a,b,s,v,w].join(",");if(memo.has(key))return memo.get(key);
 let best=Infinity;
 if(v>0){let args=[v-1,w];best=1+Math.max(f(o,dec(a),b,s,...args),f(dec(o),a,dec(b),s,...args),s?f(o,a,b,s-1,...args):0);}
 if(w>0){let args=[v,w-1];best=Math.min(best,1+Math.max(f(o,a,dec(b),s,...args),f(dec(o),dec(a),b,s,...args),s?f(o,a,b,s-1,...args):0));}
 memo.set(key,best);return best;
}
for(let e=0;e<=8;e++)console.log({e,ans:Array.from({length:4},(_,s)=>f(e,e,e,s,2*e+s+2,2*e+s+2)),distinct:Array.from({length:4},(_,s)=>f(e,e,e,s,7,7))});
```
