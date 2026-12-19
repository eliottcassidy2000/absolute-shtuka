# A shifted residue test detects tournament orientation without changing the forest law

Let \(G\) be a finite simple graph with each edge given a reference orientation \(u\to v\). Label its vertices by independent uniform elements \(X_u\) of a finite abelian group \(A\) of order \(Q\). Give each edge a fixed directed mark \(a_{uv}\in A\); test \(X_v-X_u\ne a_{uv}\). With every mark zero this is the [graphic chromatic-polynomial control](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3f446658f5a0864ac7a39eddd90d476ab4de34a/research/hardy-shared-residue-tests-graphic-cycle-law.md).

**Exact law.** Every forest still has independent edge tests of success probability \(1-1/Q\), regardless of orientation or marks. More generally, let \(S\) be a subset of edges and \(c(S)\) the component count of the graph \((V,S)\) including isolates. The probability that every test in \(S\) *fails* is \(Q^{c(S)-|V|}\) if every oriented cycle sum of its marks is zero, and is zero otherwise. Thus inclusion-exclusion over the cycle-compatible subsets gives the all-pass probability. To prove the joint failure law, choose one label per connected component, propagate differences along a spanning forest, and check the remaining edges against their signed fundamental cycles. This is exact over arbitrary finite abelian groups; it needs no random basis change.

**Orientation-sensitive test.** Use the same nonzero element \(a\) of order three on every displayed arc even when comparing two different orientations. A cyclic triangle has cycle sum \(3a=0\); a transitive triangle has sum \(a+a-a=a\ne0\). Both have the same single-edge and pairwise success probabilities. Their all-pass probabilities are respectively \(1-3/Q+2/Q^2\) and \(1-3/Q+3/Q^2\). Flipping one arc of a directed three-cycle turns it transitive and changes the probability by exactly \(1/Q^2\); a bridge flip cannot change the law. Global reversal is invisible by the substitution \(X_v\mapsto-X_v\), so this test deliberately does not distinguish a tournament from its full converse.

For the four tournament classes on four vertices the all-pass laws are the following, with \(z=1/Q\):

| sorted outdegrees | all-pass polynomial |
|---|---|
| 0123 | \(1-6z+15z^2-14z^3\) |
| 0222 or 1113 | \(1-6z+14z^2-13z^3\) |
| 1122 | \(1-6z+13z^2-10z^3\) |

At \(Q=3\) the labeled counts are 12, 6, 6, and 6 out of 81. At $Q=9$ the counts are 3276, 3204, 3204, and 3150 out of 6561, so the strong class separates from the middle converse pair. Thus the coefficient of \(z^2\) recovers the number of directed triangles, but the two non-self-converse classes in the middle remain paired. The counts 12 and 24 here are labeled residue assignments, not orbit sizes or Hamilton-spine multiplicities.

These four polynomials can be evaluated by testing the cycle sums on each of the 64 edge subsets, as in the following replay. It independently checks 425,088 labeling cases over \(A=\mathbb F_3\) and \(A=\mathbb F_3^2\) for all 64 arc orientations. This is a local finite graph test, not a construction of a Frobenius descent datum.

```js
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const catalog=new Map();let checks=0;
for(let t=0;t<64;t++){
 const es=E.map(([u,v],i)=>(t>>i)&1?[v,u]:[u,v]);let labels=Array(4).fill(0);
 const coeff=Array(4).fill(0);
 for(let s=0;s<64;s++){
  let adj=Array.from({length:4},()=>[]),e=0,seen=[],cc=0,ok=true;
  for(let i=0;i<6;i++)if(s>>i&1){e++;let[u,v]=es[i];adj[u].push([v,1]);adj[v].push([u,2]);}
  for(let u=0;u<4;u++)if(seen[u]==null){cc++;seen[u]=0;let q=[u];for(let v of q)for(let[w,b] of adj[v]){
   const x=(seen[v]+b)%3;if(seen[w]==null){seen[w]=x;q.push(w)}else if(seen[w]!==x)ok=false;
  }}
  if(ok)coeff[4-cc]+=e%2?-1:1;
 }
 let deg=[0,0,0,0];for(const[u,v] of es)deg[u]++;
 const key=deg.sort().join("");
 if(catalog.has(key)&&String(catalog.get(key))!==String(coeff))throw Error(key);
 catalog.set(key,coeff);
 for(let Q of [3,9]){
  let count=0;for(let n=0;n<Q**4;n++){
   let j=n;for(let i=0;i<4;i++){labels[i]=j%Q;j=Math.floor(j/Q);}
   if(es.every(([u,v])=>Math.floor(labels[u]/3)!==Math.floor(labels[v]/3)||(labels[v]%3-labels[u]%3+3)%3!==1))count++;
   checks++;
  }
  if(count!==coeff.reduce((a,b,i)=>a+b*Q**(4-i),0))throw Error([t,Q,count,coeff]);
 }
}
console.log([...catalog],checks);
```
