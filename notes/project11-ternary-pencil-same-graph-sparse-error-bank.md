# The 288-read ternary fault bank mixes distinct meetings on a shared named graph

On the [fixed individual-pencil ternary fixture](https://github.com/eliottcassidy2000/absolute-shtuka/commit/669d99277cb9a807860dcfa8abfe08de6075f9f0), the 96 graph–graph meetings give 192 free ternary residual digits after the graph–pencil inputs are supplied. The [two-component read budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3ae1bed6b66efa1be13a5b269c272316bb61d97/notes/project11-hesse-full-chart-two-secants-per-coded-read.md#free-ternary-contrast-180-pair-reads-for-120-free-symbols) is 288 for one wrong reply. The same exact budget holds when the two components in **each** query must be incident to a common named graph. A query may use a sum or a difference; both are allowed ternary linear reads. In fact, no query needs to combine the two components of the same meeting.

## Decomposition and verification

Label the 27 left and 27 right graphs by the fixture's index order, starting at zero. Exactly fifteen left graphs have four graph–graph meetings and twelve have three. For a four-meeting graph, place the two components of each meeting at antipodal cube vertices and use the twelve signed cube edges. For the short graphs, pair
```
(left i, left j; common right k)
2, 25, 22
5, 20, 21
10, 13, 12
11, 18, 19
14, 21, 12
15, 23, 17
```
In each pair, put the four components not meeting k at sites 0–3 in the first half and 6–9 in the second half. The two meeting-k components are at sites 4,5 and 10,11. In each half put a K2,2 between the two pairs of non-shared digits. Attach one port to both vertices of the first pair and the other port to both vertices of the other pair. Connect the two halves by matching the ports. All internal edges use one left graph; all cross edges use the common right graph. The replay gives the signs explicitly as bit masks.

Write a signed read as x_u−s x_v, s∈{1,−1}. After any two answer positions are deleted, a zero report requires x_u=s x_v along each surviving edge. Every connected component has an inconsistent signed cycle, and therefore the only zero vector on it is zero, since 2 is invertible in F3. The two small banks are exhaustively checked on each deletion pair (66 for the cube and 153 for the joined bank). This proves answer distance at least three. Each bank has degree three at every component address, so a single nonzero coordinate has report weight exactly three. The total is 15·12+6·18=288. Fewer counts are impossible because each free coordinate must appear in at least three reads and each read can touch only two.

This is a local reconstruction of the overlap **residual digits**, not the hidden deformation kernel or the Lean-selected pivot. The [same-meeting pair construction](https://github.com/eliottcassidy2000/math/blob/21dd96648d78e2d2e9a63cea0b2dda93d99fadc0/research/ramanujan_project11_ternary_same_graph_pair_bank_288.md) uses sums only and a connected bank; the construction here instead avoids all same-meeting pairs and permits signed sums. No claim is made about requiring both at once.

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
const pairs=[[2,25,22],[5,20,21],[10,13,12],[11,18,19],[14,21,12],[15,23,17]],join=[[0,2],[0,3],[1,2],[1,3],[4,2],[4,3],[5,0],[5,1],[6,8],[6,9],[7,8],[7,9],[10,8],[10,9],[11,6],[11,7],[4,10],[5,11]];
const cube=Array.from({length:8},(_,i)=>[1,2,4].filter(j=>!(i&j)).map(j=>[i,i|j])).flat();
function verify(n,E,bits){for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++){
 let D=Array.from({length:n},()=>[]);for(let j=0;j<E.length;j++)if(j!==a&&j!==b){let [u,v]=E[j],s=(bits>>j&1)?-1:1;D[u].push([v,s]);D[v].push([u,s]);}
 let col=Array(n).fill(0);for(let u=0;u<n;u++)if(!col[u]){let stack=[u],bad=false;col[u]=1;while(stack.length){let v=stack.pop();for(let [w,s] of D[v])if(!col[w]){col[w]=s*col[v];stack.push(w);}else if(col[w]!==s*col[v])bad=true;}if(!bad)return false;}
 }return true;}

const seen=new Set(),names=(i,J)=>J.flatMap(j=>[0,1].map(k=>[i,j,k]));let count=0;
function bank(A,E,bits){
 if(!verify(A.length,E,bits))throw Error("distance");
 for(const [i,j] of E){const a=A[i],b=A[j];if(a[0]!==b[0]&&a[1]!==b[1])throw Error("nonlocal");if(a[0]===b[0]&&a[1]===b[1])throw Error("same meeting");}
 for(const v of A){const k=v.join(",");if(seen.has(k))throw Error("duplicate");seen.add(k);}
 count+=E.length;
}
for(let i=0;i<27;i++)if(nbr[i].length===4){const A=names(i,nbr[i]);bank([0,2,4,6,7,5,3,1].map(j=>A[j]),cube,298);}
for(const [i,j,k] of pairs){
 if(!nbr[i].includes(k)||!nbr[j].includes(k)||nbr[i].length!==3||nbr[j].length!==3)throw Error("wrong pairing");
 bank([...names(i,nbr[i].filter(l=>l!==k).concat(k)),...names(j,nbr[j].filter(l=>l!==k).concat(k))],join,262);
}
if(meet.length!==96||seen.size!==192||count!==288)throw Error("counts");
console.log({meetings:meet.length,components:seen.size,reads:count});

```

## Sums-only construction

The [independent switched matching](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ca470c0709c62f38bc155d6c75a5c002907e963/notes/project11-ternary-pencil-geometric-288-read-bank.md#stronger-restriction-different-meetings-in-every-report) attains both restrictions at once. Orient the connected 96-edge meeting graph so that every vertex has even indegree, by orienting non-tree edges arbitrarily and settling all vertices from the leaves of a rooted spanning tree; the parity at the root is automatic. At every graph line, pair its incoming meetings. For two incoming meetings at that line, swap their head ports in the inter-line matching. Each new pair consists of different meetings sharing that line, while the contracted meeting graph and graph-line cycles are unchanged. Thus the connected unsigned construction retains its fault proof and uses only sums. The block-signed construction above remains a separate explicit bank.
