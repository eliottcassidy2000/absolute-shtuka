# Two prime orders share the sharp reserve against any fixed number of deletions

The [two-prime common tree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a9a77c01e840733197b368aa39831e57f79315c/sources/ferrers-primitive-two-prime-common-tree-and-triangular-enumerator.md) is only the zero-fault case. On a complete graph of primitive exchanges, **any two strict valuation orders share a minimum reserve at every fault budget**. The full graph is the comparison after the same faults: this does not demand recovery of a height-zero edge already erased from the full graph.

## Precise reserve model

Let \(G=K_n\), with all primitive exchanges present, and fix two primes. Retain an edge set \(H\) in advance. For every set \(D\subset E(G)\) with \(|D|\le r\), compare \(H\setminus D\) with \(G\setminus D\) in the two prime-sublevel filtrations. Require equality of component partitions at every depth, hence equality of generated exchange lattices at the two primes by the [cut criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/113b83b13e3103ae6c31e8d16074ae5f666e14eb/sources/ferrers-exchange-global-sublevel-cut-cover.md). Take \(k=r+1\le n-1\).

For one strict order this property is equivalent to requiring each vertex to have at least \(\min(k,i)\) earlier neighbors when its zero-based rank is \(i\). Necessity: at a prefix of size at most \(k+1\) the retained graph must be complete. If it misses \(uv\), erase all retained edges at \(u\) in the prefix, at most \(r\), and \(uv\) still joins \(u\) to the full graph. At a larger prefix the full graph stays connected after \(r\) deletions and the last vertex must have degree at least \(k\). Conversely, the first \(k+1\) vertices then induce a clique. Adding a vertex with \(k\) earlier neighbors to a \(k\)-edge-connected prefix preserves \(k\)-edge-connectivity: a cut splitting the preceding prefix already has \(k\) edges, and the cut isolating the new vertex has its own \(k\) edges. Thus the exact one-order minimum is
\[
B(n,r)=kn-\binom{k+1}{2}.
\]

## One sweep meets both optima

Sweep the vertices in the first valuation order. At vertex \(v\), join it to the \(k\) earliest vertices **in the second order** among those already swept, or all of them if fewer than \(k\). This meets the first-order quotas exactly.

For the second order, fix \(v\) and let \(d\) count its predecessors in both orders. Its own insertion selects exactly \(\min(k,d)\) vertices earlier in the second order. The remaining predecessors of \(v\) in the second order are swept **after** \(v\). When the \(j\)-th one of these arrives, with \(j\) counted from zero, exactly \(d+j\) already-swept vertices are earlier than \(v\) in the second order. So that vertex chooses \(v\) exactly when \(d+j<k\). In total \(v\) gets precisely \(\min(k,\operatorname{rank}_2(v))\) earlier neighbors in the second order as well. Hence the same \(B(n,r)\) edges are optimal simultaneously. The replay checks 316,646 order/budget combinations through \(n=8\).

Ties can be refined, which preserves the guarantee on the original sublevels, but the lower bound need not be tight when some prefixes disappear. Surcharges and incomplete allowed graphs are outside this theorem.

## Three orders already cost extra, for every fault budget

Take \(n=k+2\), with three strict orders whose last vertices are distinct. For any one order the optimal size is \(\binom n2-1\). The single omitted edge has to touch its last vertex because the first \(k+1\) vertices must form a clique. One edge cannot touch all three last vertices, so all \(\binom n2\) edges are needed simultaneously. Arbitrary strict orders at three named primes are realizable by giving each coefficient the corresponding three prime-power factors. At \(r=0\) this is the forced triangle; at \(r=1\) it is the entire tetrahedron \(K_4\) instead of five edges.

The shared bank is a two-order filtered rank object: the triangular term \(\binom{k+1}{2}\) is exactly the saving from the short prefixes. This links the [marked integral lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice), [rooted size change](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-size-change), and [joint cut legality](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/joint-switch-legality). The result prices primitive exchange supports, not the Lean size filter or an absolute shtuka.

```js
function* perms(a){if(!a.length){yield [];return;}for(let i=0;i<a.length;i++)for(const p of perms(a.filter((_,j)=>i!==j)))yield [a[i],...p];}
function bank(pi,k){
 const n=pi.length,q=Array(n);pi.forEach((x,i)=>q[x]=i);
 const E=[],seen=[];
 for(let v=0;v<n;v++){
  for(const u of seen.slice(0,k))E.push([u,v]);
  seen.push(v);seen.sort((x,y)=>q[x]-q[y]);
 }
 return {q,E};
}
let tests=0;
for(let n=2;n<=8;n++)for(const pi of perms(Array.from({length:n},(_,i)=>i)))for(let k=1;k<n;k++){
 const {q,E}=bank(pi,k),d1=Array(n).fill(0),d2=Array(n).fill(0);
 for(const [u,v] of E){d1[v]++;d2[q[u]<q[v]?v:u]++;}
 if(d1.some((d,i)=>d!==Math.min(k,i))||d2.some((d,i)=>d!==Math.min(k,q[i]))||
  E.length!==k*n-k*(k+1)/2)throw Error("prefix degree/cost");
 tests++;
}
if(tests!==316646)throw Error("test count:"+tests);```
