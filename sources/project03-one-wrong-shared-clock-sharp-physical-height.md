# One wrong physical read: the shared root-coset clock has sharp height too

For the [root-coset clocks and shared tuple model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md), let M be the largest local rank. At clean precision and **one wrong tuple and no erasures**, the optimal adaptive read count 2M+1 is achievable with all physical times in 0,...,3M−1. The height 3M−1 is itself optimal. This replaces potentially huge exact periods by one physical comparison; neither bound depends on the lcm.

Read times 0,...,2M−1. Enumerate logically all integral inputs compatible with the transcript with at most one wrong tuple (finite modulo the sample precision). For any candidate use index ∅ if all its responses match, otherwise use the index of the mismatching tuple. If two candidates give different targets at any factor, their difference must occupy **every read in some residue class modulo the rank of that factor**. Otherwise one could choose one agreeing time in each class and recover equal targets. Each class already has at least two reads. Thus the two candidates have different nonempty error indices i<j, and the pair {i,j} is a complete two-read class in the differing factor. Necessarily j−i equals its rank. Furthermore i<M≤j: the first class representative i is smaller than the rank, and with precisely two representatives the next absent representative satisfies j+(j−i)≥2M. This forces j≥M.

For each index all candidates at that index have the same target, since agreement on all but one time recovers. Choose an index for each distinct candidate target. Because any two different targets give an edge between the lower and upper half of the initial bank, the chosen indices form a clique in a bipartite graph. There are at most two distinct targets. If there are two, pick their representative indices i,j. In one differing factor the rank is j−i and both candidates agree **throughout** the initial bank outside the pair.

The exact comparison can be made without assuming other candidates for the *same* target use the same error index. Indeed against the opposite representative every index of a given target must lie in the same half as its own representative. In the chosen differing factor, against that opposite representative the necessary complete class has exactly two entries and contains its error index. That determines the other index uniquely in this factor. Consequently every candidate for either target has one of the two fixed indices, strictly one for each target. At the next time n≥2M congruent to i mod j−i, a pair of candidates with opposite targets cannot agree in the same differing factor: agreement would complete a full class system already agreeing outside i,j. Both candidates used their one lie, so the new observation is truthful and selects the target. Since j−i≤M, we have n≤3M−1.

For the height lower bound, at height <3M−1 at least one of the rank-M time classes has only two available physical times (or fewer). The primitive single-class signature gives two different targets at distance at most two even on the entire available bank, which no one-error strategy can separate. Thus this is a simultaneous optimum in query count and time height. The method concerns clean-precision tuple sampling, not the Lean theorem's initial vanishing hypothesis.

The bipartite obstruction is the useful combinatorial part: closeness to a common transcript gives a clique of possible locations, while time-class geometry forces that clique into the two halves. No repeating of a physical time, or equality of the full rows at distinct times, is used.

Replay of the index geometry:

```js
for(let M=1;M<=100;M++){
  let g=new Map();
  for(let m=1;m<=M;m++){
    const rows=Array.from({length:m},()=>[]);
    for(let n=0;n<2*M;n++) rows[n%m].push(n);
    for(const a of rows.filter(x=>x.length===2)){
      const [i,j]=a;
      if(!(i<M && j>=M && j-i===m))throw Error("bipartition");
      const next=2*M+((i-2*M)%m+m)%m;
      if(next>3*M-1) throw Error("height");
      const key=i+":"+j;if(g.has(key)&&g.get(key)!==m) throw Error("rank");
      g.set(key,m);
    }
  }
}
```
