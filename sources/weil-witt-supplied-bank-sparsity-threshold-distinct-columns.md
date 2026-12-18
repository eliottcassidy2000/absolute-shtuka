# Checking a supplied integral bank jumps at column weight three

Consider a supplied 0/1 integer matrix with r rows and named columns. Ask whether after **every** deletion of at most f named columns its r-th determinantal divisor is still one, so fresh integral combinations can recover the full target. The [fixed-rank versus variable-rank result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/513cbd2ce449daa492c78d66d5878379fee7d87f/sources/heraclitus-witt-supplied-bank-robustness-complexity.md) has this sharp sparsity refinement:

* With **at most two ones per column**, the exact destructive deletion size is the ordinary minimum edge cut of an explicit graph. It is polynomial-time computable even at variable rank and without factoring.
* With **at most three ones per column**, the supplied-bank problem is coNP-complete at variable rank and f, **even with all columns distinct**, and with the promise that no odd prime obstructs any allowed deletion.

This is about proposed integral top matrices, not hardness of the posted Lean witnesses.

## Weight two: the ground vertex makes modulo 2 decisive

Put one vertex at each row and one extra vertex called ground. A unit column joins its row to ground; a weight-two column joins its two rows. Parallel edges are allowed if names repeat, and a zero column can be ignored. If the graph remains connected after an erasure, a spanning tree rooted at ground has reduced unsigned incidence determinant ±1: order vertices and edges from the leaves inwards, or eliminate a leaf row at each step. Thus the remaining matrix has unit r-th determinantal divisor integrally.

If the graph disconnects, take a component not containing ground. Its row indicator is a nonzero left kernel vector modulo 2, because each surviving edge touches that component zero or two times. Hence failure is exactly disconnection from ground and the least destructive deletion count is the graph edge connectivity (zero when the original graph is disconnected). This also works when the nonzero entries have arbitrary signs ±1.

## Weight three: Boolean XOR sparsification with distinct columns

Start from [Vardy's binary minimum-distance problem](https://doi.org/10.1109/18.641542) with full-row-rank generator G and threshold f≥1. Treat an input row functional on a future matrix as an assignment of binary variables. Compute each original output coordinate xG by a sequential XOR circuit. A gate z=x+y uses three **distinct** logical variables (the output is fresh); a singleton output directly reads its variable, and a constant-zero output can be discarded. Include an output column of weight one for each nonzero original output. A gate violation is the weight-three parity x+y+z=1; include f+1 copies of its parity test, realized below using distinct columns.

For each logical variable use a separate clique of copies, of size at least 2f+3 and large enough for the distinct-support assignments below. For every clique edge include one column with ones at its endpoints. Those columns name distinct edges. Use distinct copy vertices for repeated singleton output observations. For each gate use f+1 different triples of copy vertices, with one vertex per variable, by varying the copy of its fresh output. Two different gates cannot share a triple of logical variables: their outputs are fresh and the later output does not occur in the earlier gate. All resulting matrix columns are distinct. The number of rows and columns is polynomial since the threshold can be restricted to at most the original code length.

If a binary row word has weight at most f, every clique is labeled constantly: otherwise the split labels cross at least 2f+2 clique edges. Each gate's f+1 copies agree, so no gate is violated. Consequently the low-weight words are exactly the original low-weight outputs together with zero on every consistency column. Conversely, any original assignment extends uniquely to constant clique labels and valid gates. If a compatible word is zero, the original xG=0 forces x=0 and hence every copy label zero. The full bank thus has full row rank modulo 2, and erasures destroy it at 2 iff the original code has a nonzero word of weight at most f.

At any odd prime and after any f deletions, each clique has at least three vertices untouched by deleted clique-edge columns: f removed edges meet at most 2f vertices. These untouched vertices still form a triangle and touch every vertex of that clique. The surviving edge equations are y_i+y_j=0. The intact triangle forces its values to zero because 2 is invertible, and its edges to the rest force every value in the clique to zero. Thus no odd prime can cause any allowed failure, and this uses none of the gate or output columns. This is an integral primitive bank before deletion. A destructive set is an NP certificate, checked by the polynomial-time integer Smith form; the reduction establishes the claim. Realizing the matrix on the input-to-output block, and taking zero on the output block, gives an explicit square-zero top operator.

The two-sparse min-cut argument is the graphic analogue of the [span-count certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/bedf96245217eaa6a218d8543d413752e14f3742/abstract-concepts/witt-named-support-variable-erasure-verification.md). The redundant clique checks act like a [multicover](https://github.com/eliottcassidy2000/abstract-structures/blob/5cea313088dbfa5e7bb8115d82606334773c6a86/abstract-concepts/marked-chart-multicover-heterogeneous-adaptive-noise.md), but here no physical column is duplicated. The [Smith precision test](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) explains why the hypothetical integer bank must be distinguished from a modular operator realization.

## Exact binary example

For original outputs (x,y,x+y) and f=1, cliques of size five for x,y,z suffice, with one gate requiring z=x+y. The complete sparse bank has binary minimum deletion size two: the check below enumerates all nonzero binary row functionals. Its odd-prime immunity after one erasure follows from the intact-triangle argument, independent of the check.

```js
const col=[];
for(let b=0;b<3;b++)for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)col.push((1<<(5*b+i))|(1<<(5*b+j)));
col.push((1<<0)|(1<<5)|(1<<10), (1<<0)|(1<<5)|(1<<11),1<<0,1<<5,1<<10);
if(new Set(col).size!==col.length)throw Error("duplicate");
const bit=n=>{let x=0;while(n){x^=1;n&=n-1;}return x;};
let best=col.length;
for(let a=1;a<(1<<15);a++)best=Math.min(best,col.reduce((s,v)=>s+bit(a&v),0));
if(best!==2)throw Error(best);
```
