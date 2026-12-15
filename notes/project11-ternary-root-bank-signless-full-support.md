# When graph coupling forces full support in a ternary root bank

The [seven/eight/nine-mode root budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b33852a15c993385f058f36e0355eb4f34e346ef/notes/project11-ternary-seven-eight-nine-mode-root-budgets.md) price independent root reads. The [signless threshold atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/937365c8c2561cdd9e2eabaa0e503637761151be/abstract-concepts/signless-two-threshold-weighted-fault-distance.md) suggests a different supplied comparison: add immutable constraints on sums of two named root values, then price erasures of the single-root reads. No such graph is inferred from the Lean release.

Work on the top ternary digit at the nine addresses (v,z)∈F₃². Continue to use the first k Lucas modes in index order v-first (the integer index is v+3z). Add a graph G with homogeneous conditions y_i+y_j=0 for every edge. They are conditions on the ambiguity vector, not extra degrees of freedom. Each vertex has a nonnegative weight equal to the erasure cost of its physical root reads.

## Exact component reduction

An odd-cycle component contributes zero in every witness, because 2 is a unit. Every bipartite component, including isolated vertices, contributes a signed vector s_j supported on the whole component, with one free scalar in F₃; signs are a bipartition. Take its cost to be the sum of its root weights. To decide which combinations are allowed by k modes, compute the component's syndromes for the omitted Newton modes. Then the minimum nonzero ambiguity cost is exactly the minimum weight of a circuit of those syndrome columns, or infinity if they are independent. Indeed a dependency lifts to a legal graph-coupled word with disjoint component supports; every dependency contains a minimal one, and costs are nonnegative. A circuit of size one means a zero syndrome, not a singleton physical vertex.

For k=7 or 8 one need not invert a Newton matrix. Set S_v=Σ_z y(v,z). Summing over z kills the constant and linear terms in the high digit, and reads a nonzero multiple of its quadratic coefficient. The top coefficient is constant in v at k=7 and affine at k=8. Equivalently:
```
k=7: S0 = S1 = S2;   component syndrome (S1−S0,S2−S0).
k=8: S0 + S1 + S2 = 0;   component syndrome S0+S1+S2.
k=9: no syndrome.
```
At k=7, price a cheapest zero column, a cheapest proportional pair of nonzero columns, or a cheapest triple of pairwise nonproportional columns. At k=8 only single zero columns and pairs of nonzero columns are needed.

## Connected trees and full support

For a connected bipartite graph, the only nonzero candidates have full support; either the bipartition sign pattern survives the relevant tests or there is no witness at all. At seven modes a tree with one positive vertex per low-digit branch works. At eight, a tree with three positives distributed (2,1,0) works, but it fails at seven. The nine-vertex star with one positive center still fails at both seven and eight: its sign imbalance is nonzero modulo three, and it first works at nine. Thus the answer depends on the named coupling, not just on the existence of a spanning tree.

More sharply, the first k allowing a nonconstant full-support sign pattern of a connected nontrivial tree is k=3. At k≤2 any nonconstant affine function of v hits zero. At k=3 all functions of v are available, so a positive vertical branch and two negative ones can form a connected tree via its bipartition. Among unordered nontrivial bipartitions, the numbers supported at k=3,7,8,9 are respectively 3,30,84,255. At seven, the plus counts in all three branches must be congruent: there are 2³+3³+3³=62 oriented sign words including the two constants. At eight the total plus count must be a multiple of three, giving 170 oriented sign words including the constants. The straight graph bank and the ordinary uncoupled root bank are not identified by this result.

## Checks

All 512 full-support signs were checked against the tensor Newton basis. A further 450 weighted rank-two syndrome banks were checked by enumerating every coefficient vector and comparing its minimum support to the three circuit types.

```js
function replay(){
 const f=x=>(x%3+3)%3;
 const bin=(n,k)=>k===0?1:k===1?n:n===2?1:0;
 const H=[0,0,0,0,0,0,0,0,0,0],E=[];
 for(let mask=0;mask<512;mask++){
  const y=Array.from({length:9},(_,i)=>mask>>i&1?1:2),a=[];
  for(let i=0;i<9;i++){
   let v=y[i];for(let j=0;j<i;j++)v-=a[j]*bin(i%3,j%3)*bin(i/3|0,j/3|0);
   a.push(f(v));
  }
  let k=9;while(k&&!a[k-1])k--;
  if(mask&1)for(let u=k;u<=9;u++)H[u]++;
  const s=[0,1,2].map(v=>f(y[v]+y[v+3]+y[v+6]));
  if((k<=8)!==(f(s[0]+s[1]+s[2])===0)||(k<=7)!==(s[0]===s[1]&&s[1]===s[2]))throw Error('syndrome');
  if(!(mask&1)||mask===511)continue;
  if(!E[k])E[k]=mask;
 }
 let trials=0,seed=428;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>16};
 for(let q=0;q<450;q++){
  const nb=1+rng()%8,cols=Array.from({length:nb},()=>[rng()%3,rng()%3]),w=cols.map(()=>rng()%21);
  let m=Infinity,z=Infinity;
  for(let r=1;r<3**nb;r++){
   let v=r,x=0,y=0,c=0;for(let j=0;j<nb;j++){const t=v%3;v=(v-t)/3;if(t){x+=t*cols[j][0];y+=t*cols[j][1];c+=w[j];}}
   if(!f(x)&&!f(y))m=Math.min(m,c);
  }
  const dep=(i,j)=>!f(cols[i][0]*cols[j][1]-cols[i][1]*cols[j][0]);
  for(let i=0;i<nb;i++){
   if(cols[i].every(v=>!v))z=Math.min(z,w[i]);
   for(let j=i+1;j<nb;j++){
    if(dep(i,j))z=Math.min(z,w[i]+w[j]);
    for(let k=j+1;k<nb;k++)if(!dep(i,j)&&!dep(i,k)&&!dep(j,k))z=Math.min(z,w[i]+w[j]+w[k]);
   }
  }
  if(m!==z)throw Error('distance');trials++;
 }
 return {H,E,trials};
}
const got=replay();
console.log(got);
```
