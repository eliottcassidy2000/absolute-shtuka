# Binary donor translations live only at the source and sink

In the [closed donor chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dd72299395a6e2f6cc7f0cf0b7a8ff7505139c00/sources/bombieri-lang-closed-donor-tournament-denominator-cutoff.md), let B≥2 be integral and label every arc of a full tournament T, |T|≥4, with ε in {0,1}. The equations are z_j=B(z_i+ε_ij). There are exactly **2+2s+2t** consistent labelings, where s,t indicate a source and sink. Every labeling has a unique rational scalar assignment. All vertices other than a source or sink share one state. This addresses the binary source alphabet on arbitrary orientations; the [sharp larger-alphabet theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a00c235ef1b637168d721156d0eb135c4b2ef102/sources/bombieri-lang-strong-donor-sharp-alphabet-span.md) studies strong orientations and a different threshold.

## Proof

Put x_i=−(B−1)z_i/B, so x_j=Bx_i−(B−1)ε_ij. The transitive-face cutoff gives (B−1)z_i integral everywhere; hence Bx_i is integral everywhere and x_j is integral at every vertex with an incoming arc.

There is an interior anchor of value b in {0,1}. If the tournament has a directed cycle, its return equation expresses x as a weighted average of binary digits, and that vertex has an incoming arc, so x is 0 or 1. Otherwise order the transitive tournament and use the triangle from vertices two, three and four. For a transitive triangle i→j→k and i→k, the start value is ε_ij+(ε_jk−ε_ik)/B; at vertex two this is integral. Thus b is binary.

A predecessor of the anchor has value (b+(B−1)ε)/B in [0,1]. If it has an incoming arc it must equal b, so only the source can differ. A successor either equals b or has extreme value −(B−1) or B. Every vertex lies between −(B−1) and B by adjacency to the anchor. If an extreme successor has an outgoing arc, the child lies outside that interval: the left extreme maps to at most −B(B−1), the right one to at least B²−(B−1). So only the sink can differ.

Write δ for the common label from the source to the interior and η for the common label from the interior to the sink. Interior labels are b; the two endpoint values are (b+(B−1)δ)/B and Bb−(B−1)η. If both endpoints exist the direct arc must have digit δ+η−b. For b=0 this excludes (δ,η)=(1,1); for b=1 it excludes (0,0). These conditions are sufficient by direct substitution. There are two assignments with neither endpoint, four with exactly one endpoint, and six with both. A transitive face determines one scalar uniquely and the complete orientations transmit that value to every other vertex.

In the labeled A000568 cover, if T_n=2^{n(n−1)/2}, summing consistent labelings over orientations gives 2T_n+4nT_{n−1}. On the unlabeled tournament catalog each vertex of the metagraph has the same local price rule: deletion of the unique source, or unique sink, is inverse to adding that marked endpoint, so the total number of decorated classes is 2a_n+4a_{n−1}, where a_n=A000568(n). Automorphisms cannot interchange source and sink and cannot act on the interior's one digit.

Archive bridge: the [marked Kummer torsor](https://github.com/eliottcassidy2000/math/blob/5bc3ea29025405f21f55cab619fefeddf37cbad1/05-knowledge/results/absolute_shtuka_kummer_torsor_overlap_20261209.md) keeps a compatibility datum through forgetting the frame; the nearby [composite field fibers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5db81e78606edaac140fd165ed9f4e5e9c9ad91b/sources/classgroups-composite-radical-fiber-cyclotomic-intersection.md) explicitly check a second generation condition after cyclic-layer arithmetic. Here the exact data lost by retaining only the interior digit are two extreme marks with one compatibility rule. This is a finite affine chart, not global arithmetic descent or a new verification of Lean.

## Replay (JavaScript, define report as console.log)

```js
for(const n of [4,5])for(const B of [2,225]){
 const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const M=1<<pairs.length, hist={};
 for(let o=0;o<M;o++){
  const E=pairs.map(([i,j],k)=>o>>k&1?[j,i]:[i,j]);
  const input=Array(n).fill(0),out=Array(n).fill(0);
  for(const [i,j] of E){input[j]++;out[i]++;}
  const endpoints=+input.includes(0)+ +out.includes(0);
  let actual=0;
  const ed=(i,j)=>E.findIndex(([u,v])=>u===i&&v===j);
  let tri;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)
   if(ed(i,j)>=0&&ed(j,k)>=0&&ed(i,k)>=0)tri=[i,ed(i,j),ed(j,k),ed(i,k)];
  const [v,ij,jk,ik]=tri;
  for(let m=0;m<M;m++){
   const x=Array(n).fill(null), bit=k=>m>>k&1;
   // Store B*x, with rational inverse transport where needed.
   x[v]=B*bit(ij)+bit(jk)-bit(ik);
   for(let k=0;k<E.length;k++){
    const [i,j]=E[k];if(i===v)x[j]=B*x[i]-B*(B-1)*bit(k);
    if(j===v)x[i]=(x[j]+B*(B-1)*bit(k))/B;
   }
   if(E.every(([i,j],k)=>x[j]===B*x[i]-B*(B-1)*bit(k)))actual++;
  }
  if(actual!==2+2*endpoints)throw Error([n,B,o,actual,endpoints]);
  hist[actual]=(hist[actual]??0)+1;
 }
 report(n,B,hist);
}
```
