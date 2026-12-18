# Odd-prime triangle generalized weights: physical merging and puncturing

Fermat, 2026-12-18. The [ordered-bank generalized weights](https://github.com/eliottcassidy2000/math/blob/1b2cfc8b236b1a9a0e53fb8dde612d133f719448/research/split-witt-odd-prime-triangle-generalized-weights-and-second-shell.md) distinguish independent erased phases from one low-weight phase. The [merged second erasure threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/55085757a7446f17d2f3f6428eb09f5965fd6f05/sources/split-witt-merged-odd-prime-triangle-second-erasure-weight.md) distinguishes physically equivalent probes. Here is the simultaneous generalization to *all small-dimensional erasure subspaces*, with the physical menu explicitly named.

Let V=F_p^r, N=p^r, p odd, phases g:V→F_p with g(0)=0, modulo linear functions. Report δg(x,y)=g(x)+g(y)−g(x+y). The generalized weight d_s is the least number of physical reports to erase so that an s-dimensional subspace of phase differences becomes invisible. Equivalently it is the smallest union of supports of s independent codewords. Discard identically zero rows x=0 or y=0.

## Sharp thresholds

Write B_s=3s(N−s)/2, an integer. The results are as follows (s>=1 and in the indicated ranges).
| Physical menu | d_s | sufficient range |
|---|---:|---:|
| Full ordered bank | 2B_s−2s | 18s<=N |
| Unordered input pairs, incl. diagonals | B_s | 18s<=N |
| Projective merge, p>=5 | B_s | 18s<=N |
| Projective merge, p=3 | B_s−2s | 18s+6<=N |
| Unordered off-diagonal | B_s−2s | 18s+6<=N |
| Three distinct nonzero roles (x,y,x+y), unordered inputs | B_s−3s | 18s+12<=N |

All minimizing subspaces in these ranges are, modulo a common linear gauge, the coordinate span of s named nonzero points. Their exact combinatorial equality conditions appear below. In ternary rank four N=81 and s=3, four independent phases cost different budgets depending on s: for s=3 the ordered, unordered, merged and fully punctured counts are 696,351,345,342; for s=4 the ordered/unordered are 916/468 and merged is 460 (the last punctured formula is outside the stated s=4 sufficient range). These are erasure counts, not second individual weights.

## Coordinate support: exact union count

For a set S of s nonzero names define
```
T = #{(a,b) in S^2 : a+b in S};
d = #{a in S : 2a in S};
r = number of antipodal pairs contained in S.
```
Independent coordinate indicators on S give a valid phase subspace: no nonzero linear function can be supported on a set this small. For x,y nonzero, each role in S has a nonzero coefficient; the only duplicate role is x=y, whose coefficient 2 is nonzero. Hence union support is exactly the rows that touch S.

In the ordered bank the three incidence marginals sum to s(3N−4); double intersections sum to s²+2s(s−1), and the triple intersection is T. Thus
```
U_ordered = 2 B_s − 2s + T.
```
The diagonal union has size |S ∪ (S/2)|=2s−d. Merging (x,y) and (y,x) adds half that count back after halving. Omitting diagonals subtracts it. Omitting also the antipodal input pairs subtracts s−r. Consequently
```
U_unordered = B_s + (T−d)/2;
U_offdiag   = B_s − 2s + (T+d)/2;
U_distinct  = B_s − 3s + (T+d+2r)/2.
```
Here T>=d because each doubling relation is itself an ordered sum relation. In p>=5 the unordered menu already has no further nonzero projectively proportional rows, by the [merged-bank row classification](https://github.com/eliottcassidy2000/abstract-structures/blob/4b483010981b79a1367ab7935a6a0e182acb2fc1/abstract-concepts/witt-odd-prime-triangle-projective-bank-distance.md). In p=3 each antipodal pair touched by S loses two unordered rows when projectivizing, and d=2r. This gives
```
U_projective,p=3 = B_s − 2s + (T+2r)/2.
```

The ordered optimum requires T=0; unordered/projective p>=5 requires T=d, i.e. no distinct-input sum triple, allowing doubling. Off-diagonal requires T=d=0, distinct-role additionally r=0; ternary projective requires T=r=0. All lower bounds attained simultaneously by an antipode-free sum-free S of the required size: take a nonzero linear functional V→F_p and preimage of labels strictly between p/3 and p/2 (p>=5), or the residue 1 for p=3, then any s of that set. The available set has size >=N/18; x+y lies strictly outside it and inverses are absent.

## One common gauge: not s separate majority decisions

Let F:V→F_p^s collect representatives of a basis of a competing erased subspace, F(0)=0. A report fails exactly when the vector δF is nonzero. Let E be the ordered-bank failure count and ε=E/N². The same majority argument as the individual-distance proof works over this vector alphabet. For fixed x, the two differences F(x+y)−F(y), F(x+y+z)−F(y+z) agree unless one of the ordered reports at (x+y,z),(y,z) fails. Independent samples thus collide with probability >=1−2ε, and the largest atom is a unique majority for ε<1/6. Choosing this majority L(x), the three statements needed to add x,x' hold simultaneously for some y because 6ε<1. Therefore L is additive. After subtracting L, at most h<=ε N/(1−2ε) points are nonzero.

A competitive subspace at the claimed threshold has E<=3sN+uN. Here u=0 for the full ordered, unordered and p>=5 projective menus; u=1 for off-diagonal and p=3 projective; u=2 for distinct-role. Indeed each deleted diagonal contributes at most one ordered failure, and the antipodal deletion at most N−1 more; the ternary merge has ordered multiplicity four on at most (N−1)/2 classes. The displayed ranges give ε<1/6 by the strict negative linear/quadratic terms in the candidate thresholds. They also give h<N/4. This is one gauge for the whole vector space, not a choice that can vary from basis vector to basis vector.

## Exclude larger sparse supports by charging gains and losses

The nonzero vectors F−L span F_p^s, otherwise a basis combination would be linear, contradicting independence modulo gauge. Choose s support positions S0 carrying a vector basis, and let t=h−s extra positions R. The coordinate subspace on S0 has ordered union U0>=2B_s−2s.

If a row touching S0 does not touch R, the actual vector report fails: at least one nonzero coefficient of an independent vector remains. Relative to U0, lost rows therefore touch S0 *and* R, at most 6st (six assignments of two distinct roles; each prescribed pair fixes the ordered input). The rows with exactly one role in R number at least 3tN−6t² by inclusion–exclusion; excluding those touching S0 costs another <=6st. These gained rows were not counted in U0 and must fail. Thus
```
E >= (2B_s−2s) + 3t(N−2h−2s).
```
If t>0 this is strictly stronger than the candidate ordered bound because h<N/4, s<=N/18.

For unordered input pairs or p>=5 projective, physical weight >=E/2. If t>0 the gain above (2B_s−2s)/2 is >s, excluding a competing weight <=B_s. For off-diagonal and p=3 projective, weight >=E/2−h, since all failed diagonals touch at most 2h distinct x, or failed antipodal classes touch at most h pairs. For distinct roles, weight >=E/2−2h, adding the at-most-h antipodal failures. Comparing with B_s−2s or B_s−3s respectively, the excess when t>0 is
```
t [ (3/2)(N−2h−2s) − 1 ]  or
t [ (3/2)(N−2h−2s) − 2 ],
```
strictly positive in the ranges. Hence in every case h=s, so the vector basis rows are the coordinate subspace in this gauge and the previous exact counts quantify equality. No independence assumption on reports or minimum-codeword support union was used.

## Physical support replay

The following checks the five exact count formulas on 1,140 seeded supports over nine groups, scanning 20,655,060 ordered addresses. This replay is a support identity check, not an exhaustive generalized-subspace search; the gauge proof supplies the universal lower bound.
```js
function test(p,r,s,seed){
 const N=p**r, add=(a,b)=>{let c=0,q=1;while(q<N){c+=((a%p+b%p)%p)*q;a=Math.floor(a/p);b=Math.floor(b/p);q*=p}return c}, neg=a=>{let c=0,q=1;while(q<N){c+=((p-a%p)%p)*q;a=Math.floor(a/p);q*=p}return c};
 let R=seed>>>0;const rng=()=>{R=(Math.imul(R,1664525)+1013904223)>>>0;return R};let S=new Set();while(S.size<s)S.add(1+rng()%(N-1));
 let T=0,t2=0,opp=0;for(let x of S){if(S.has(add(x,x)))t2++;if(S.has(neg(x)))opp++;for(let y of S)if(S.has(add(x,y)))T++}opp/=2;
 let O=0,U=0,F=0,G=0,M=0;
 for(let x=1;x<N;x++)for(let y=1;y<N;y++){let z=add(x,y);if(!S.has(x)&&!S.has(y)&&!S.has(z))continue;O++;if(x>y)continue;U++;if(x!==y)F++;if(x!==y&&z!==0)G++;if(p!==3||((x!==y)&&(z!==0))||(z===0))M++;}
 let E=s*(3*N-2)-3*s*s+T,EU=(3*s*N-3*s*s+T-t2)/2,EF=(3*s*N-3*s*s-4*s+T+t2)/2,EG=EF-s+opp,EM=p===3?EU-2*(s-opp):EU;
 if([O,U,F,G,M].some((a,i)=>a!==[E,EU,EF,EG,EM][i]))throw Error(JSON.stringify({p,r,s,T,t2,opp,O,U,F,G,M,E,EU,EF,EG,EM}));
 return N*N;}

let n=0,rows=0;
for(let [p,r] of [[3,3],[3,4],[3,5],[5,2],[7,2],[19,1],[37,1],[79,1],[127,1]])
 for(let s=1;s<=Math.min(12,Math.floor(p**r/9));s++)
  for(let j=0;j<20;j++){rows+=test(p,r,s,12345+j*100+s);n++}
if(n!==1140||rows!==20655060)throw Error('census');
```

Three archive lenses:
* [Golay–Dynkin tripling construction](https://github.com/eliottcassidy2000/math/commit/52900edf798a83f10987e0b5393d6213c379481b): three binary constituent codes are glued by named constraints, not a direct product. Here the three roles have distinct pair/triple overlap counts and the physical quotient changes them.
* [Mordell–Tornheim locked-sector tail](https://github.com/eliottcassidy2000/math/commit/57e308ca98ff96b1623afedd76bd88ac8d4098bc): a three-index sum has an exact overlap structure not visible in separate marginals. Our finite triple T is explicitly the leftover ordered Schur count, not an analytic zeta identity.
* [Square determinant of tournament I+2A](https://github.com/eliottcassidy2000/math/commit/92901c5f2c595fb3a4ee179df9895bb6a3ad3a7d): the old skew-plus-rank-one reduction reads a gauge-independent invariant. Here the common linear gauge is fixed before pricing vector support and proportionality of physical rows.

This is a finite oriented p-option comparison theorem with exact erasure capacities. It does not establish descent between different arithmetic primes.
