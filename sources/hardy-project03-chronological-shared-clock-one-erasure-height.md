# Chronology costs physical height in the one-erasure shared clock

With [random access](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acbee9ff3c929fad2006dfd5662292b8b8354ede/sources/hardy-project03-one-erased-shared-clock-sharp-physical-height.md), one flagged erasure takes M+1 reads by height 2M−1. If queried indices must be strictly increasing, the height can be much larger at the same optimal read count. When all ranks 1,…,M are present, the exact chronological heights for M=2,3,4,5,6 are respectively **3,5,11,19,28**. In particular rank six goes from height 11 to height 28 without changing the seven-read budget.

## Trie criterion

At most M+1 reads means each branch with an erasure ends with exactly M successful times: a rank-M witness requires all M classes. A length-M set is an allowable successful leaf iff it meets every residue mod each local rank. Sufficiency is the root-coset recurrence chart; necessity follows by hiding a genuine coefficient change on an absent class, even for the all-zero transcript. Thus restricting to all-zero successful values loses no power for the lower bound.

Build a trie of all increasing allowable M-tuples in [0,H]. Along a no-erasure path of this trie, every chosen edge must have a strictly larger sibling. An erased query at the chosen edge needs such a sibling because every later query must have bigger index and any successful completion must start there. Conversely after the first erasure any completion from the larger sibling works. A certificate is therefore a depth-M path using only nonmaximal children; recursion also checks the impossible heights. This is equivalent to chronological feedback at the optimal read count and avoids enumerating strategies or ambiguous nonzero replies.

For M=6 an optimal no-erasure sequence is (0,2,9,11,13,16). The successful tuples after erasure at those respective indices are:
```
(1,2,3,4,5,6)
(0,3,4,5,7,26)
(0,2,10,19,21,23)
(0,2,9,13,16,23)
(0,2,9,11,19,28)
(0,2,9,11,13,22).
```

## Exact replay

```js
function solve(M,H){
 const T={};
 function add(P,s,mask){
  if(P.length===M){
   if(Array.from({length:M-2},(_,i)=>i+2)
      .every(m=>new Set(P.map(t=>t%m)).size===m)){
    let n=T;for(const t of P)n=n[t]??={};
   }
   return;
  }
  for(let t=s;t<=H-M+P.length+1;t++)
   if(!(mask>>>(t%M)&1))add(P.concat(t),t+1,mask|(1<<(t%M)));
 }
 add([],0,0);
 function visit(T){
  const K=Object.keys(T).map(Number).sort((a,b)=>a-b);
  if(!K.length)return [];
  for(let i=0;i<K.length-1;i++){
   const R=visit(T[K[i]]);
   if(R!==null)return [K[i],...R];
  }
  return null;
 }
 return visit(T);
}
for(const [M,H] of [[2,3],[3,5],[4,11],[5,19],[6,28]])
 if(!solve(M,H)||solve(M,H-1))throw Error([M,H]);
```
The conclusion is about bounded chronological indices in the sampling model. The count bound alone does not price chronology.
