# The whole signed first-carry mass polynomial first misses P6 on eleven-vertex trees

The [ten-vertex subdivision pair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/663ebafd5df101843e3f220bce16a2d402157651/sources/bombieri-lang-subdivision-donor-ising-three-state-separation.md) matches the independent-set and both P5 counts but is distinguished by signed mass. The stronger blind spot first occurs on **eleven vertices**. There is exactly **one unordered pair** at that order with the same degree multiset, the same first-carry mass polynomial even after forgetting the phase, and the same P5 counts but different P6 counts. In fact the pair agrees even on the full *marked* mass polynomial. The two rooted representatives are
`(()()(()())((()(()))))` and `(()()(())(()((()()))))`.
Their reverse-P5 counts are both 259200; their P6 counts are 466980 and 466972. The second carry formula therefore separates their donor counts by **16**, for every B≥3, at span 2B−1. First-carry mass on the bidirected subdivisions fails to distinguish them at span B.

## Two-spin reduction that keeps the degree sign

Given a tree H with E edges, subdivide every edge once. Use the signed independent-set weight putting a factor x to the negative degree on selected original vertices, and x² on selected subdivision vertices. If T is the set of *unselected* original vertices, the allowed selected subdivision sites are exactly the edges inside T. Multiplying the signed Laurent polynomial by x^(2E) gives
[
 Q_H(x)=sum_{T\subseteq V(H)}x^{\sum_{v\in T}\deg(v)}(1+x^2)^{|E(T)|}.
]
It is a two-spin partition polynomial on the original tree with polynomial edge matrix [[1,x],[x,x²+x⁴]]. The [signed arc-mass identification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e214465468b6982c0dd20bc0a4d8aa7390b8b0ae/sources/littlewood-bipartite-donor-arc-mass-signed-independent-set-enumerator.md) means the unmarked test uses Q_H plus its reversal about degree 2E. Other first-carry phases depend only on the degree multiset. Equality of Q also includes the ordinary independent-set count by x=1; forward P5 is fixed by tree order.

The replay compares both mass tests and both remaining spin counts. It generates every rooted tree as a sorted multiset of earlier rooted trees, then identifies unrooted trees by the minimum sorted rooted string over all vertices. It exhausts the 106 unrooted trees on ten vertices and all 235 on eleven. This result is exact for trees and their once-subdivided affine donor charts, not the original Lean coefficient gate.

```js
const Z=[[1,1,0],[1,2,1],[0,1,1]],Y=[[2,1,0],[1,2,1],[0,1,1]];
const sum=A=>A.reduce((s,x)=>s+x,0);
function add(A,B){const C=Array(Math.max(A.length,B.length)).fill(0);for(let i=0;i<C.length;i++)C[i]=(A[i]??0)+(B[i]??0);return C;}
function sh(A,k){return Array(k).fill(0).concat(A);}
function mul(A,B){const C=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)if(A[i])for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return C;}
function make(K){return {K,n:1+sum(K.map(x=>x.n)),q0:K.reduce((a,x)=>mul(a,add(x.q0,sh(x.q1,1))),[1]),
 q1:K.reduce((a,x)=>mul(a,add(sh(x.q0,1),add(sh(x.q1,2),sh(x.q1,4)))),[1]),
 v:Z.map(r=>K.reduce((s,x)=>s*sum(r.map((c,j)=>c*x.v[j])),1)),
 w:Y.map(r=>K.reduce((s,x)=>s*sum(r.map((c,j)=>c*x.w[j])),1))};}
function parse(s){let i=0;function f(){if(s[i++]!=='(')throw Error();const k=[];while(s[i]==='(')k.push(f());if(s[i++]!==')')throw Error();return make(k);}const R=f();if(i!==s.length)throw Error();return R;}
const code=x=>'('+x.K.map(code).join('')+')';
function stats(R){const q=add(R.q0,R.q1),poly=q.map((v,j)=>v+q[q.length-1-j]),D=[];function go(x,d){D.push(x.K.length+d);for(const c of x.K)go(c,1);}go(R,0);return {poly,q,D:D.sort((a,b)=>a-b),Z:sum(R.v),Y:sum(R.w)};}

function canon(K){const V=[];function add(x,p){const i=V.length;V.push([]);if(p>=0){V[i].push(p);V[p].push(i);}for(const c of x.K)add(c,i);}add(K,-1);
 const f=(i,p)=>'('+V[i].filter(j=>p!==j).map(j=>f(j,i)).sort().join('')+')';
 return V.map((_,i)=>f(i,-1)).sort()[0];
}
let all=[make([])];const N=[];
for(let n=2;n<=11;n++){
 const out=[],K=[],C=new Map();
 function go(rem,j){if(!rem){const x=make(K.slice());out.push(x);const k=canon(x);if(!C.has(k))C.set(k,[code(x),stats(x)]);return;}
 for(let i=j;i<all.length&&all[i].n<=rem;i++){K.push(all[i]);go(rem-all[i].n,i);K.pop();}}
 go(n-1,0);all.push(...out);
 const M=[...C.values()], U=[],V=[];
 for(let i=0;i<M.length;i++)for(let j=0;j<i;j++){
  const [s,p]=M[i],[t,q]=M[j];if(p.Y===q.Y||p.Z!==q.Z||p.D.join()!==q.D.join()||p.poly.join()!==q.poly.join())continue;
  const row=[s,t,p.Y,q.Y,p.q.join()===q.q.join()];U.push(row);if(row[4])V.push(row);
 }
 N.push({n,c:C.size,unmarked:U,marked:V});
}
if(N.map(x=>x.c).join()!=="1,1,2,3,6,11,23,47,106,235"||N.slice(0,-1).some(x=>x.unmarked.length))throw Error("enumeration");
const w=N.at(-1);
if(w.unmarked.length!==1||JSON.stringify(w.marked)!=='[["(()()(()())((()(()))))","(()()(())(()((()()))))",466980,466972,true]]')throw Error("unique pair");

```
