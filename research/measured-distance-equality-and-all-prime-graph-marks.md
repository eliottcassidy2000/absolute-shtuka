# The exact measured-map loss and an all-prime coordinate graph compiler

## Read the actual measured-map loss

In the pinned original [project-zeros module M96269](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M96269.lean#L19-L87), w863387 states modularity of size μ, w367611 states strict monotonicity, w361357 gives μ(A)=μ(map A)+μ(A∩ker), and v818941 gives preservation of joins. These are source observations, not a new Lean replay. Write d(A,B)=2μ(A∨B)−μ(A)−μ(B), the symmetric modular distance.

For a source matrix t with kernel object K, these identities give the exact loss

    d(A,B) − d(map A,map B)
      = 2μ(K∩(A∨B)) − μ(K∩A) − μ(K∩B).

This is the sum of the two relative losses, from K∩A and K∩B separately to K∩(A∨B). Strict monotonicity makes the equality criterion exact: **all three kernel overlaps are the same**, equivalently K∩(A∨B)=K∩(A∩B). Full injectivity on A∨B was sufficient but not necessary. The common overlap is free to kill. One can also split the loss as d(K∩A,K∩B) plus twice the modular-size gap between their join and K∩(A∨B). This separates the one-sided losses from a genuinely mixed loss.

In an ordinary vector-space chart, compare a connected graph of objects A_i along edges. The equality condition propagates K∩A_i along the graph, so its common value is K∩I, where I is the intersection of *all* the A_i. The exact edge condition is then K∩(A_i+A_j)⊂I. Enlarging K to K+I preserves it, so one may delete the shared intersection first when optimizing rank. Nonedges are not thereby controlled: three independent lines in a path can keep both edge distances while the first and third images coincide.

## Exact all-prime optimization for independent marked lines

Let G be any finite graph on n≥1 labels. Mark the n coordinate lines in ℤ^n, preserve each line against the origin, and preserve each edge pair as two independent primitive directions mod every prime. The least possible rank of one integral idempotent P is

    ceil(log₂(χ(G)+1)).

Moreover an optimal P has only entries 0 and 1. This is an exact all-place result in this sector, unlike arbitrary integral columns in [the three-line obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eff837da2f6283347ee32eef0591f6239fd9e3d6/research/common-idempotent-finite-prime-smith-lift-and-all-prime-obstruction.md).

Necessity: modulo 2, the nonzero projected marked lines form a proper coloring by the nonzero vectors of the rank-k image, so χ≤2^k−1. Sufficiency: take an optimal proper coloring and assign distinct nonzero binary columns of length k to the colors, assigning the k coordinate vectors first. Let F:ℤ^n→ℤ^k have those columns. Use one marked vertex of each of the first k colors as the coordinate right inverse S, so FS=I and P=SF has rank k with only entries 0,1. A nonzero binary column is primitive. Two distinct such columns are independent modulo 2, so some 2×2 minor is odd. All these minors are 0 or ±1; the odd one is a unit at every prime. Each named pair therefore spans a primitive full-rank sublattice, and all its Smith data are preserved.

Over F_q the same argument with projective points gives minimum k with χ≤(q^k−1)/(q−1). For a complete tournament, all pairs are tested regardless of arc sign; the optimal integral rank is ceil(log₂(n+1)). On a connected bipartite comparison graph with an edge it is 2. The orientation can mark which comparisons to transpose, but symmetry of d alone does not read the orientation.

## Exact small check

The following code checks the binary-unit-minor construction across all 33,866 labelled graphs of orders 2–6.

```js
if(JSON.stringify(new Function("\nconst par=n=>n===0?0:1^par(n&(n-1));\nfunction chi(adj,n){for(let k=1;k<=n;k++){let B=[];function visit(i){if(i===n)return true;for(let c=0;c<k;c++){if(B.some((x,j)=>x===c&&adj[i][j]))continue;B.push(c);if(visit(i+1))return true;B.pop();}return false;}if(visit(0))return {k,B};}}\nlet count=0,max=0;\nfor(let n=2;n<=6;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){\n let i=0,U=Array.from({length:n},()=>Array(n).fill(0));for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)U[j][k]=U[k][j]=m>>i++&1;\n const {k,B}=chi(U,n),r=Math.ceil(Math.log2(k+1)),list=Array.from({length:(1<<r)-1},(_,j)=>j+1).sort((a,b)=>(par(a)===1&&(a&(a-1))===0?0:1)-(par(b)===1&&(b&(b-1))===0?0:1)||a-b);\n for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)if(U[j][k]){\n  let ok=false;for(let u=0;u<r;u++)for(let v=u+1;v<r;v++){let a=list[B[j]],b=list[B[k]];if(((a>>u&1)*(b>>v&1)-(a>>v&1)*(b>>u&1))!==0)ok=true;}\n  if(!ok)throw Error(\"primitive\");\n }\n count++;max=Math.max(max,r);\n}return [count,max];")())!=="[33866,3]")throw Error("audit");
```

This supplies a reversible color-indexed encoder in a named coordinate sector; arbitrary marked sublattices or the source's global arithmetic height are not covered by the construction.
