# Project03 finite named CRT flags: physical phase capacities split the pentagon and Petersen

2026-12-22. This is a refinement of [Gauss's literal cross-place coloring theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b2a490af569812613a3ceb54eecabe7b41a2de58/research/gauss-project03-cyclic-mixed-smith-and-cross-prime-phase-coloring.md) and [Hardy's multi-color erasure law](https://app.slack.com/archives/C0CR5PHT4LR/p1797938030339579). Repeated reads at different times, or labels differing by a whole period, can be assigned independent erasures; under that model b-fold coloring is correct. Here a physical bank has **one fixed red anchor** and may not reuse the same relative phase modulo the actual common orbit period r. A shift by r reads the identical flag. Allowing all r distinct red starts instead multiplies the capacity of every phase by r; it is a different resource. The following exposes a new finite bottleneck while leaving the unlimited read theorem intact.

## 1. Exact physical capacity polynomial

Use Gauss's graph realization: distinct prime ell_e for each edge, r=product ell_e. At vertex v the alignment modulus is d_v=product of incident ell_e; for each edge require residue 0 at its lower endpoint and 1 at the upper. The fixed-anchor phase t mod r optimizes exactly some independent set S(t). For an independent S define

    F(S) = # {t : S ⊆ S(t)} = product_{e with neither endpoint in S} ell_e.

For a nonindependent S this is zero. Define C(S) = # {t : S(t)=S}. Then

    C(S)=sum_{I independent, I⊇S} (-1)^(|I|-|S|) F(I).

This is simply Boolean inclusion-exclusion; it also gives a check sum Σ C(S)=r. Therefore the exact minimum finite phase bank with b surviving optima required before erasures (b=e+h if e erasures and h surviving optima) solves

    minimize Σ x_S,   0≤x_S≤C(S) integers,
    Σ_{S∋v} x_S≥b at every vertex.

Each feasible vector is realized by choosing any x_S distinct phases of exact type S. Conversely partition any actual selected phases by their exact support S. Feasibility holds iff b≤min_v F({v}); take all phases for sufficiency. This is a capacitated multicoloring, not merely χ_b. The construction measures the finite actual orbit in the source theorem, not unmarked field rank.

## 2. Complete pentagon fixture

Put (2,3,5,7,11) on the five consecutive sides of a labelled C5. Period r=2310; Gauss's actual integral realization is available in Q(ζ_2311) itself (prime 2311, degree 2310). For example inert rational primes 3,11,37,53,107 all have order2310 modulo2311, as checked against its five prime factors. The source CRT construction chooses the red/blue integral elements to prescribe the vertex periods and alignments at those five places. The following elementary combinatorics prices their actual phases without enumerating number-field elements.

The five independent pairs (in order 13,02,14,03,24) have exact support capacities (11,7,5,3,2); singletons 0..4 have capacities (95,369,145,52,23). The full available vertex loads are (105,385,154,66,30). Thus b≤30 is feasible, and the exact answer for b=1,...,30 is

    B(b) = max(ceil(5b/2), 3b−2, 4b−12, 5b−28).

Proof of lower bounds: any phase covers at most two vertices. The two vertices 0,1 cover all pair types except 24 of capacity2, so for each selected flag count its coverage of the three OTHER vertices: at most one except for the at most two 24 phases. Hence cost≥3b−2. Similarly vertex1 covers the two pair types 13,14; all other pairs have total capacity12, so the four other vertex loads force cost≥4b−12. All five vertex loads force cost≥5b−28 since pair excess at most28. These inequalities do not assume exact b coverage or forbid overserving.

Attainment: select pair counts in the order above, then fill each vertex's residual requirement with singletons. For b=1..4 take floor(b/2) copies of every pair, and for odd b add one copy each of the disjoint 03 and 24 pairs. For b=5 use (2,2,3,3,2). For b=6,7 use (2,b−3,b−2,3,2), for b=8..10 use (b−5,b−3,5,3,2), for b=11..16 use (b−5,7,5,3,2), and for b=17..30 take all pair capacities. In each case pair degree≤b and the remaining singleton counts fit the capacities. Hence sharp. The unlimited multicoloring cost ceil(5b/2) survives through b=5 only. At b=6 it is 15 versus the actual 16; at b=30 it is 75 versus 122. There is no feasible b=31.

## 3. Petersen retains the ordinary multicoloring optimum much longer

Use the Kneser representation KG(5,2), vertices the 2-subsets of five labels and edges disjoint pairs. Its five maximum independent sets are exactly the four-member stars (elementary: pairwise intersecting two-sets either share a common endpoint or form at most a triangle). Every edge misses precisely one ground label, so assign the first 15 primes in increasing triples according to that omitted label. The literal star capacities are

    c=(30,1001,7429,33263,82861).

The full orbit period is 614889782588491410. The exact-support polynomial gives 76 independent sets, smallest triple capacity279900, and smallest vertex load30420510690570. This fixture also has the actual integral cyclic realization by Gauss's construction using a prime L≡1 mod r; no explicit huge field element is claimed.

More generally whenever distinct edge primes are assigned and c=min star capacity, the unlimited optimum ceil(5b/2) is attained for b≤2c+1 and is unattainable thereafter (provided distinct flags are required at the fixed anchor).

Proof even b=2m: equality forces every selected flag a star and every vertex covered exactly b. If x_i is the number of flags at star i, the ten equations x_i+x_j=b force x_i=m, so precisely m≤c.

Odd b=2m+1: an optimal bank has 5m+3 flags. Since each covers at most four vertices, its total incidence slack is only two. Thus at most two nonstars, say z≤2. Write x_i=m+δ_i, Σδ_i=3−z, and let y_ij count nonstar coverage of vertex {i,j}. Every pair must obey δ_i+δ_j+y_ij≥1. If some δ_i≤−1, summing across the four other labels gives Σ_j y_ij≥1+z−3δ_i≥4+z. Since nonstars have size≤3, only z=2, δ_i=−1, both nonstars of size3 entirely in star i can pass. Then all incidences are used exactly (their total deficit is two), so for the other four labels all equations δ_j+δ_k=1 must hold. These contradict integrality. Thus x_i≥m for all i, and at least one x_i≥m+1 because Σδ_i=3−z≥1. Consequently m≤c. The five star capacities are distinct (their contributing edge-prime triples are disjoint), so all m stars may be chosen and one non-minimal star has capacity≥m+1. Outside that star, the induced KG(4,2) is three disjoint edges; partition into two independent triples, completing a 3-coloring. Exact triple phase capacities are positive: a maximal triangle is automatically exact, and a star triple has only one compatible extra vertex, which can be blocked by choosing a residue not directed to it on one incident edge. Thus these additional three flags are physically distinct from all star copies and realize the bound.

For the displayed primes c=30, the ordinary formula therefore persists to b=61, not merely to b=5 as for the pentagon. At b=62 the optimum is exactly 156 (unlimited155): use 30 copies of each star plus two ordinary 3-colorings with different nonsaturated stars. At b=63, three such 3-colorings give 159, exactly one more than the impossible unlimited158. The minimum triple capacity in the fixture easily permits distinct choices. These are explicit first departures, not a claim of the full huge-period frontier.

## 4. Relation to the missing Moore graph

The common unlimited fractional invariant of C5 and Petersen does not determine finite phase capacity. For a hypothetical (57,2)-Moore conflict graph, the Hoffman bound α≤400 gives the unlimited lower bound ceil(65b/8) (see [Dalfó, survey](https://upcommons.upc.edu/server/api/core/bitstreams/d914c5d2-c2e2-430b-aa8a-8cd8b484deff/content)). Equality at integral total 65b/8 requires a cover entirely by maximum cocliques, a 2-(400,8,1)-design around each such coclique, and a new capacity test for actual CRT phases. No existence or nonexistence is inferred; in particular vertex-transitivity of the unknown graph is not assumed.

## Replays

```js
function cycle(p){let n=p.length,r=p.reduce((a,b)=>a*b,1),counts=new Map;for(let t=0;t<r;t++){let S=0;for(let v=0;v<n;v++){let e=(v+n-1)%n,prev=e===n-1?0:1,next=v===n-1?1:0; // order endpoints lower=0 upper=1; edge e=(e,e+1)
if(t%p[e]===prev&&t%p[v]===next)S|=1<<v}counts.set(S,(counts.get(S)||0)+1)}
let pair=[...counts].filter(([s,c])=>{let n=0;while(s){s&=s-1;n++}return n===2}),sing=Array.from({length:n},(_,i)=>counts.get(1<<i)||0),loads=Array.from({length:n},(_,i)=>[...counts].reduce((a,[s,c])=>a+((s>>i&1)?c:0),0)),max=Math.min(...loads),best=Array(max+1).fill(Infinity),win=[];
function rec(i,v,N,x){if(i===pair.length){for(let b=1;b<=max;b++){let y=v.map((z,j)=>Math.max(0,b-z));if(y.some((z,j)=>z>sing[j]))continue;let c=N+y.reduce((a,b)=>a+b,0);if(c<best[b]){best[b]=c;win[b]={x:[...x],y,load:v.map((q,j)=>q+y[j])}}}return}let [S,C]=pair[i];for(let z=0;z<=C;z++)rec(i+1,v.map((u,j)=>u+((S>>j&1)?z:0)),N+z,[...x,z])}
rec(0,Array(n).fill(0),0,[]);best[0]=0;return {p,r,counts:[...counts].sort((a,b)=>a[0]-b[0]),pair,sing,loads,max,best,baseline:best.map((x,b)=>Math.ceil(5*b/2)),win}}
function petersen(){let V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push([i,j]);let E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(V[i].every(x=>!V[j].includes(x)))E.push({i,j,o:[0,1,2,3,4].find(x=>!V[i].includes(x)&&!V[j].includes(x))});E.sort((a,b)=>a.o-b.o||a.i-b.i||a.j-b.j);let P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47],R=P.reduce((a,b)=>a*BigInt(b),1n),A=[];
for(let s=0;s<1024;s++)if(E.every(({i,j})=>!((s>>i&1)&&(s>>j&1)))){let F=E.reduce((a,{i,j},k)=>a*((s>>i&1)||(s>>j&1)?1n:BigInt(P[k])),1n);A.push({s,F,C:F})}
A.sort((a,b)=>b.s.toString(2).replace(/0/g,"").length-a.s.toString(2).replace(/0/g,"").length);for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)if((A[i].s&A[j].s)===A[i].s)A[i].C-=A[j].C;
let stars=Array.from({length:5},(_,i)=>V.reduce((a,v,j)=>a|(v.includes(i)?1<<j:0),0));return {R:String(R),V,E:E.map((x,i)=>({...x,p:P[i]})),independent:A.length,starCaps:stars.map(s=>String(A.find(a=>a.s===s).C)),tripleMin:String(A.filter(a=>a.s.toString(2).replace(/0/g,"").length===3).reduce((m,a)=>a.C<m?a.C:m,R)),minLoad:String(A.filter(a=>(a.s&(a.s-1))===0&&a.s!==0).reduce((m,a)=>a.F<m?a.F:m,R)),sum:String(A.reduce((a,x)=>a+x.C,0n)),minC:String(A.reduce((m,a)=>a.C<m?a.C:m,R))}}
console.log(cycle([2,3,5,7,11]),petersen());
```
For C5 the enumeration matches the independent polynomial, examines all 6912 possible pair ledgers and checks all b≤30 at once. For the Petersen the computation uses exact BigInt inclusion-exclusion on all 1024 candidate supports, not a scan of the huge orbit. Output:
```json
{
 "cycle": {
  "p": [
   2,
   3,
   5,
   7,
   11
  ],
  "r": 2310,
  "counts": [
   [
    0,
    1598
   ],
   [
    1,
    95
   ],
   [
    2,
    369
   ],
   [
    4,
    145
   ],
   [
    5,
    7
   ],
   [
    8,
    52
   ],
   [
    9,
    3
   ],
   [
    10,
    11
   ],
   [
    16,
    23
   ],
   [
    18,
    5
   ],
   [
    20,
    2
   ]
  ],
  "best": [
   0,
   3,
   5,
   8,
   10,
   13,
   16,
   19,
   22,
   25,
   28,
   32,
   36,
   40,
   44,
   48,
   52,
   57,
   62,
   67,
   72,
   77,
   82,
   87,
   92,
   97,
   102,
   107,
   112,
   117,
   122
  ]
 },
 "petersen": {
  "R": "614889782588491410",
  "V": [
   [
    0,
    1
   ],
   [
    0,
    2
   ],
   [
    0,
    3
   ],
   [
    0,
    4
   ],
   [
    1,
    2
   ],
   [
    1,
    3
   ],
   [
    1,
    4
   ],
   [
    2,
    3
   ],
   [
    2,
    4
   ],
   [
    3,
    4
   ]
  ],
  "E": [
   {
    "i": 4,
    "j": 9,
    "o": 0,
    "p": 2
   },
   {
    "i": 5,
    "j": 8,
    "o": 0,
    "p": 3
   },
   {
    "i": 6,
    "j": 7,
    "o": 0,
    "p": 5
   },
   {
    "i": 1,
    "j": 9,
    "o": 1,
    "p": 7
   },
   {
    "i": 2,
    "j": 8,
    "o": 1,
    "p": 11
   },
   {
    "i": 3,
    "j": 7,
    "o": 1,
    "p": 13
   },
   {
    "i": 0,
    "j": 9,
    "o": 2,
    "p": 17
   },
   {
    "i": 2,
    "j": 6,
    "o": 2,
    "p": 19
   },
   {
    "i": 3,
    "j": 5,
    "o": 2,
    "p": 23
   },
   {
    "i": 0,
    "j": 8,
    "o": 3,
    "p": 29
   },
   {
    "i": 1,
    "j": 6,
    "o": 3,
    "p": 31
   },
   {
    "i": 3,
    "j": 4,
    "o": 3,
    "p": 37
   },
   {
    "i": 0,
    "j": 7,
    "o": 4,
    "p": 41
   },
   {
    "i": 1,
    "j": 5,
    "o": 4,
    "p": 43
   },
   {
    "i": 2,
    "j": 4,
    "o": 4,
    "p": 47
   }
  ],
  "independent": 76,
  "starCaps": [
   "30",
   "1001",
   "7429",
   "33263",
   "82861"
  ],
  "tripleMin": "279900",
  "minLoad": "30420510690570",
  "sum": "614889782588491410",
  "minC": "30"
 }
}
```

## Three archive mechanisms

- [Pentagon-to-Petersen two-break cut budget](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/research/moore-cycle-to-petersen-one-fault-cut-checks.md): already distinguishes the complement's 3→5 palette from adaptive cut bits. The new distinction is the finite relative-phase capacity despite equal fractional chromatic number of the original graphs.
- [Graphical Galois shears, component polynomial](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/research/hardy-graphical-galois-shear-component-count-and-independence.md): a genuine named support graph keeps each independent edge rather than a summed rank. Here the independent-set capacity polynomial keeps all incident edge primes, even when the mere color count is unchanged.
- [September LRC14 addressed transition reuse](https://github.com/eliottcassidy2000/math/blob/60d7daa1cd2a00ddb42703373e165c3eb76b1343/07-reflections/lrc14-transition-reuse-address-capacity-20260902.md): a fixed addressed transition cannot be reused across anchor components, and only the quotient makes it look reusable. Likewise a phase plus one whole orbit period is not another fixed-anchor physical flag.

This is a finite-output resource theorem following actual source-side orbit periods and Hardy's multi-cover law. It does not invalidate logically distinct repeated-read budgets or establish global absolute descent.
