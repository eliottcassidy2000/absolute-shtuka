# Census of nested erasure banks with Gauss's 27 pinned right links

**Finite Project 11 ternary pencil model.** [Gauss's exact 288-read bank](https://github.com/eliottcassidy2000/math/blob/ec026bc4c8c50d683a0e8b1c03b01daaab26c995/research/project11-pencil-288-sums-exactly-27-right-shore-links.md) contains exactly **15,032,385,536** 193-read one-erasure sub-banks retaining all its 27 named right links. Every such sub-bank has those 27 links on its bridge path. There are **2,495,375,998,976** ordered nestings with a 192-read clean bank that also keeps all 27 links. These count labeled query sets and pairs, respectively, not isomorphism classes. [Lagrange's existence proof](https://github.com/eliottcassidy2000/math/blob/c4e4ccb8f541ac135a6e301fbba91d69ca590f73/research/project11_ternary_nested_clean_erasure_error_banks_same_right_links.md) supplies one of the counted banks. The long bridge is specific to this parent, not a universal necessity.

## Local factorization

The kernel of the sum map on a connected component is zero exactly when that component contains an odd cycle: values alternate along each edge, and 2 is invertible in F3. This remains the criterion after each possible deletion. Consequently every component of an erasure bank needs at least one more edge than vertices (rank after an edge erasure). A 193-edge bank on 192 vertices is thus connected. All degrees are at least two; since the parent is cubic, exactly two vertices have degree three and all others degree two. In any one gadget the number of these degree-three vertices must be even: its internal degree sum is its total degree sum minus exactly two rim incidences. Thus only one gadget can have extra degree.

Every other gadget supplies a spanning path between its two ports. Any cycle separated from that path would be a disconnected component of the original bank. To check the special gadget, replace the external path between its ports by one temporary edge: the replaced path has odd length since the outside vertex count is even. Replacing an edge by an odd-length path preserves bipartite status of any surviving component, including when an edge of that path is erased (remaining pieces are trees attached to its two ends). The temporary graph must be connected and remain free of bipartite components after each single edge deletion. The temporary edge can be parallel to an internal edge; the check keeps edges separately indexed.

The four gadget rows, in order 6 same / 6 different / 8 same / 8 different, occur (3,9,4,11) times. Their spanning-path counts are (2,2,4,2), and their eligible special subgraph counts are (1,0,0,1). Thus the product of ordinary factors is 2^31 and the number of choices with exactly one special gadget is 2^31(3/2+11/2)=7*2^31. In both special cases deletion of the temporary edge disconnects its graph, so every right link in the actual bank is a bridge edge. Each 193-edge sub-bank allows deletion of any one of its 166 non-right edges to give a clean 192-read bank keeping the 27 links. Multiply by 166 for the ordered nesting count; a clean bank need not determine its parent uniquely.

## One switch can make the bridge short

[Nemenyi's alternative parent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/446119edd5e7d473edf7cb3a07eb67dbf6fd8c29/notes/project11-ternary-pencil-exact-right-shore-link-budget.md) has a 189-cycle joined to a triangle by one bridge. The same shape can be obtained from Gauss's parent by the minimal nontrivial degree-preserving edit: at group 5, replace 02 and 34 by 03 and 24 in the six-coordinate, different-meeting gadget (ports 0 and 2). Attachments and all other queries remain the same. The switched gadget contains the path 0–4–2, triangle 1–3–5 and matching 03,14,25. Retain the path, triangle and 03, and take spanning paths at all other gadgets. The rim cycle now has 189 vertices and 03 is the single bridge. The switched parent still corrects one error: the local internal weight is positive on each nonzero word and the weight including zero-anchored ports is at least three (replay below); hence one active gadget gives three responses, two give at least four, and three or more each give an internal response. A single removed edge and a single inserted edge cannot preserve each degree unless they are the same undirected edge.

## Replay (JavaScript)

```js
const report = (() => {
const B=[[26,3,4,8],[10,19,7,20],[1,22,16],[6,7,26,1],[8,3,6,23],[8,21,10],[10,26,13,5],[23,6,1,18],[7,17,9,15],[13,16,8,20],[15,9,12],[19,24,23],[18,13,24,0],[12,5,22],[24,0,12],[4,18,17],[2,22,11,5],[13,4,17,21],[0,11,19],[2,14,18,16],[21,20,25],[15,9,12],[2,14,24,5],[25,17,6],[3,11,2,4],[3,14,22],[0,25,23,11]];
const cycle=[0,5,20,1,3,8,10,21,13,2,9,6,17,23,15,7,4,25,19,16,22,11,12,14,18,26,24];
const rim=[8,21,20,7,7,9,15,12,22,16,13,13,17,17,18,23,3,14,2,2,24,24,24,0,0,11,3];
const boxes=[[6,1,"02 04 13 15 24 25 34 35"],[6,2,"02 04 13 14 15 25 34 35"],[8,1,"02 03 12 14 25 36 37 46 47 56 57"],[8,2,"02 03 12 14 16 35 37 46 47 56 57"]];
function comps(n,E){
 const g=Array.from({length:n},()=>[]),c=Array(n).fill(-1),odd=[];
 for(const[a,b]of E){g[a].push(b);g[b].push(a)}
 for(let i=0;i<n;i++)if(c[i]<0){
   const q=[i];c[i]=0;let non=false;
   for(let j=0;j<q.length;j++)for(const v of g[q[j]]){
     if(c[v]<0){c[v]=1-c[q[j]];q.push(v)}else if(c[v]===c[q[j]])non=true;
   }odd.push(non);
 }return odd;
}
const stats=boxes.map(([n,p,s])=>{
 const A=s.split(" ").map(w=>[...w].map(Number));let P=0,H=0;const charts=[];
 for(let m=0;m<1<<A.length;m++){
  const E=A.filter((_,i)=>m>>i&1);
  if(E.length!==n-1&&E.length!==n)continue;
  const d=Array(n).fill(0);d[0]++;d[p]++;
  for(const[a,b]of E){d[a]++;d[b]++}
  if(d.some(x=>x<2))continue;
  if(E.length===n-1){if(comps(n,E).length===1)P++;continue;}
  const F=[...E,[0,p]];
  if(comps(n,F).length===1&&F.every((_,i)=>comps(n,F.filter((_,j)=>i!==j)).every(Boolean))){
   H++; charts.push({E:E.map(e=>e.join("")).join(" "),rimBridge:comps(n,E).length===2});
  }
 }return {P,H,charts};
});
const K=Array(4).fill(0);
for(let i=0;i<cycle.length;i++){const prev=rim[(i+26)%27],next=rim[i],b=B[cycle[i]];if(!b.includes(prev)||!b.includes(next))throw Error("ports");K[(b.length-3)*2+Number(prev!==next)]++}
let total=1n;for(let i=0;i<4;i++)total*=BigInt(stats[i].P)**BigInt(K[i]);
let H=0n,keep=0n,bridge=0n;
for(let i=0;i<4;i++){
 const t=total*BigInt(K[i])/BigInt(stats[i].P);
 H+=t*BigInt(stats[i].H);
 bridge+=t*BigInt(stats[i].charts.filter(z=>z.rimBridge).length);
}
const pairs=H*193n-bridge*27n;
return {stats,K,total:String(total),H:String(H),bridge:String(bridge),pairs:String(pairs)};
})();
console.log(report);
if(report.H !== "15032385536" || report.H !== report.bridge ||
   report.pairs !== "2495375998976") throw Error("counts");
const switched="03 04 13 14 15 24 25 35".split(" ").map(w=>[...w].map(Number));
for (let k=1;k<3**6;k++) {
 let t=k;
 const x=Array.from({length:6},()=>{const a=t%3;t=(t-a)/3;return a;});
 const w=switched.filter(([a,b])=>(x[a]+x[b])%3!==0).length;
 if(w===0||w+Number(x[0]!==0)+Number(x[2]!==0)<3)throw Error("switch");
}
```

The mechanism is port-degree parity and a single exceptional local block. It is an exact census of one fixed finite bank, not a result on the full Lean or absolute-shtuka object.
