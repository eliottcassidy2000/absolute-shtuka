# The first joint trace fiber for any number of odd-prime axes

Let \(m=\prod_{i=1}^k p_i\), with distinct odd primes and \(k\ge2\). In the cyclic order-dividing-\(m\) complex sector keep rank and one trace at each conductor divisible by at least two primes. Forget just the individual conductors \(p_i\). By Galois conjugation of integer eigenvalue multiplicities, each trace here stands for its whole conductor orbit. This extends the [two-odd-prime cross](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80a727678b6650e33f197956b0f587cd848826ee/sources/artin-two-odd-prime-first-mixed-trace-fibers.md).

For nonempty \(S\subseteq[k]\) the least rank with a difference active on exactly \(S\) is
\[
 T_S=\left(\prod_{i\notin S}p_i\right)\sum_{j>0}j[z^j]\prod_{i\in S}(p_i-2+z+z^{-1}).
\]
All minimizers on the active axes have one plus and one minus on each. At the first full-active rank \(T_{[k]}\), there are exactly \(\frac12\prod_i p_i(p_i-1)\) fibers with a full-active difference. Each consists of exactly two arrays of full order. For \(m=3\cdot5\cdot7=105\), the first genuinely three-axis rank is
\[
 pq+pr+qr-2(p+q+r)+6=47 ,
\]
with 2,520 two-array fibers. The constant 6 in this case is the positive mass of \((z+z^{-1})^3\): the three single-charge configurations and one positive charge of size three.

## Proof

An equal-rank difference \(D\) invisible to this menu has Fourier support only on the individual axes. This is equivalent to \(D(x)=\sum_i u_i(x_i)\). One can take the components integral: relative to the all-zero cell, take the integral coordinate differences on the axes and one additive constant. The rank condition, reduced modulo \(p_i\) after dividing out the other prime factors, shows each coordinate function has integral mean. Subtracting all those means (and absorbing the starting constant) gives the unique sum-zero components \(u_i\).

For any integer vector of sum zero that is not zero, a vector with values \(1,-1,0,\ldots,0\) is majorized by it. For a direct argument, repeatedly move one unit from a current maximum to a current minimum until the vector has positive mass 1; such a transfer never increases the sum of a convex function of the entries. Apply this to the functions \(z\mapsto|z+c|\) for the fixed contributions \(c\) of the other coordinates. Replace all other active components by unit pairs before evaluating the possible strictness for the one component in question. There is at least one location where all the other unit components vanish, since the prime lengths are odd. At that location the absolute sum strictly decreases if the remaining component initially has positive mass greater than 1. Consequently there are no other minimizers. The positive mass of the resulting signed sum is given by its Laurent polynomial and forces rank at least that mass. The positive and negative parts themselves attain it.

Now take a full-active extremizer and let \(A=(\sum_i u_i)_+\) be its positive half at the threshold. No smaller active set can produce a partner of \(A\). In fact, for a proposed subtraction depending only on a proper nonempty set \(S\), the available mass at an \(S\)-cell is at most the minimum of \(A\) over the other coordinates, namely \((\sum_{i\in S}u_i-(k-|S|))_+\). Summed over \(S\)-cells this is strictly less than the least positive mass of any difference active on these axes in that grid: \(\sum(\sum_{i\in S}u_i)_+\). The inequality is strict at the all-plus cell. Thus the other member must differ on every axis. The unique entry \(k\) of \(A\) identifies the plus coordinates. Varying just one coordinate along the line through this entry, the unique minimum \(k-2\) identifies the minus coordinate. This pins the partner completely. Reversing all signs swaps the two arrays, proving the count. Each array has support projecting onto at least two labels on every axis (onto every label if \(k\ge3\)), which guarantees full order.

The calculation gives a sharp distinction between independent axis repairs and an actual joint change on the same multiplicity grid. It is a model for retained mixed comparisons, not yet cross-prime Frobenius gluing over Spec Z.

```js
function run(P){
 const cells=[];function tuples(i,x){if(i===P.length)cells.push(x);else for(let j=0;j<P[i];j++)tuples(i+1,[...x,j]);}tuples(0,[]);
 const name=new Map(cells.map((x,i)=>[x.join(),i])), str=cells.map(x=>x.map((v,j)=>name.get(x.map((_,i)=>i===j?v:0).join())));
 const F=new Map;let first=null;function poles(i,path){
  if(i<P.length){for(let a=0;a<P[i];a++)for(let b=0;b<P[i];b++)if(a!==b)poles(i+1,[...path,[a,b]]);return;}
  const X=cells.map(x=>Math.max(0,x.reduce((s,v,j)=>s+Number(v===path[j][0])-Number(v===path[j][1]),0)));
  const R=X.reduce((a,b)=>a+b);if(first===null)first=R;else if(R!==first)throw Error('rank');
  const key=X.map((n,i)=>n-str[i].reduce((s,j)=>s+X[j],0)+(P.length-1)*X[0]).join();
  F.set(key,(F.get(key)||0)+1);
 }poles(0,[]);
 if([...F.values()].some(n=>n!==2))throw Error('fiber');
 return [P,first,F.size];
}
for(const P of [[3,5],[3,5,7]])console.log(run(P));
```
