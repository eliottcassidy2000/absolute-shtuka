# The full six-mark adaptive erasure table

For the named six-mark local split tree, with flagged whole-quartet erasures and no physical reread, the exact unrestricted worst-case budgets are:

| Allowed erasures | 0 | 1 | 2 | 3 | 4 | 5 | ≥6 |
|---|---:|---:|---:|---:|---:|---:|---|
| Adaptive requests | 4 | 5 | 7 | 8 | 9 | 10 | impossible |

The first three entries are from the [initial feedback table](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c313624fe8384394c3d15ec8ecfc410aaf89b06/sources/littlewood-split-witt-six-name-unrestricted-feedback-erasures.md). The next three are new. In each, query selection uses only which pairing (or zero, or erasure) comes back. The exact return magnitudes are needed to recover the depths, not to choose which quartet to request. This is a signed whole-quartet report, not the scalar-denominator fault convention or the three-state forest proxy.

## Lower bounds and impossibility

Let f=3,4,5. Erase the first f−2 physical queries. If at most f+4 queries were available, at most six would remain with two erasures still allowed. The earlier six-read impossibility already holds for unit-depth split trees. Not allowing the first f−2 erased queries to be reused can only make the six-query problem harder. Hence f+5 is necessary.

For f≥6, compare the zero tree to a single isolated named pair split. The only differing reports are the six quartets containing that pair. An adversary erases each differing physical request and returns the common answer everywhere else. Thus even attempting all 15 cannot distinguish the trees.

## Replay of the arbitrary-depth upper certificates

Use the split-support, shape coding and rank search in the pinned initial feedback table. In its upper function go, immediately after the successful terminal rank condition, replace the line

~~~js
if(good){cert.set(key,0);return 0;}if(!L)return -1;
~~~

by

~~~js
if(good){cert.set(key,0);return 0;}
if(L<=e){cert.set(key,-1);return -1;}
cert.set(key,-1);
~~~

The pruning is exact for this strategy search: if the terminal condition has not been met and the remaining query budget L is at most the remaining erasure allowance e, every subsequent query could be erased. The provisional memo value is also valid, since all recursive calls strictly decrease L, and a successful branch replaces it. The lower replay requires no modification.

Replace the upper driver with:

~~~js
const c=trees.map((_,i)=>i);
const idx=(a,b)=>pairs.findIndex(t=>t[0]===a&&t[1]===b);
const result=[[8,3],[9,4],[10,5]].map(([L,e])=>{
  const memo=new Map;
  const first=go(c,0,L,e,memo,[idx(0,1)]);
  return [L,e,first,memo.size];
});
if(JSON.stringify(result)!==JSON.stringify([
  [8,3,1,290314], [9,4,1,846152], [10,5,1,2881426]
])) throw Error(JSON.stringify(result));
~~~

For each returned shape, all compatible split supports route to that branch. An erased query is removed from the remaining menu but not inserted into the returned linear measurements. A terminal state requires full rank mod 101 on the union of every two remaining split supports, including a support with itself. This certifies injectivity on arbitrary positive depths over Q, and each leaf's depth reconstruction is ordinary exact linear algebra. The memo may discard losing branches; the positive stored query starts a strategy that handles **every** answer class, including each allowed erasure. The construction does not bound the depths or assume generic magnitudes.

At five erasures a fixed physical menu would need all 15 quartets: every isolated pair must occur in six selected reports, hence all six that contain it must be selected. Feedback needs ten. Again this is a finite local recovery result, not cross-place gluing.
