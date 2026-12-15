# Distinct native pair banks at distances one, two, and three

Work in the equal native rank d, peak 2d comparison model. A bank uses each singleton and each unordered pair at most once, untagged, as in [Shannon's simple circulants](https://github.com/eliottcassidy2000/math/blob/fe9ffac2444b99e98c2ded5a7d87a1dddc32bf81/research/project04-native-distinct-circulant-pair-bank.md). For target distance h=1,2,3, the minimum rank at any feasible exact report count R is
`d max(hg,2R−g)`
on g named factors. The feasible R range ends at g(g+1)/2 and starts at:
- h=1: g, for g≥1;
- h=2: g+1, for g≥2; impossible for g=1;
- h=3: 6,7,9,10,11,13 for g=3,4,5,6,7,8 respectively; ceil(3g/2) for g≥9; impossible for g≤2.

The h=3 frontier independently matches [Weil's distinct-bank proof](https://github.com/eliottcassidy2000/math/blob/4b16db7f71274512ffd3730a569445ae6d99be26/research/weil_project04_distinct_distance_three_address_rank_tradeoff.md). Here a single triangle expansion transports a matching that attains every intermediate report count. The h=2 parity transition needs a different move.

## Lower bounds and the distance-two parity transition

A difference at only one name forces at least h incidences at every name, so total rank is at least hgd; at most g of the R reports are singletons, giving the other lower bound. At h=2, R=g would force an ordinary 2-regular graph; alternating signs in one component detect at most one edge. A path with the two endpoint singletons detects every nonzero signed vector at least twice: add a fixed-zero exterior to the path and count the exits of its nonzero support. Start here at rank 2gd. Split a maximum matching of the internal path into endpoint singleton reads. Splitting never decreases the distance, since a nonzero pair sum implies at least one nonzero singleton, and all split endpoints were previously unmarked. For even g this fills every singleton; for odd g it leaves one internal name unmarked at R=(3g−1)/2. Add that singleton (one report and d rank), then add unused pairs (one report and 2d rank) until the menu is full. For h=1 simply start with all singletons.

## Distance three by matching-preserving expansion

For h=3, the [repeatable-bank lower bounds](https://github.com/eliottcassidy2000/math/blob/32232493c706269b896bcf870bc6fd7d8d7ed504/research/project04-distance-three-native-peak-two-all-orders.md) already give the stated minimum counts, including the finite exceptions when excess total rank is allowed. Impossibility when g≤2 also follows from each name having at most g distinct available reports.

The seed rows below list singletons S, pair edges E, and a matching M covering exactly the names not in S. Use E and S to attain the initial report count at rank 3gd; splitting any number of edges of M gives all counts through the all-singleton point when M covers the unmarked names. The all-singleton point has every name marked, not a bank without pairs. After it, add unused pairs.

```
g | S   | E                                           | M
3 | 012 | 01 02 12                                    | empty
4 | 01  | 02 03 12 13 23                              | 23
6 | 01  | 01 02 13 24 25 34 35 45                     | 24 35
7 | 6   | 01 02 03 12 13 24 35 45 46 56               | 01 24 35
8 | 01  | 01 02 13 23 24 35 46 47 56 57 67            | 23 46 57
10|     | 01 02 03 12 13 24 35 45 46 57 68 69 78 79 89| 01 24 35 68 79
```

At g=5 the minimum bank is K_(2,3) with a singleton on each of the three degree-two names. Add the fixed-zero exterior attached to those three names to obtain K_(3,3); every nonempty support cut thus detects at least three. The next report count, ten, uses a 5-cycle plus all five singletons. Beyond ten add pairs.

For odd g≥7 or even g≥10, expand any matched unmarked name to a triangle, attaching the three old external edges to three different new names. The signed-support proof is as in the repeatable frontier: if all three new signs agree, use their value at the old name (constant nonzero already gives three triangle detections); if two signs agree use their repeated value and the triangle compensates at least one lost external detection; if all three differ use a nonzero value and the triangle compensates at least two. In the lone-nonzero edge case where the contracted signed vector becomes zero, two triangle detections and the nonzero name's external edge suffice. The new edges stay distinct. Keep the old matching's external edge at the attached new name and pair the other two new names along their triangle edge. This proves that **the same expansion preserves the matching certificate**, giving every feasible address count and the claimed rank from the two parity seeds.

## Replay of the finite seeds

```js
function valid(n,E,S){
 const one=new Set(S),all=(1<<n)-1;
 for(let m=1;m<=all;m++){
  let c=S.filter(i=>m>>i&1).length+E.filter(([i,j])=>(m>>i^m>>j)&1).length;
  if(c>=3)continue;
  const Q=E.filter(([i,j])=>(m>>i&1)&&(m>>j&1));
  for(let y=m;;y=(y-1)&m){
   if(c+Q.filter(([i,j])=>!((y>>i^y>>j)&1)).length<3)return false;
   if(!y)break;
  }
 }return true;
}
function matching(n,E,S){
 let m=((1<<n)-1)-S.reduce((a,i)=>a+(1<<i),0);
 function f(z){if(!z)return [];const i=Math.log2(z&-z);for(const [a,b] of E){const j=a===i?b:b===i?a:-1;if(j>=0&&(z>>j&1)){const t=f(z^(1<<i)^(1<<j));if(t)return [[i,j],...t]}}}
 return f(m);
}
const rows=[
[3,"012","01 02 12"],[4,"01","02 03 12 13 23"],[6,"01","01 02 13 24 25 34 35 45"],
[7,"6","01 02 03 12 13 24 35 45 46 56"],
[8,"01","01 02 13 23 24 35 46 47 56 57 67"],
[10,"","01 02 03 12 13 24 35 45 46 57 68 69 78 79 89"]];
for(const [n,s,e] of rows){
 const S=[...s].map(Number),E=e.split(" ").map(x=>[...x].map(Number));
 if(!valid(n,E,S)||!matching(n,E,S))throw Error(n);
}
```

Three older parallels: [Clebsch cut-space Cayley](https://github.com/eliottcassidy2000/math/blob/f22284c4100fe9f9a23169122e588acf11ce5143/04-computation/cut_side_classical_macmini_S40.py) separates cut coordinates from cycle data, as the pair bank must separate a support cut from same-sign edges; [the forbidden tournament coefficient lattice](https://github.com/eliottcassidy2000/math/blob/8081fe5eccdf2182525c76dbb4f481b3f71d3461/04-computation/alpha2_gaps.py) is another setting where an incidence bound need not be realizable; [the separated-pair parity correction](https://github.com/eliottcassidy2000/math/blob/5c4b34837d609b172432be39ec0eb70b9e9f2943/04-computation/gk_k4_patterns_s112.py) motivates retaining a named parity residue at the transition instead of averaging it out.

This is a finite native comparison result, not a Lean rebuild or an absolute-shtuka construction.
