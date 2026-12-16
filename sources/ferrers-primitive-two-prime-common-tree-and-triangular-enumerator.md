# Two primitive prime orders always share a tree

The [global sublevel cut criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/113b83b13e3103ae6c31e8d16074ae5f666e14eb/sources/ferrers-exchange-global-sublevel-cut-cover.md) shows that plenty of primes can force every edge of a complete exchange graph. At **two primes**, the complete graph of **primitive** pair exchanges has the opposite behavior: a single tree always suffices. Its connecting path is determined by the two valuation orders. This does not require its roots to agree.

## Tree and path theorem

At a prime \(p\), a primitive pair edge enters at height \(\max(v_p(a_i),v_p(a_j))\). Thus the full sublevel graph on its entered vertices is a clique. A retained tree works iff every valuation sublevel is connected. Break ties arbitrarily to get strict orders; connected prefixes for the refined order suffice for the original sublevel test.

For two **strict** orders, regard each vertex as the pair of its ranks. Let \(F\) be the vertices without a predecessor in **both** orders (the Pareto minima), listed in increasing first rank. Their second ranks decrease. They start at the minimum of the first order and end at the minimum of the second.

1. Join \(F\) in that order as a path.
2. For every vertex \(v\notin F\), attach it by one edge to any vertex ranked earlier in both orders.

This is a tree: the attachment edges decrease the first rank until arriving on \(F\), and the path connects the sinks. Oriented toward each of the two roots, the path goes downhill in the corresponding order, and all other attachments go downhill in both. Equivalently every order prefix is connected.

Conversely, in any working tree the two orientations toward the two roots disagree only on the unique path between them. Off that path, the common parent is earlier in both orders, so every vertex of \(F\) must lie on the path. Along the path first ranks increase and second ranks decrease. There cannot be an extra vertex between consecutive \(a,b\in F\) on it: such a vertex would precede \(b\) in the first order and have second rank less than the running minimum at \(a\). Since \(a,b\) are consecutive first-order record minima, this is impossible. Hence the root path is **exactly** \(F\), and the choices off it are independent.

Write \(d_v\) for the number of predecessors of \(v\) in both orders. For a strict pair the number of simultaneous minimum trees is therefore
\[
\prod_v\max(1,d_v).
\]
For ties, the construction guarantees existence after any two refinements, but the count applies to the chosen refinements, not necessarily to the original tied sublevels.

## Triangular enumerator

Fix the first order and sum over all second orders. When the vertices are inserted in first-order order, the relative second-order insertion ranks minus one are exactly the \(d_v\). At insertion \(i=0,\ldots,n-1\), one can choose any \(0,\ldots,i\), independently; the list reconstructs the second order. A zero contributes one marked-path vertex, and a positive value \(j\) contributes \(j\) parent options. Hence
\[
\sum_{\text{second orders }\pi}\ \sum_{\text{common trees }T} z^{|F|}
=\prod_{i=0}^{n-1}\left(z+\frac{i(i+1)}2\right).
\]
For six labeled vertices, one fixed first order and all second orders give 9,856 pairs of a second order and a common tree. The replay checks every second order against all Prüfer trees at that size.

## The third prime already changes feasibility

On \(K_3\), use the coefficient row \((45,50,12)\). At 2 the first two vertices are \(1,2\); at 3 they are \(2,3\); at 5 they are \(3,1\). Each respective two-vertex sublevel requires its unique edge. All three edges are needed; no tree works at the three primes. Thus two primes is the sharp universal threshold for primitive exchanges on a complete graph. With arbitrary extra edge valuations or a noncomplete underlying graph, the two-prime theorem does not apply.

Archive connections: the [Smith sublevel filtration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35cf44f0224e36a8d16074ae5f666e14eb/sources/ferrers-exchange-smith-valuation-filtration.md) gives the literal lattice equivalence; the [rooted size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-size-change) motivates retaining the two roots rather than only the tree size; and the [golden / square-sum slide registers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/tiling-slides-golden-memory-square-sum-graceful-registers.md) suggest keeping each insertion rank. Here triangular numbers are exactly the sum of nonzero parent choices at one insertion, not an analogy from matching cardinalities. This is a primitive exchange theorem for the carry model, not a comparison between distinct crystalline realizations or a reconstruction of the absolute shtuka.

```js
function pathModel(pi) {
 const n=pi.length, q=Array(n);pi.forEach((x,i)=>q[x]=i);
 const d=q.map((a,v)=>q.slice(0,v).filter(b=>b<a).length), F=d.flatMap((a,v)=>a?[]:[v]);
 const count=d.reduce((c,x)=>c*BigInt(Math.max(1,x)),1n);
 return {count,F,d};
}
function* perms(a){
 if(!a.length){yield [];return;}
 for(let i=0;i<a.length;i++)for(const b of perms(a.filter((_,j)=>j!==i)))yield [a[i],...b];
}
function trees(n){
 const vs=Array.from({length:n},(_,i)=>i),out=[];
 for(let k=0;k<n**(n-2);k++){
  let w=k,S=[];
  for(let i=0;i<n-2;i++){S.push(w%n);w=Math.floor(w/n);}
  const d=vs.map(x=>1+S.filter(y=>y===x).length),E=[];
  for(const x of S){
   const y=d.indexOf(1);E.push([x,y]);d[x]--;d[y]--;
  }
  E.push(vs.filter(x=>d[x]===1));out.push(E);
 }
 return out;
}
function ok(E,q){
 const N=Array(q.length).fill(0);
 for(const [x,y] of E)N[q[x]<q[y]?y:x]++;
 return N.every((k,x)=>k===Number(q[x]!==0));
}
const N=6, V=Array.from({length:N},(_,i)=>i),T=trees(N).filter(E=>ok(E,V));let census=0,polynomial=Array(N+1).fill(0n);
for(const pi of perms(V)){
 const q=Array(N);pi.forEach((x,i)=>q[x]=i);
 const expected=T.filter(E=>ok(E,q)).length;
 if(pathModel(pi).count!==BigInt(expected)||!expected)throw Error("two-prime census");
 polynomial[pathModel(pi).F.length]+=BigInt(expected);census++;
}
if(census!==720)throw Error("permutation count");
let Q=[1n];
for(let i=0;i<N;i++){
 const T=BigInt(i*(i+1)/2),P=Array(Q.length+1).fill(0n);
 Q.forEach((c,j)=>{P[j]+=c*T;P[j+1]+=c;});Q=P;
}
if(Q.some((c,j)=>c!==polynomial[j]))throw Error("triangular product");
const A=[45,50,12],vp=(x,p)=>{let v=0;while(x%p===0){x/=p;v++;}return v;};
if(trees(3).some(E=>[2,3,5].every(p=>ok(E,A.map(a=>vp(a,p))))))throw Error("three-prime example");
```
