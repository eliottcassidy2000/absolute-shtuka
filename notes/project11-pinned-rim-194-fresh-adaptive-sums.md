# The pinned ternary rim needs exactly 194 fresh adaptive sums

This keeps the named rim in the fully adaptive result, complementing [the two-odd-rail construction](https://github.com/eliottcassidy2000/math/commit/73c46c9b1fc5c25e9af6ea260022a1288141b00c) and [the fixed-prefix obstruction](https://github.com/eliottcassidy2000/math/commit/5fa2f223e56229fafc6217689404e3721ea629b3). On the 192 free ternary digits of the [named pencil chart](https://github.com/eliottcassidy2000/absolute-shtuka/commit/669d99277cb9a807860dcfa8abfe08de6075f9f0), verify zero against one wrong reply. Every query is a sum of digits from different meetings that share one named graph. **Exactly 194 distinct sums per branch suffice, with all 27 pinned right links read on every branch.** One must change the final *part* of the erasure prefix when the first nonzero occurs. A fixed 193-read prefix still needs 195.

## Withhold a later old read after the singleton

Use the [193-edge barbell](https://github.com/eliottcassidy2000/math/commit/e6f9d0b127c50b89a28798ae38b71803f073a7a6) in the indexing of the [fresh-probe census](https://github.com/eliottcassidy2000/math/commit/9d468b986907e6b9cfc2dbda33da8bfde94f1d36). All 27 right links are queried first. On the reference transcript, the remaining old edges are sorted by decreasing distance in the replacement graph described below.
- If all old replies are zero, accept. Two nonzero replies always imply nonzero input.
- The four terminal suspect positions 93, 94, 96, 97 can keep the whole old bank and use one extra fresh sum, as in the prior census.
- Any other first nonzero at e names a later, unqueried **left** edge f(e). Skip f(e), ask the remaining old edges, and, if no second nonzero has appeared, ask the two fresh sums assigned to that branch. Accept iff both fresh replies are zero.

The last rule uses 192 old reads and two fresh reads. The rank obstruction applies only when all 193 old reads must be done before deciding how to react. An earlier deviation now changes which old read is never done.

## A projective line test for the two replacement sums

Let α be the unique relation of the 193-barbell bank; it has no zero coefficients. Let z be its hypothetical honest report (a word in α·z=0). Normalize the π-th coefficient vector β^(π) of each proposed fresh sum by writing r_i^(π)=β_i^(π)/α_i. For a pair of fresh queries write R_i=(r_i^(1),r_i^(2)) in F₃².

After a singleton y≠0 at e with f withheld, any nonzero alternative either has support {e,f} in z, or has support contained in {e,f,j} for one j≠e,f. In the latter case z_e=y and z_j is a nonzero symbol; the f component follows from the relation. On the former support z_e may be y or the other nonzero field element. The two fresh honest replies therefore equal
```
alpha_e z_e (R_e - R_f) + alpha_j z_j (R_j - R_f),
```
with the second term absent in the former case. Each such candidate has at most one lie charged to the prefix. For a nonzero candidate that already spent its lie, at least one nonzero fresh reply suffices. The candidate that has not spent its lie is the honest support-{e,f} case; both new replies must be nonzero.

The exact sufficient rule is consequently:
1. R_e and R_f differ in **both** coordinates, so the still-honest support-{e,f} candidate disagrees twice;
2. no R_j (j≠e,f) lies on the line through R_f and R_e off the point R_f.

The verification uses this stronger first condition in addition to the line test: read results on the old singleton transcript can correspond to a fully honest alternative, not just one that has already spent the lie.

## Lower bound

Even with repetitions the price is 194: a linear bank of distance at least two on 192 free coordinates needs at least 193 queries. Along the first 192 all-zero reports of any shorter tree there is a nonzero input with at most one disagreement. Its truthful final reply is also possible for the zero input with a lie. Thus no 193-query tree suffices.

## Labeled schedule and replay

For each pair of allowable fresh probes, place all 193 coordinates in the 3×3 array of their R points. An allowed replacement e→f is a nonaxial line with exactly one label at R_e, none at its third point, and at least one at R_f. Retain any witnessing pair and forbid f from being a pinned right edge. Reverse breadth-first search from the four terminal suspects reaches all 193 coordinates: 187 have distance one and two have distance two. The latter are positions 95 and 98; both can withhold position 1, which in turn can withhold a terminal edge. This order is compatible with querying all right links first since no allowed replacement target is a right link.

```js

const B=[[26,3,4,8],[10,19,7,20],[1,22,16],[6,7,26,1],[8,3,6,23],[8,21,10],[10,26,13,5],[23,6,1,18],[7,17,9,15],[13,16,8,20],[15,9,12],[19,24,23],[18,13,24,0],[12,5,22],[24,0,12],[4,18,17],[2,22,11,5],[13,4,17,21],[0,11,19],[2,14,18,16],[21,20,25],[15,9,12],[2,14,24,5],[25,17,6],[3,11,2,4],[3,14,22],[0,25,23,11]];
const cycle=[0,5,20,1,3,8,10,21,13,2,9,6,17,23,15,7,4,25,19,16,22,11,12,14,18,26,24];
const rim=[8,21,20,7,7,9,15,12,22,16,13,13,17,17,18,23,3,14,2,2,24,24,24,0,0,11,3];
if(new Set(cycle).size!==27||B.flat().length!==96)throw Error("fixture");
for(let j=0;j<27;j++)if(!B[cycle[j]].includes(rim[j])||
 !B[cycle[(j+1)%27]].includes(rim[j]))throw Error("port label");


const n=192, ff=x=>((x%3)+3)%3, V=[],L={};
for(let j=0;j<27;j++){
 const g=cycle[j],s=rim[(j+26)%27],t=rim[j],a=[s,...(s===t?[]:[t]),...B[g].filter(v=>v!==s&&v!==t)];
 L[g]={idx:V.length,a,p:s===t?1:2};
 for(let k=0;k<2*a.length;k++)V.push([g,a[k>>1]]);
}
const E=[];
for(let j=0;j<27;j++){
 const g=cycle[j],h=cycle[(j+1)%27],{idx,a,p}=L[g];
 E.push([idx+p,L[h].idx]);
 const w=a.length===3?(p===1?[0,4,2,5,3,1]:[0,4,3,1,5,2]):(p===1?[0,2,5,6,3,7,4,1]:[0,3,5,7,4,6,1,2]);
 const K=g===23?[[0,2],[0,4],[2,4],[1,3],[1,5],[3,5]]:w.slice(1).map((v,i)=>[w[i],v]);
 for(const [u,v] of K)E.push([idx+u,idx+v]);
}
const used=new Set(E.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join()));
if(V.length!==n||E.length!==n+1||used.size!==n+1)throw Error("bank size");
const A=E.slice(0,n).map(([a,b],i)=>{let v=new Uint8Array(2*n);v[a]=v[b]=v[n+i]=1;return v;});
for(let i=0;i<n;i++){
 let j=A.findIndex((r,j)=>j>=i&&r[i]);if(j<0)throw Error("rank");
 [A[i],A[j]]=[A[j],A[i]];
 if(A[i][i]===2)for(let k=i;k<2*n;k++)A[i][k]=2*A[i][k]%3;
 for(let j=0;j<n;j++)if(j!==i&&A[j][i]){let t=A[j][i];for(let k=i;k<2*n;k++)A[j][k]=ff(A[j][k]-t*A[i][k]);}
}
const [ea,eb]=E[n],alpha=Array.from({length:n+1},(_,i)=>i===n?1:ff(-A[ea][n+i]-A[eb][n+i]));
if(alpha.some(x=>!x))throw Error("not an erasure bank");
const Q=[];
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){
 const [g,r]=V[u],[h,s]=V[v];
 if((g===h)===(r===s)||used.has([u,v].join()))continue;
 const beta=Array.from({length:n+1},(_,i)=>i===n?0:ff((A[u][n+i]+A[v][n+i])*alpha[i]));
 const masks=[0n,0n,0n];beta.forEach((b,i)=>masks[b]|=1n<<BigInt(i));
 Q.push({u,v,beta,masks});
}

function routing(Q,n,roots,keep){
const N=n+1, W=Array.from({length:N},()=>new Int32Array(N)), grid=Array.from({length:9},()=>new Int16Array(N)),C=new Uint16Array(9);
const good=[];
for(let a=0;a<9;a++)for(let b=0;b<9;b++){const u=a%3,v=a/3|0,x=b%3,y=b/3|0;if(u===x||v===y)continue;good.push([a,b,(6-u-x)%3+3*((6-v-y)%3)]);}
for(let s=0;s<Q.length;s++)for(let t=s+1;t<Q.length;t++){
 C.fill(0);let A=Q[s].beta,B=Q[t].beta;
 for(let i=0;i<N;i++){const a=A[i]+3*B[i];grid[a][C[a]++]=i;}
 for(const [a,b,c] of good)if(C[a]===1&&C[b]&&C[c]===0){
  const w=W[grid[a][0]],k=s*Q.length+t+1;
  for(let h=0;h<C[b];h++){const f=grid[b][h];if(keep.has(f))continue;if(!w[f])w[f]=k;}
 }
}
const F=new Int32Array(N).fill(-1),D=new Int32Array(N).fill(-1),queue=roots.slice();
for(const j of roots)D[j]=0;
for(let j=0;j<queue.length;j++){const f=queue[j];for(let e=0;e<N;e++)if(D[e]<0&&W[e][f]){
 D[e]=D[f]+1;F[e]=f;queue.push(e);
}}
return {missing:Array.from(D).flatMap((h,i)=>h<0?[i]:[]),D:[...D],F:[...F],schedule:[...F].map((f,e)=>f<0?null:[(W[e][f]-1)/Q.length|0,(W[e][f]-1)%Q.length])};
}
const roots=[93,94,96,97],keep=new Set(E.flatMap(([a,b],i)=>V[a][0]!==V[b][0]?[i]:[]));
const out=routing(Q,n,roots,keep);
if(keep.size!==27||out.missing.length||out.D.filter(d=>d===1).length!==187||
   out.D.flatMap((d,e)=>d===2?[e]:[]).join()!=="95,98")throw Error("route");
const ord=Array.from({length:n+1},(_,i)=>i).sort((a,b)=>Number(keep.has(b))-Number(keep.has(a))||out.D[b]-out.D[a]||a-b);
const where=new Map(ord.map((x,i)=>[x,i]));
const decision=ord.map(e=>{
 if(out.F[e]<0){
  const a=Q.findIndex(({beta:b})=>b.every((v,i)=>i===e||v!==b[e]));
  if(a<0)throw Error("terminal");
  return {e,newSums:[[Q[a].u,Q[a].v]]};
 }
 const f=out.F[e], [s,t]=out.schedule[e];
 if(keep.has(f)||where.get(f)<=where.get(e))throw Error("named rim or order");
 const a=Q[s].beta,b=Q[t].beta,unit=[ff(a[e]-a[f]),ff(b[e]-b[f])];
 if(unit.includes(0))throw Error("one lie not yet spent");
 for(let j=0;j<=n;j++)if(j!==e&&j!==f)for(const z of [1,2]){
  if(!ff(unit[0]+z*(a[j]-a[f]))&&!ff(unit[1]+z*(b[j]-b[f])))throw Error("singleton alternative");
 }
 return {e,skip:f,newSums:[[Q[s].u,Q[s].v],[Q[t].u,Q[t].v]]};
});
console.log({order:ord,decision});
```
