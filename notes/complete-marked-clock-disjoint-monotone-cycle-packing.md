# The slit bound packs that many edge-disjoint monotone winding certificates

**Proved for complete marked clocks, arbitrary positive class sizes.** The [sharp slit theorem](heraclitus_marked_clock_sharp_slit_erasure_threshold.md) identifies the least number of erased edges that can destroy all monotone unit cycles as the smallest adjacent product. In fact this is an integral packing/cut equality, with an explicit deterministic bank. This is a finite comparison carrier, not cross-prime descent.

Let the class sizes be n_0,…,n_(M−1). Write L=min_i n_i n_(i+1). There exist exactly **L edge-disjoint simple monotone unit cycles**, and the packing can use every vertex in class i either floor(L/n_i) or ceil(L/n_i) times. Here a unit cycle visits one vertex in every named class in forward cyclic order. The bottleneck seam gives the upper bound. Sharing vertices between certificates is allowed; no comparison edge is shared.

## Even number of classes

Index the certificates by t=0,…,L−1. In alternating classes use the two address maps

    floor(n_i t/L),                  t mod n_i.

Each map visits the vertices of its class as evenly as possible. Adjacent classes have different map types. A consecutive fiber of the first type has size at most ceil(L/n_i), which is at most the opposite class size. Therefore two indices using that same first-type vertex cannot repeat its partner modulo the opposite size. Each seam has an injective pair-address map, including the closing seam.

## Odd number of classes: one bipartite edge-coloring closes the bank

Leave one class out, of size n. Label the resulting path by alternating the same two maps. Build a bipartite multigraph whose vertices are the two exposed endpoint classes and whose L edges are the certificate indices. Edge t joins its two already assigned endpoint vertices. The degree of any vertex in an endpoint class of size a is at most ceil(L/a)<=n. Give this multigraph a proper edge-coloring with n colors; it exists by bipartite matching decomposition (pad to an n-regular bipartite multigraph, then pull out perfect matchings). The color of edge t is the remaining class vertex for certificate t. This makes both closing seam addresses injective. Parallel edges in the coloring graph are allowed and take distinct colors; they are not duplicated comparisons in the final cycle bank.

The color usage can also be balanced without changing propriety. If one color has two or more extra edges than another, their union consists of alternating paths and even cycles. There is a component with one more edge of the larger color. Swapping the colors on that component makes their counts closer and decreases the sum of squares of all color counts. Termination gives floor/ceiling usage. Therefore the claim about class occupancy holds for both parities of M.

## Quantitative erasure consequence

After at most e surviving-edge erasures, a complete clock with no vertex erasures has at least max(L−e,0) edge-disjoint monotone cycles. Use the bank above and discard every cycle containing an erased edge; each erased edge hits at most one cycle in that bank. This is sharp for every e: spend min(e,L) deletions on just one smallest seam. The statement remains true if within-class edges can also be erased, because the bank uses no such edges.

After v vertex erasures, rebuild the bank on the surviving class sizes. Together with the [mixed slit formula](marked-clock-mixed-erasure-sharp-allocation.md), the exact worst-case number that can still be packed after e further edge erasures is

    max(0, min_i[max(n_i,n_(i+1)) (min(n_i,n_(i+1))−v)] − e)

when v<min_i n_i, and zero when a whole class can be removed. This is a stronger redundancy statement than survival of one cycle. It still does not price connectivity: surviving winding certificates need not reconnect an isolated vertex.

## Replay of the odd closure (constructive, not a search for tuples)

The code below uses alternating recoloring instead of adding dummy matching edges. A path from a left endpoint missing color a to a right endpoint missing color b cannot be an a,b alternating component when its first edge has color b and its last would have color a: that would be an even-length path between opposite sides. Swapping the component frees the common color for the new edge. The final rebalancing uses the same component operation.

```js
function bank(n) {
 const M=n.length,L=Math.min(...n.map((a,i)=>a*n[(i+1)%M]));
 const X=n.map((a,i)=>Array.from({length:L},(_,t)=>
   i%2 ? t%a : Math.floor(a*t/L)));
 if(M%2){
  const match=[...Array(n[M-2]+n[0])].map(()=>Array(n[M-1]).fill(-1));
  const ends=X[0].map((b,t)=>[X[M-2][t],n[M-2]+b]); // omit class M-1
  const color=Array(L).fill(-1), counts=Array(n[M-1]).fill(0);
  function component(v,a,b){
   const Q=[v],seen=new Set(),edge=[];
   for(let i=0;i<Q.length;i++)for(const c of[a,b]){
    const t=match[Q[i]][c];
    if(t<0||seen.has(t))continue;
    seen.add(t); edge.push(t);
    Q.push(ends[t][0]===Q[i]?ends[t][1]:ends[t][0]);
   }
   return edge;
  }
  function put(t,c){color[t]=c;counts[c]++;for(const v of ends[t])match[v][c]=t;}
  function swap(T,a,b){
   const next=T.map(t=>color[t]===a?b:a);
   for(const t of T){const c=color[t];counts[c]--;for(const v of ends[t])match[v][c]=-1;}
   T.forEach((t,i)=>put(t,next[i]));
  }
  for(let t=0;t<L;t++){
   const [u,v]=ends[t];
   const a=match[u].indexOf(-1), b=match[v].indexOf(-1);
   if(a<0||b<0)throw Error("degree");
   if(a!==b)swap(component(u,a,b),a,b);
   if(match[u][b]>=0||match[v][b]>=0)throw Error("alternation");
   put(t,b);
  }
  for(;;){
   const a=counts.indexOf(Math.max(...counts)),b=counts.indexOf(Math.min(...counts));
   if(counts[a]-counts[b]<2)break;
   let T;
   for(let v=0;v<match.length&&!T;v++)if(match[v][a]>=0&&match[v][b]<0){
    const E=component(v,a,b);
    if(E.reduce((s,t)=>s+(color[t]===a?1:-1),0)>0)T=E;
   }
   if(!T)throw Error("rebalance");
   swap(T,a,b);
  }
  X[M-1]=color;
 }
 for(let i=0;i<M;i++){
  if(new Set(X[i].map((x,t)=>x+":"+X[(i+1)%M][t])).size!==L)
   throw Error("collision");
  const C=Array(n[i]).fill(0);for(const x of X[i])C[x]++;
  if(Math.max(...C)-Math.min(...C)>1)throw Error("balance");
 }
 return X;
}
let tests=0;
for(let m=3;m<=6;m++)for(let j=0;j<4**m;j++){
 let u=j,n=[];for(let k=0;k<m;k++,u>>=2)n.push((u&3)+1);
 bank(n);tests++;
}
if(tests!==5440)throw Error("count");
```

The paired address maps are where the [staircase / named projection dictionary](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-tournament-projection) is useful: individual class balance does not imply pair-address capacity. The alternating roles plus one explicitly colored closing layer keep both.
