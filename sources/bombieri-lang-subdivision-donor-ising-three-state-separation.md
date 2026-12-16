# Subdivision donor counts split Ising from a genuinely three-state statistic

The [second carry formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b64f216a8823bdcb79dbc8059079bfcf1c442398/sources/littlewood-bipartite-donor-second-carry-path-counts.md) introduces homomorphisms into P5 and P6 at span 2B−1. Subdivide every edge of a connected graph H once, put the new edge sites in shore A, and make the donor arcs bidirected. Each original vertex gets a target label in the other shore. Conditional on its endpoints, each edge site contributes the number of their common neighbors in the contact graph. Thus the counts factor exactly as finite spin partition functions
```
Z_W(H) = sum over vertex colorings x of product over uv in E(H) of W[x_u,x_v].
```
The four matrices for independent sets, P5 with three labels on the edge-site shore, reversed P5, and P6, respectively, are
```
[[2,1],[1,1]]
[[2,1],[1,2]]
[[1,1,0],[1,2,1],[0,1,1]]
[[2,1,0],[1,2,1],[0,1,1]]
```
The first matrix counts binary independent-set extensions at an inserted site. The third and fourth matrices are common-neighbor counts on the original-vertex shore of the respective contact paths. The second is the two-state ferromagnetic Ising weight: it is 2 on agreeing endpoints and 1 on disagreeing endpoints. Expanding 2 as 1+1 on each equal edge also gives the random-cluster expression sum over edge subsets F of 2 to the number of components of (V,F). For a tree H this reduces to 2·3^(|V|−1).

## A pair isolating only P6

Two ten-vertex trees with the same degree multiset (four leaves, four degree-two vertices, two degree-three vertices) have exactly these counts:

| Tree, in rooted parentheses notation | Independent sets of subdivision | P5 forward | P5 reversed | P6 |
|---|---:|---:|---:|---:|
| `(()()((())(((())))))` | 11890 | 39366 | 64800 | 123600 |
| `(()((()))(()((()))))` | 11890 | 39366 | 64800 | 123526 |

They share both P5 counts, the earlier independent-set count, and the Tutte polynomial of the underlying tree. Yet at span 2B−1 their donor counts differ by **148 for every B≥3**, entirely from P6. At B=3 they give **2,448,520 versus 2,448,372**. Before that threshold the first-interval formula gives identical counts. Among subdivisions of trees with the same degree multiset, no such contrast (matching the first three columns, differing on the fourth) occurs for trees of at most nine vertices.

## Exact replay

A parenthesis encodes a vertex enclosing its ordered list of child subtrees. The dynamic program conditions on the parent's spin and multiplies the contributions of independent child subtrees. The enumeration constructs all rooted trees of each size from sorted multisets of previously constructed smaller trees. Every unrooted tree has a rooting, so the small-size exclusion does not require graph-isomorphism software.

```js
const W=[[[2,1],[1,1]],[[2,1],[1,2]],[[1,1,0],[1,2,1],[0,1,1]],[[2,1,0],[1,2,1],[0,1,1]]];
const sum=a=>a.reduce((s,x)=>s+x,0);
function make(A){return {n:1+sum(A.map(o=>o.n)),A,D:W.map((w,t)=>w.map(r=>A.reduce((s,b)=>s*sum(r.map((c,j)=>c*b.D[t][j])),1)))}}
function stats(o){let deg=[];function go(b,x){deg.push(b.A.length+x);for(let c of b.A)go(c,1)}go(o,0);return [deg.sort((a,b)=>a-b),o.D.map(sum)]}
function parse(s){let i=0;function f(){if(s[i++]!=="(")throw Error();let a=[];while(s[i]==="(")a.push(f());if(s[i++]!==")")throw Error();return make(a)}let x=f();if(i!==s.length)throw Error();return x}
const P=["(()()((())(((())))))","(()((()))(()((()))))"].map(s=>stats(parse(s)));
if(JSON.stringify(P)!=="[[[1,1,1,1,2,2,2,2,3,3],[11890,39366,64800,123600]],[[1,1,1,1,2,2,2,2,3,3],[11890,39366,64800,123526]]]")throw Error("contrast");
let all=[make([])];const population=[1,1,2,4,9,20,48,115,286];
for(let n=2;n<=9;n++){
 const out=[],memo=new Map(),A=[];
 function go(rem,k){
  if(!rem){const x=make(A.slice()),[d,v]=stats(x),key=[d,v.slice(0,3)].join(";");
   if(memo.has(key)&&memo.get(key)!==v[3])throw Error("smaller");
   memo.set(key,v[3]);out.push(x);return;
  }
  for(let i=k;i<all.length&&all[i].n<=rem;i++){A.push(all[i]);go(rem-all[i].n,i);A.pop()}
 }
 go(n-1,0);if(out.length!==population[n-1])throw Error("root count");all.push(...out);
}
```

The separation is for the affine carry chart; it does not assert that these enlarged label alphabets pass Lean's coefficient size predicate.
