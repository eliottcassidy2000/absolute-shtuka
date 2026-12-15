# Exactly 27 right-shore links recover the 288-read optimum

Use the [fixed-pencil ternary fixture](https://github.com/eliottcassidy2000/absolute-shtuka/commit/669d99277cb9a807860dcfa8abfe08de6075f9f0) with 192 free graph–graph residual digits. A named sum mixes two **different** meetings on a common graph, and coefficients are +1 on both components. The [one-shore price](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74628154ed6c8e740f4cd3c56b2ff08f75b03b21/sources/fermat-project11-ternary-pencil-one-shore-sums-only-327.md) is 327 reads when the common graph must always be on the left. The [two-shore optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ca470c0709c62f38bc155d6c75a5c002907e963/notes/project11-ternary-pencil-geometric-288-read-bank.md#stronger-restriction-different-meetings-in-every-report) is 288.

**Result:** to achieve exactly 288 reads correcting one wrong ternary response, the minimum number of right-shore reads is **27**. All other 261 queries may stay on the left. This reconstructs the supplied residual digits, not a new incidence lift or any Lean-selected pivot.

## Necessity by local degree and cut parity

Each of the 192 free digits must occur at least three times, since its isolated nonzero change otherwise gives answer distance less than three. At exactly 288 two-term queries, every digit has degree three. Partition the query graph into the 27 left-graph blocks, of sizes six and eight. Every such block has an even number of vertices, so the number of incident cross-block reads is even. It cannot be zero: the one-shore theorem requires eleven reads on a six-digit block or thirteen on an eight-digit block, whereas isolated cubic blocks use only nine or twelve. Hence every block uses at least two cross-block incidences. Each right-shore query contributes two, so at least 27 are needed. Distinct meetings sharing a right graph cannot also share the left graph on this fixture.

## Sufficiency with a named cycle

Every block contains two disjoint triangles on six digits. For a six-digit block keep two edges matching the triangles, and let the two unmatched digits be its ports. For an eight-digit block use three matching edges, subdivide two of them with its two remaining digits, and let those subdivision vertices be the ports. Join all 27 blocks in a cycle using one right-shore read per cycle edge. The replay finds the following left-block order and common right anchors, using the fixture's indices from zero:
```
left:  0,5,20,1,3,8,10,21,13,2,9,6,17,23,15,7,4,25,19,16,22,11,12,14,18,26,24
right: 8,21,20,7,7,15,15,12,22,16,13,13,17,17,18,23,3,14,2,5,24,24,24,0,0,11,4
```
Inside each block the replay assigns named digits to the template subject to both port anchors and the distinct-meeting rule. If the two anchors at a block happen to be the same right graph, the two ports use the different digits of that meeting, but neither external read combines those two digits with one another.

A zero-sum response forces the values at the ends of every retained query edge to be negatives of each other. Delete any two edges. Every resulting component still contains an intact triangle:
- If some triangle is split across a component boundary, its two crossing triangle edges consume both deletions. Every selected vertex in that split triangle has an undeleted link path to the other triangle of its block, or, for an unmatched six-digit port, to a triangle in a neighboring block. That reached triangle cannot itself be split.
- If no triangle is split, a component containing no triangle can contain only subdivision ports. Any such port has two links into triangles; disconnecting both already uses the two deletions, leaving the external link intact. Its other endpoint is either already a triangle vertex or another port with intact links into triangles.

An odd cycle over F3 then forces zero at one vertex, hence zero throughout its connected component. This proves distance at least three; a singleton digit change gives equality. The replay independently verifies label legality, cubic degree, all 41,328 deletion pairs, and the right-shore count.

```js

function liftTest(q,M,f,verbose=false){
 const mod=x=>(x%q+q)%q;
 const inv=x=>{for(let y=1;y<q;y++)if(mod(x*y)===1)return y;throw Error("inverse");};
 const e=i=>Array.from({length:5},(_,j)=>+(i===j)),S=Array.from({length:5},(_,i)=>e(i)),p=e(2);
 const mul=(v,A)=>S.map((_,j)=>v.reduce((z,x,i)=>z+x*A[i][j],0));
 const norm=v=>v.map(mod),dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
 function rref(A,n){
  A=A.map(norm);const P=[];let r=0;
  for(let i=0;i<n;i++){let j=A.findIndex((v,k)=>k>=r&&v[i]);if(j<0)continue;
   [A[r],A[j]]=[A[j],A[r]];let k=inv(A[r][i]);A[r]=A[r].map(x=>mod(k*x));let B=A[r];
   for(let h=0;h<A.length;h++)if(h!==r&&A[h][i]){let k=A[h][i];A[h]=A[h].map((x,j)=>mod(x-k*B[j]));}
   P.push(i);r++;
  }
  return [A,P];
 }
 function annih(A){
  const [D,P]=rref(A,5),F=[];
  for(let j=0;j<5;j++)if(!P.includes(j)){let v=e(j);for(let i=0;i<P.length;i++)v[P[i]]=mod(-D[i][j]);F.push(v);}
  return F;
 }
 if(rref([p,e(3),e(4),M[3],M[4]],5)[1].length!==5)throw Error("pencil planes not complementary");
 let varN=0;
 function bank(B){
  const L=[];
  for(let u=0;u<q;u++)for(let v=0;v<q;v++)for(let w=0;w<q;w++){
   let H=[[1,0,u,v,w],[0,1,mod(-f[2]*w),mod(u-f[1]*w),mod(v-f[0]*w)]].map(v=>mul(v,B));
   const Z=S.slice(2).map(e=>mul(e,B));L.push({H,V:[Z.map((e,i)=>[varN+i,e]),Z.map((e,i)=>[varN+3+i,e])]});varN+=6;
  }
  for(let t=0;t<=q;t++){
   const b=t===q?e(4):[0,0,0,1,t];
   L.push({H:[p,mul(b,B)],V:[[],[[varN,mul(e(t===q?3:4),B)]]]});varN++;
  }
  return L;
 }
 function pointMap(L){
  const D=new Map();for(let t=0;t<L.length;t++)for(let j=0;j<=q;j++){
   let v=j===q?[0,1]:[1,j], z=S.map((_,i)=>v[0]*L[t].H[0][i]+v[1]*L[t].H[1][i]);
   let w=norm(z),i=w.findIndex(Boolean),u=inv(w[i]);v=v.map(a=>mod(a*u));
   const key=w.map(x=>mod(x*u)).join(',');
   if(key!==p.join(',')){if(D.has(key))throw Error("duplicated");D.set(key,[t,v]);}
  }return D;
 }
 const A=bank(S), B=bank(M), U=pointMap(A),W=pointMap(B),rows=[];
 return [...U].map(([p,[i]])=>[i,W.get(p)[0]]).filter(([i,j])=>i<q**3&&j<q**3);
 for(const [c,[i,u]] of U){
  const [j,v]=W.get(c);
  const X=A[i],Y=B[j],N=annih([...X.H,...Y.H]);if(N.length!==2)throw Error("distinct");
  const z=S.map((_,h)=>(u[0]*X.H[0][h]+u[1]*X.H[1][h]-v[0]*Y.H[0][h]-v[1]*Y.H[1][h])/q);
  if(!z.every(Number.isInteger))throw Error("bad residues");
  for(const n of N){
   let r=new Uint8Array(varN+1);
   for(let l=0;l<2;l++){
    for(const [i,w] of X.V[l])r[i]=mod(r[i]+u[l]*dot(n,w));
    for(const [i,w] of Y.V[l])r[i]=mod(r[i]-v[l]*dot(n,w));
   }
   r[varN]=mod(-dot(n,z));rows.push(r);
  }
 }
}
const M=[[2,2,0,0,2],[1,2,1,0,2],[0,0,1,0,0],[0,2,0,1,2],[1,1,2,2,0]],meet=liftTest(3,M,[0,2,1]);
const nbr=Array.from({length:27},(_,i)=>meet.filter(([v])=>v===i).map(([_,j])=>j));

const adj=nbr.map((a,i)=>nbr.flatMap((b,j)=>j!==i&&a.some(x=>b.includes(x))?[j]:[]));
function cyc(P){
 if(P.length===27)return adj[P.at(-1)].includes(P[0])?P:null;
 const used=new Set(P),D=v=>adj[v].filter(j=>!used.has(j)).length;
 for(const j of adj[P.at(-1)].filter(j=>!used.has(j)).sort((a,b)=>D(a)-D(b)||a-b)){const c=cyc([...P,j]);if(c)return c;}
 return null;
}
const C=cyc([0]);if(!C)throw Error("no cycle");const anchors=C.map((i,s)=>nbr[i].find(j=>nbr[C[(s+1)%27]].includes(j)));
const tri=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]];
const templates={6:{E:[...tri,[1,4],[2,5]],ports:[0,3]},8:{E:[...tri,[0,6],[6,3],[1,7],[7,4],[2,5]],ports:[6,7]}};
const E=[],name=[],last=[];
for(let s=0;s<27;s++){
 const i=C[s],N=nbr[i],D=2*N.length,T=templates[D],fix=[anchors[(s+26)%27],anchors[s]],A=[];
 const pool=N.flatMap(j=>[0,1].map(k=>[i,j,k]));
 function pick(v){if(v===D)return true;
 const k=T.ports.indexOf(v);
 for(let j=0;j<D;j++)if(!A.includes(j)&&(k<0||pool[j][1]===fix[k])){
  if(T.E.some(([a,b])=>a===v&&b<v&&pool[j][1]===pool[A[b]][1]||b===v&&a<v&&pool[j][1]===pool[A[a]][1]))continue;
  A.push(j);if(pick(v+1))return true;A.pop();
 }return false;}
 if(!pick(0))throw Error("no block "+i);
 const off=name.length;for(const j of A)name.push(pool[j]);last.push(T.ports.map(t=>t+off));
 for(const [u,v] of T.E)E.push([u+off,v+off]);
}
for(let s=0;s<27;s++)E.push([last[s][1],last[(s+1)%27][0]]);
const unique=new Set,adjq=Array.from({length:192},()=>[]);
for(let j=0;j<E.length;j++){const [a,b]=E[j],u=name[a],v=name[b];
 if(u[0]===v[0]&&u[1]===v[1]||u[0]!==v[0]&&u[1]!==v[1])throw Error("illegal query");
 unique.add([Math.min(a,b),Math.max(a,b)].join(","));adjq[a].push([b,j]);adjq[b].push([a,j]);}
if(E.length!==288||unique.size!==288||adjq.some(x=>x.length!==3))throw Error("budget");
for(let a=0;a<288;a++)for(let b=a+1;b<288;b++){
 const col=new Int8Array(192);
 for(let u=0;u<192;u++)if(!col[u]){
  const stack=[u];col[u]=1;let odd=false;
  for(let t=0;t<stack.length;t++){let v=stack[t];for(const [w,j] of adjq[v])if(j!==a&&j!==b){
   if(!col[w]){col[w]=-col[v];stack.push(w);}else if(col[w]===col[v])odd=true;
  }}if(!odd)throw Error("bipartite component after "+[a,b,u]);
 }
}
console.log({C,anchors,queries:E.length,rightShore:27,checked:288*287/2});

```

## The same links support a nested optimal one-erasure bank

Keep **all 27 right-shore reads unchanged**. In all but one block retain a Hamiltonian path between its two ports. In local numbering, the six-digit path is 0–1–2–5–4–3, and the eight-digit path is 6–0–1–2–5–3–4–7. In one eight-digit block instead use path 6–3–5–4–7, retain the triangle on 0,1,2, and include the bridge from 6 to 0. This is a literal sub-bank of the 288 reads. The inter-block paths give a cycle of length 189, connected by one edge to a triangle. There are 189+3+1=193 reads. Deleting the bridge leaves two odd cycles; deleting any other edge leaves a connected component with the other odd cycle intact. Thus one erasure is correctable. At least 193 were necessary since after one erasure 192 free ternary digits must still be determined.

This gives a nested clean/one-erasure/one-error bank if desired: delete one edge of the 193-read bank that is not one of the 27 right-shore reads to obtain a clean 192-read bank. A clean bank cannot use fewer than 192 symbols. The [independent two-port result](https://github.com/eliottcassidy2000/math/blob/ec026bc4c8c50d683a0e8b1c03b01daaab26c995/research/project11-pencil-288-sums-exactly-27-right-shore-links.md) uses the same outside-incidence lower bound; the path-and-triangle construction answers its nesting question without changing any chosen external link.

Append to the replay above:
```js

const K=[],s0=C.findIndex(i=>nbr[i].length===4);
function path(I){for(let i=0;i+1<I.length;i++)K.push([I[i],I[i+1]]);}
for(let s=0;s<27;s++){
 const size=2*nbr[C[s]].length,off=last[s][0]-(size===6?0:6);
 if(s===s0){path([6,3,5,4,7].map(i=>i+off));path([0,1,2,0].map(i=>i+off));K.push([off,off+6]);}
 else path((size===6?[0,1,2,5,4,3]:[6,0,1,2,5,3,4,7]).map(i=>i+off));
 K.push([last[s][1],last[(s+1)%27][0]]);
}
if(K.length!==193||K.some(([a,b])=>!unique.has([Math.min(a,b),Math.max(a,b)].join(","))))throw Error("not nested");
for(let e=0;e<K.length;e++){
 const adj=Array.from({length:192},()=>[]);for(let i=0;i<K.length;i++)if(i!==e){const [a,b]=K[i];adj[a].push(b);adj[b].push(a);}
 const c=new Int8Array(192);
 for(let u=0;u<192;u++)if(!c[u]){c[u]=1;const W=[u];let ok=false;
  for(let j=0;j<W.length;j++){let a=W[j];for(let b of adj[a])if(!c[b]){c[b]=-c[a];W.push(b);}else if(c[b]===c[a])ok=true;}
  if(!ok)throw Error("not robust");
 }
}
console.log({nested:K.length,right:27,indices:C});

```
