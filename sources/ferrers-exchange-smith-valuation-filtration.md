# Exchange Smith loss is a valuation filtration on the same graph

The [two-level Ferrers exchange law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/42240c06dad25887a2a71b418da57defa59b5c05/sources/weil-ferrers-exchange-graph-exact-smith-carry.md) detects disconnected local unit graphs. Arbitrary integral rows have more than two valuation levels, and exchanges can themselves lose precision. Both are handled by the same component rule.

Take a nonzero integer coefficient \(a_i\) at each vertex and a connected graph of allowed pair exchanges. At a prime \(p\), set \(v_i=v_p(a_i)\). The primitive pair exchange on \(ij\) is \((a_j/g)e_i-(a_i/g)e_j\), \(g=\gcd(a_i,a_j)\). If it is additionally multiplied by an integer of valuation \(s_{ij}\ge0\), give the edge height \(t_{ij}=\max(v_i,v_j)+s_{ij}\). Let \(K\) be the integral kernel of the coefficient row and \(L\) the lattice of allowed exchanges. Then the \(p\)-primary Smith lengths of \(K/L\) are read by the following algorithm:

1. A vertex enters at its valuation \(v_i\).
2. An edge enters at its height \(t\). If it joins two components, keep the smaller of their birth heights and record \(t-b\) for the larger birth height \(b\).
3. Ignore edges within one component and zero lengths.

On the path with valuations \(0,4,1,3,0\) and primitive edges, the lengths are \(2,4\). Adding the chord between the endpoints kills the length-four obstruction and leaves length two. Rational rank and the zero-valuation vertices alone do not distinguish these cases.

## Proof

Work over \(\mathbb Z_p\) and rescale the coordinates by units so the row is \(p^{v_i}\). Rescale edge generators by units as well; the edge relation is \(p^{t-v_i}e_i-p^{t-v_j}e_j\). In a processed component, a vertex born at \(v_i\) has the same image as its minimal-birth ancestor \(r\) after transport to height \(h\) at least the height of every edge so far: \(p^{h-v_i}e_i=p^{h-v_r}e_r\). This holds along a path by multiplying each edge relation by the appropriate power of \(p\). In particular a new edge inside one component is already implied.

Between components, let their surviving free generators be \(e_r,e_s\) with \(v_r\le v_s\). The new relation becomes \(p^{t-v_s}(e_s-p^{v_s-v_r}e_r)\). Use \(e_s-p^{v_s-v_r}e_r\) as the killed coordinate. This is an integral basis change on the two free summands. It introduces exactly a cyclic summand of length \(t-v_s\) and does not change the earlier torsion coordinates, because the edge was reduced by existing relations. The last free generator maps injectively to the coefficient image. Thus the torsion is \(K/L\).

Equivalently no obstruction at \(p\) survives iff every nonempty sublevel graph is connected, with edges and vertices at their own heights. With a single upper valuation level \(e\) and primitive exchanges this recovers exactly a length-\(e\) summand for each extra unit component.

## A common spanning tree across primes

For any spanning tree \(T\), the local length sum is
\[
 v_p([K:L_T])=\sum_{ij\in T} t_{ij}-\sum_i v_i+\min_i v_i.
\]
Kruskal's minimum tree for the edge heights \(t_{ij}\) achieves the full graph's local index (use the same merging edges as above). A tree realizes the full exchange lattice at *every* prime exactly when it is minimum simultaneously for all the local edge-height lists. This is an exact finite test: build one minimum spanning tree for the **sum** of the local edge heights and compare its total with the sum of the separate minima. Equality gives a common integral tree; strict inequality means a tree is insufficient. The primes needed are just those dividing the coefficients or the allowed exchange multipliers. Thus the same graph can have cheap local trees without there being a common tree, just as local short coefficient lifts need not share support.

This comparison applies to the exchange layer of the weighted carry model, not to the full Lean height condition. The replay checks determinantal divisors against the component law for 420 graphs with edge surcharges.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a, pow=(p,j)=>BigInt(p)**BigInt(j);
function det(A){return A.length===0?1n:A[0].reduce((s,a,j)=>s+BigInt(j%2?-1:1)*a*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function sub(m,k,s=0){if(!k)return [[]];let out=[];for(let j=s;j<=m-k;j++)for(const q of sub(m,k-1,j+1))out.push([j,...q]);return out;}
function chart(v,E){
 const par=v.map((_,i)=>i),f=i=>par[i]===i?i:(par[i]=f(par[i])),a=[];
 for(const [i,j,t] of E.slice().sort((a,b)=>a[2]-b[2])){
  let u=f(i),w=f(j);if(u===w)continue;if(v[u]>v[w]) [u,w]=[w,u];
  a.push(t-v[w]);par[w]=u;
 }return a.sort((a,b)=>a-b);
}
function test(v,E,p){
 const b=chart(v,E);
 const M=v.map((w,k)=>E.map(([i,j,t])=>i===k?pow(p,t-w):j===k?-pow(p,t-w):0n));
 let sum=0;for(let k=1;k<=b.length;k++){
  sum+=b[k-1];let g=0n;
  for(const I of sub(v.length,k))for(const J of sub(E.length,k))g=gcd(g,det(I.map(i=>J.map(j=>M[i][j]))));
  if(g!==pow(p,sum))throw Error(JSON.stringify({v,E,p,k,b,g:String(g)}));
 }
}
let n=0,x=37;const rng=m=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x%m;};
for(const p of [2,3,5])for(let k=0;k<140;k++){
 const N=2+rng(4),v=Array.from({length:N},()=>rng(5)),E=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(j===i+1||rng(3)===1)E.push([i,j,Math.max(v[i],v[j])+rng(3)]);
 test(v,E,p);n++;
}
console.log({n, example:chart([0,4,1,3,0],[[0,1,4],[1,2,4],[2,3,3],[3,4,3]])});
```
