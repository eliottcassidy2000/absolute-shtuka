# w160785: degree budget and the first erased depth-tariff collision

2026-12-26. Actual original [M82773 w160785 L1471–1552](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L1471-L1552) and renamed [sum_ramification_inertia_eq_finrank3, L1478–1559](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L1478-L1559) read in full. Independent mathematical consequence, not a compiled Lean or global shtuka result.

The statement assumes a finite separable field extension K⊂L. It gathers all normalized extension places w above v into a finite set, attaches the positive ramification e and positive residue degree f, and gives sum_w ef=[L:K]. Any algebra map psi matching the reduction has growthRate=f, via w754989. The proof equips the integral closure of the place DVR with its finite Dedekind-domain structure, invokes Ideal.sum_ramification_inertia, maps the finite height-one prime spectrum above the base maximal ideal injectively into extension place indices (w151543 and valuation injectivity), reads back ideals using the inverse on the image, uses w447767 for every extending place and w688545 for the converse and uniqueness of e (evaluating at the normalized base uniformizer), then w754989 for f. Positivity is Ideal.inertiaDeg'_pos, and the final finite sum is transported by the injective image. This is an exact arithmetic degree correspondence, not a separate geometric cohomology theory.

## Degree-budget consequence

From our [finite-depth map and robust error budget](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e14d9a38ea6accf42ba9c9fa77538a4666d54bdb), the cheapest local depth needed to see d base digits is e(d-1)+1. Its residue-digit cost is c_d(e,f)=f[e(d-1)+1]. Write n=sum_i e_i f_i and g=number of branches. For all branches together the optimal cost is (d-1)n+sum_i f_i, rather than dn at depth e_i d on each. The saving is exactly sum_i (e_i-1)f_i. To robustly read d with q=2t+s+1 marked branches (t errors,s erasures), cost is sum of q cheapest branch costs.

Over NUMERIC splitting profiles satisfying sum e_i f_i=n and g>=q, this cheapest-q cost has sharp maximum d[qa+max(0,q-(g-b))] with n=ga+b, 0<=b<g. Indeed c_d(e,f)<=d ef, and the sum of q smallest integer masses m_i=e_i f_i is maximized by equalizing masses to a,a+1: transfer one unit from a largest to smallest if they differ by >=2, which cannot decrease any smallest-q sum. The bound is reached with every e=1. The sharp minimum is qd when q<g (q degree-one branches, allocate residual mass to others); if q=g the exact minimum is (d-1)n+g, with all f=1. These are numerical extremizers, not a claim of arbitrary global field realizability.

## Sharp first collision of the unmarked sorted tariff

Fix a base depth d>=2, and set t=d-1>=1. Ask whether knowing n and the entire MULTISET of minimal branch costs c=t m+f, where m=ef, recovers the multiset of splitting pairs (e,f). This is a genuine observer question after erasing place names (not reconstructing an actual field).
**The first n admitting a collision is exactly 2d+p_min(d),** where p_min(d) is the smallest prime divisor of d. Thus distinct splitting profiles are distinguished at every n<2d+p_min(d). At and above that threshold there is a numerical alias. In particular for prime d the threshold is 3d, for even d it is 2d+2. The threshold is nonmonotone: d=5 separates every degree14 profile, while d=6 already aliases degree14. More raw digits normally retain information, but the unmarked tariff observer can lose it.

Proof. Suppose two distinct multisets of (m,f), positive f|m, give the same entire cost multiset and same total n. Cancel all common types, match remaining branches by cost, so every matched pair differs and its mass difference Delta is nonzero (same m would force same f). The signed mass gaps sum to zero. Write smaller mass m'=e'f' and larger m=m'+Delta, Delta>=1. Equality of costs gives f'=f+t Delta>=1+t Delta, hence m'>=1+t Delta. In the two profiles, n is at least sum of smaller masses plus sum of positive gaps; after cancellation this lower bound is
n >= #matched pairs+(t+1/2) sum |Delta|.
If any gap >=2, the sum of absolute gaps is >=4, so n>=4t+4>2t+2+p_min(t+1). If there are >=4 gaps all of size1, again n>=4t+6. The number of size1 gaps is even if all are size1. Thus to collide below or at the claimed minimum only two opposing size1 gaps can matter.

For a size1 gap, m' >=t+f. If e'=1 then m'=t+f and m=t+f+1; the divisibility f|m forces f|t+1. The smallest possible lower mass is t+1, uniquely smaller type (e',f')=(1,t+1) and larger type (e,f)=(t+2,1). The next possible lower mass is at least t+p, p=p_min(t+1). If e'>=2, then m'>=2(t+1)>t+p so it cannot evade the bound. Both opposing gaps cannot be that same smallest collision, since those branch types would cancel. Hence n>= (t+1)+(t+p)+1 =2t+p+2=2d+p.

Equality is achieved by the two distinct profiles
A = {(e=t+2,f=1), (e=1,f=t+p)},
B = {(e=1,f=t+1), (e=1+(t+1)/p,f=p)}.
Each has total n=2t+p+2 and cost multiset {(t+1)²,(t+1)(t+p)}. Add identical degree-one branches to both for every larger n. This proves the global sharp numerical threshold.

Examples (t,d,n_min) and actual two-cost aliases:
- t=1, d=2, n=6: [[[1,2],[2,2]],[[3,1],[1,3]]]
- t=2, d=3, n=9: [[[1,3],[2,3]],[[4,1],[1,5]]]
- t=3, d=4, n=10: [[[1,4],[3,2]],[[5,1],[1,5]]]
- t=4, d=5, n=15: [[[1,5],[2,5]],[[6,1],[1,9]]]
- t=5, d=6, n=14: [[[1,6],[4,2]],[[7,1],[1,7]]]
- t=6, d=7, n=21: [[[1,7],[2,7]],[[8,1],[1,13]]]
- t=7, d=8, n=18: [[[1,8],[5,2]],[[9,1],[1,9]]]
- t=8, d=9, n=21: [[[1,9],[4,3]],[[10,1],[1,11]]]
The equal-cost edge equation is t(m−m')=f'−f, and f|m is load-bearing; discarding this divisibility would conceal the least-prime threshold. At any two distinct base depths with **named matching branches**, subtracting the two costs gives m and then f,e; without matching identities the problem is different (do not infer that two sorted reads suffice).

Exact enumeration for t=1..8 compiled as a direct integer recurrence; 164,848 profiles checked through the first collision:
```js
function pmin(x){for(let i=2;i<=x;i++)if(x%i===0)return i}
for(let t=1;t<=8;t++){let limit=2*t+pmin(t+1)+2,types=[];for(let m=1;m<=limit;m++)for(let f=1;f<=m;f++)if(m%f===0)types.push({m,e:m/f,f,c:t*m+f});let first=0;
for(let n=1;n<=limit;n++){let map=new Map,found=false;function rec(rem,start,a){if(found)return;if(rem===0){let k=a.map(x=>x.c).sort((x,y)=>x-y).join(",");if(map.has(k))found=true;else map.set(k,a.slice());return}for(let i=start;i<types.length&&types[i].m<=rem;i++){a.push(types[i]);rec(rem-types[i].m,i,a);a.pop();if(found)return}}rec(n,0,[]);if(found){first=n;break}}
if(first!==limit)throw "threshold";console.log(t,first)}
```

Next source edge w794760 / exists_finset_places_above (original L1554+, edition L1561+) replaces the field extension inclusion by a given algebra homomorphism of positive growthRate and separable field range. Preserve the distinction between named arithmetic branches, erased costs, and a global absolute shtuka.
