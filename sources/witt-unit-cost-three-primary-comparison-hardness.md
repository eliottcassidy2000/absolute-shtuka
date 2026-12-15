# Three primary supports suffice for unit-cost comparison-bank hardness

The [threshold-overlap test](https://github.com/eliottcassidy2000/math/blob/7e5914e30fff32254ebfc922fe936882c69b83fb/research/witt-clock-exact-overlap-graph-threshold-connectivity_20261215.md) turns the selection task into a marked graph problem: an allowed comparison can be used once, and the chosen edges must induce a connected graph on each required prime-power support. The [weighted three-prime reduction](https://github.com/eliottcassidy2000/math/blob/8c3b7faca81ae55f187351200b55b8b2981565f4/research/witt-clock-bundled-comparison-three-primary-hardness.md) needed additional primes to force free scaffold edges when converted to unit prices. The following uses **exactly three primes at unit cost**. It still requires a specified allowed-pair list; even that list can be bipartite. All clock orders are squarefree divisors of 30.

## Force scaffold edges using the same three supports

Reduce from [perfect three-dimensional matching](https://www2.seas.gwu.edu/~simhaweb/champalg/tsp/papers/KarpOriginal.pdf), with m candidate triples on three parts of size n. If an element has no incidence, output a fixed negative instance with three supports, e.g. two order-30 vertices and no allowed edge. Otherwise name the three primary supports p∈{2,3,5}; for each p let q be its cyclic successor and r the remaining prime. A chart's support labels below specify the prime divisors of its order.

* Give the root o and each triple vertex x_t all three labels. The only optional edges will be o–x_t, one per triple.
* For each element y of part p, give its hub y labels {p,q}. Attach a private stem y–c_y–o with c_y carrying just {q}.
* For each incidence (t,y), replace the original link by a private length-three path x_t–a–b–y, with a carrying {p,r} and b carrying all three labels.

The r-support sees the first two edges of the private incidence path as a dangling chain x_t–a–b: y lacks r, and a,b have no other incident edges. Both edges are bridges even in the full allowed graph induced on r. The q-support sees b–y, but neither edge connecting b back to x_t because a lacks q. All the b's adjacent to y are leaves, and the only q-exit from this star to the rest of that support is its private stem y–c_y–o. Thus b–y and both stem edges are forced bridges in q. **Every scaffold edge is mandatory**, using only the original three primes. There are 9m+6n of them.

Now fix a primary support p. For elements of part p, their active paths join the triples to their individual hubs, and their stems are absent in p because c_y lacks p. For other parts, the gadgets seen in p either dangle from individual triples (where p is the local r), or from the root (where p is the local q). Neither form merges two different hubs of part p or connects a triple to the root. After contracting forced edges in p, the vertices are the root and exactly one component for each element of part p; o–x_t attaches the component for the p-element of t. Therefore, in all three supports simultaneously, the optional edges must cover every element of all three parts. With budget 9m+6n+n this is equivalent to a perfect 3D matching.

The full allowed graph is bipartite: put o, a, and y on one shore, and x_t, b, and c_y on the other. All optional edges share o. A supplied bank can be checked by three connected-component searches, proving membership in NP. The reduction proves hardness of **selecting** the universal bank, not testing it, and does not say the released Lean completion requires this optimization or that the reduction proves polynomial hierarchy noncollapse.

The structural difference from [a signed comparison graph with a marked cycle gain](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/comparison-graph-gcd-holonomy-and-vertical-torsion.md) is deliberate: here a bridge has to be certified in one named primary support, not in the union. The same physical pair can help all three rank constraints even when each forcing branch is invisible to the comparison it protects.

## Finite replay

Enumerating the 193 labeled 2-by-2-by-2 nondegenerate triple instances checks 6,160 optional banks and 10,164 single scaffold-edge deletions against the actual induced connectivity.

```js
function replay() {
 const all=Array.from({length:8},(_,i)=>[(i>>2)&1,(i>>1)&1,i&1]);
 let cases=0,optionalBanks=0,forcedTrials=0;
 for(let set=1;set<256;set++){
   const T=all.filter((_,i)=>set&(1<<i));
   if([0,1,2].some(j=>!T.some(t=>t[j]===0)||!T.some(t=>t[j]===1)))continue;
   const V=[7], edges=[], scaffold=[], opt=[];
   const vertex=o=>(V.push(o),V.length-1);
   const edge=(u,v,forced)=>{
      const i=edges.length;edges.push([u,v]);(forced?scaffold:opt).push(i);
   };
   const hub=[];
   for(let p=0;p<3;p++){const q=(p+1)%3;hub[p]=[];
     for(let i=0;i<2;i++){const y=vertex((1<<p)|(1<<q)),c=vertex(1<<q);hub[p].push(y);edge(y,c,true);edge(c,0,true);}
   }
   for(const t of T){const x=vertex(7);
    for(let p=0;p<3;p++){const a=vertex((1<<p)|(1<<((p+2)%3))), b=vertex(7);
      edge(x,a,true);edge(a,b,true);edge(b,hub[p][t[p]],true);
    }
    edge(0,x,false);
   }
   function ok(E){
     for(let p=1;p<=4;p*=2){
       const adj=V.map(()=>[]);
       for(const id of E){const [a,b]=edges[id];if(V[a]&V[b]&p){adj[a].push(b);adj[b].push(a);}}
       const seen=new Set([0]), pending=[0];
       for(let i=0;i<pending.length;i++)for(const j of adj[pending[i]])if(!seen.has(j)){seen.add(j);pending.push(j);}
       if(V.some((v,i)=>(v&p)&&!seen.has(i)))return false;
     }
     return true;
   }
   const every=edges.map((_,i)=>i);
   if(!ok(every))throw Error("full bank must pass");
   for(const e of scaffold){if(ok(every.filter(i=>i!==e)))throw Error("scaffold not forced");forcedTrials++;}
   for(let choice=0;choice<1<<T.length;choice++){
     const picks=T.filter((_,i)=>choice&(1<<i));
     const cover=[0,1,2].every(p=>new Set(picks.map(t=>t[p])).size===2);
     if(ok([...scaffold,...opt.filter((_,i)=>choice&(1<<i))])!==cover)throw Error("cover mismatch");
     optionalBanks++;
   }
   cases++;
 }
 return {cases,optionalBanks,forcedTrials};
}
console.log(replay());
```
