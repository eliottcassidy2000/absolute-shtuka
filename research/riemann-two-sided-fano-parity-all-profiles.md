# The saturated Fano mark has an exact budget for every parity profile

For a complete seven-partite graph, let t be the number of odd-sized parts. The [saturated multipartite lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36ac40b277ce39b4fdc3afa4b9f9277bc7b28a2a/research/riemann-two-sided-mark-exact-multipartite-auxiliary-budget.md) requires max(0,3−t) auxiliary axes to attain rank three with primal and dual graph marks at every prime. **That bound is exact for all eight values of t**, not only t≤3 or the full all-odd Fano palette. A finite integral table fills in t=4,5,6. The t=6 case uses signs on individual coordinates, not only a global sign on each dual label.

In each row below, a number encodes its ordinary binary vector, least-significant coordinate first. The listed columns of X are the primal directions; the listed vectors v are the dual directions in the same part order. They have distinct nonzero supports on each side, and the sum of primal–dual outer products is I₃.

| t | primal labels | dual vectors |
|---:|---|---|
| 3 | 1,2,4 | (1,0,0), (0,1,0), (0,0,1) |
| 4 | 1,2,3,4 | (0,-1,0), (-1,0,0), (1,1,0), (0,0,1) |
| 5 | 1,2,3,4,5 | (0,-1,0), (0,1,1), (0,0,-1), (-1,-1,0), (1,1,1) |
| 6 | 2,3,4,5,6,7 | (0,1,0), (1,-1,-1), (0,-1,-1), (1,0,1), (0,0,1), (-1,1,0) |
| 7 | 1,2,3,4,5,6,7 | (1,1,0), (0,1,1), (1,0,0), (1,0,1), (0,0,1), (0,1,0), (-1,-1,-1) |

For each even part, assign unused supports independently on each side and choose signs on the entire dual vector to total zero. For each odd part, bipartition signs within its named dual direction to total one. This makes the original coordinate pairing sum exactly the displayed identity. Distinct supports imply a unit 2×2 minor even with individual signs: choose a coordinate in the symmetric difference and another nonzero coordinate in the other vector. Thus the integral pairing construction preserves each graph edge and each individual axis at every prime. It is independent of the cardinalities beyond parity.

The same table on three disjoint directions, plus standard axes or independent blocks, gives zero-auxiliary constructions at general rank k whenever k≤t≤k+4 floor(k/3); use t−k additional odd parts distributed among the blocks, each three-dimensional block taking zero through four additional parts. In any unused even part, assign unused supports as before. At the all-odd endpoint for larger k, use the [full cube construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89c0bd958d4f992ff62c18b08cfc98d3de865588/research/full-binary-cube-two-sided-integral-projection-without-padding.md). This does not classify the remaining intermediate profiles in every higher dimension.

```js
const tables=[
 [[1,2,4],[[1,0,0],[0,1,0],[0,0,1]]],
 [[1,2,3,4],[[0,-1,0],[-1,0,0],[1,1,0],[0,0,1]]],
 [[1,2,3,4,5],[[0,-1,0],[0,1,1],[0,0,-1],[-1,-1,0],[1,1,1]]],
 [[2,3,4,5,6,7],[[0,1,0],[1,-1,-1],[0,-1,-1],[1,0,1],[0,0,1],[-1,1,0]]],
 [[1,2,3,4,5,6,7],[[1,1,0],[0,1,1],[1,0,0],[1,0,1],[0,0,1],[0,1,0],[-1,-1,-1]]]
];
for(const [x,v] of tables){
 if(new Set(v.map(z=>z.reduce((s,a,j)=>s+(Math.abs(a)<<j),0))).size!==x.length)throw Error(x);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
   if(x.reduce((s,a,h)=>s+((a>>i)&1)*v[h][j],0)!==+(i===j))throw Error([x,i,j]);
}
```
