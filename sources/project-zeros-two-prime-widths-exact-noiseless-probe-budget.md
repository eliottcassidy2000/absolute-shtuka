# Exact probe budget for widths involving at most two primes

The [prime-power cut criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a33b3504076bddacc79ff4c3f0ee2fa21cdc30e/sources/project-zeros-commensurate-moment-tomography-prime-power-cut-code.md) says that exact pair reports identify a chart if the probe graph is connected and remains connected on the widths divisible by each prime power. Pair reports here are the oriented differences modulo the gcd obtained from the covariance and signed cubic. A spanning tree can fail on crossing layers. The following exact optimum allows crossing and **arbitrary prime exponents**, assuming every individual width uses at most two distinct primes.

Construct a simple graph K on the primes appearing in the widths. Put p–q in K if some width has prime support exactly {p,q}; repeat the edge only once, regardless of how many such widths or which exponents occur. Isolated prime vertices count. Let β(K)=|E(K)|−|V(K)|+#components(K), with β=0 for empty K. For n≥1 named widths the exact noiseless pair budget is

    n − 1 + β(K).

Widths equal to 1 are allowed. Thus the only excess over a tree is the cycle rank of the **prime support graph**, not the orders of the prime powers, the number of repeated supports, or the length of the largest prime clock. For (6,10,15), the prime support graph is a triangle and all three pair probes are required. The same budget is valid with arbitrary exponents in those three pair supports.

## Lower bound

Let S_p be the widths divisible by p, and let X_pq be the widths with support exactly {p,q}. For each p choose a spanning tree on S_p from an identifying panel. A pair can lie in at most two chosen trees. If it is used twice, its endpoints lie in the same X_pq. The common edges of two trees on that fiber cannot contain a cycle, so at most |X_pq|−1 comparisons are double-counted. Consequently at least

    Σ_p(|S_p|−1) − Σ_(pq in K)(|X_pq|−1)

edges are already used by these trees. If there are c components in the overlap graph of the widths (adjacency defined by sharing a prime, and widths 1 isolated), then at least c−1 further probes must link them. This argument does not assume that an arbitrary cycle inside a pair fiber can be deleted without destroying a higher-power read; it counts overlap of chosen forests only.

## Construction for every exponent profile

Within each pair fiber X_pq, sort the widths by nonincreasing p-exponent. Attach each new width to an earlier width of maximal q-exponent. Every upper set of the p-exponents is connected because it is a prefix, and every upper set of the q-exponents is connected because a newly added member can always attach to the current maximum if that set already has an earlier member. So one tree works for **both** prime-power filtrations, without assuming the two exponent orders agree. Treat widths with a single prime in their support (or none) as singleton groups.

For each p choose one p-maximal representative in every group containing p. Join these representatives by a star at a maximum p-exponent among them. At every power p^a, the part of a group that survives is connected to its representative, and every surviving representative is joined directly to the hub. These new comparisons are used for just the one common prime. Finally join the c overlap components by c−1 arbitrary probes. This meets the lower bound.

For the count, contract each pair fiber to a group, keep each singleton group, and form the bipartite incidence graph of groups and primes. Its cycle rank is that of K: the pair groups subdivide edges, the one-prime groups are leaves, and prime-free groups are isolated. If there are g groups, s primes and I incidences, the construction uses (n−g)+(I−s)+(c−1)=n−1+β(K).

This gives a tractable slice complementary to the [nested-layer budgets and arbitrary-width phase probe graph](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6075a4559944d058e044aefb5af3d4227bba320e/sources/project-zeros-arbitrary-grid-oriented-phase-probe-graph.md). It prices the experiment once a same-source phase chart exists. It does not say the Lean prime comparisons supply enough pair reports or that this formula extends to three-prime supports or corrupted reports.

## Integer replay

The check builds the claimed panel and exhausts all smaller undirected panels on 144 small exponent assignments, including repeated supports, crossing exponent orders, and disconnected overlap sets.

```js
let seed=0x2889cd, tests=0;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
const makeDSU=n=>{const p=Array.from({length:n},(_,i)=>i);const root=x=>p[x]===x?x:(p[x]=root(p[x]));return {root,join:(x,y)=>p[root(x)]=root(y)};};
for(let trial=0;trial<144;trial++){
 const n=2+(trial%5),P=4,A=Array.from({length:n},()=>Array(P).fill(0));
 for(const u of A){const a=rnd(P),b=(a+1+rnd(P-1))%P;u[a]=rnd(4);u[b]=rnd(4);}
 const buckets=new Map(),groups=[];
 for(let i=0;i<n;i++){
  const pp=A[i].flatMap((a,p)=>a?[p]:[]);
  if(pp.length!==2){groups.push({pp,vs:[i]});continue;}
  const key=pp.join(),g=buckets.get(key)||{pp,vs:[]};if(!buckets.has(key)){buckets.set(key,g);groups.push(g);}
  g.vs.push(i);
 }
 const pp=Array.from({length:P},(_,p)=>p).filter(p=>A.some(u=>u[p]));
 const H=makeDSU(groups.length+P);let incidence=0;groups.forEach(({pp},j)=>pp.forEach(p=>{H.join(j,groups.length+p);incidence++;}));
 const reps=[...new Map(groups.map((g,j)=>[H.root(j),g.vs[0]])).values()];
 const lo=n-1+incidence-groups.length-pp.length+reps.length,E=new Map();
 const add=(x,y)=>E.set([Math.min(x,y),Math.max(x,y)].join(),[x,y]);
 for(const {pp,vs} of groups)if(pp.length===2&&vs.length>1){
  const [p,q]=pp,L=vs.slice().sort((x,y)=>A[y][p]-A[x][p]);let h=L[0];
  for(const v of L.slice(1)){add(v,h);if(A[v][q]>A[h][q])h=v;}
 }
 for(const p of pp){
  const r=groups.filter(g=>g.pp.includes(p)).map(g=>g.vs.reduce((x,y)=>A[x][p]>=A[y][p]?x:y)).sort((x,y)=>A[y][p]-A[x][p]);
  for(const v of r.slice(1))add(v,r[0]);
 }
 for(const v of reps.slice(1))add(v,reps[0]);
 const req=[Array.from({length:n},(_,i)=>i)];
 for(const p of pp)for(let k=1;k<=3;k++){const ids=req[0].filter(i=>A[i][p]>=k);if(ids.length>1)req.push(ids);}
 function ok(edges){for(const S of req){const f=makeDSU(n),B=new Set(S);for(const [x,y] of edges)if(B.has(x)&&B.has(y))f.join(x,y);if(S.some(x=>f.root(x)!==f.root(S[0])))return false;}return true;}
 if(E.size!==lo||!ok([...E.values()]))throw Error([A,E.size,lo]);
 const all=req[0].flatMap(i=>req[0].filter(j=>j>i).map(j=>[i,j]));
 for(let m=0;m<1<<all.length;m++){
  let k=0;for(let s=m;s;s&=s-1)k++;if(k>=lo)continue;
  if(ok(all.filter((_,j)=>m>>j&1)))throw Error([A,"better",lo,k]);
 }
 tests++;
}
if(tests!==144)throw Error("coverage");
```
