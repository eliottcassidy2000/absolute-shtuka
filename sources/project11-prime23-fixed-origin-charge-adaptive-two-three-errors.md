# Named wild charges: the first adaptive saving and when the last read is too late

Fix the origin in [Euler's 22-state charge code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a75d17dce59feb18e03a46ccc0289a8e7238efe/sources/project11-physical-23-minimum-named-charge-code.md), and read distinct nonzero sites. This is a different scope from the [free-origin charge decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90cf931bd6d7f643c9e6e8729cd728dc2babf84b/sources/project11-prime23-moving-origin-adaptive-charge-budget.md).

| wrong reports | flagged erasures | sharp adaptive reads |
|---:|---:|---:|
| 0 | 0 | 2 |
| 1 | 0 | 4 |
| 1 | 1 | 5 |
| 2 | 0 | 6 |
| 2 | 1 | 7 |
| 3 | 0 | 8 |

The first saving over a fixed bank is at **two wrong reports** (six vs seven). Only the last read needs to adapt here. Read sites **1,2,15,17,18** first. Their minimum pair distance is four. Consequently any ambiguous prefix is compatible with two or more candidates each already using both errors. The exact finite replay finds at most two survivors on every ambiguous prefix, so one unused distinguishing site finishes. There are 45 distinct terminal ambiguous states when candidates are grouped by spent errors, not necessarily 45 report strings.

At **three wrong reports**, eight adaptive reads suffice but seven fixed sites plus one adaptive site cannot work. For a prefix bank of seven sites, at least one pair must agree in two or more. Otherwise deleting any site gives a six-site bank with minimum distance five, contrary to Euler's exact fixed-bank result. On that pair, the adversary can keep both compatible through the prefix while leaving at least one error unspent in one state, since the prefix distance is at most five. The final answer can still coincide. The same argument rules out final-read-only feedback at the lower bound 2e+2 for every e≥3 for which this many distinct probes are available. It does not rule out deeper adaptive policies.

## Lower bound and replay

Every first column has a collision, by the dilation symmetry and the 14-value first column. The two colliding states can receive the same clean first answer; on every later disagreement the adversary can spend either state's error or an erasure. This forces at least 2e+f+2 reads. In the minimax below L[i] tracks exactly i mismatches, and erasures remove the physical site without updating either state's mismatch count. Every admissible wrong residue is considered. If the remaining number of reads or available differing sites does not exceed a pair's combined remaining error budget plus the erasure budget, that pair defeats every policy. At the empty history any first site is equivalent under dilation, including the corresponding relabeling of charge values. The solver never reuses a physical site. Replay the (upper) thresholds and the fixed prefix separately.

```js
const p=23,N=p-1, M=x=>(x%p+p)%p, I=[0], E=Array(p).fill(0);
for(let j=1;j<p;j++){let z=1;while(j*z%p!==1)z++;I[j]=z}
for(let x=1;x<p;x++){let z=1;for(let j=1;j<p;j++){z=z*x%p;E[x]=M(E[x]+z*I[j]);}}
const holes=[2,11,20,21,22];
const m=Array.from({length:p},(_,u)=>u===0||holes.includes(u)?0:u===8?2:1);
const q=Array.from({length:p},(_,x)=>x?M(x*m.reduce((a,k,u)=>a+k*E[u*I[x]%p],0)):0);
const C=Array.from({length:N},(_,a)=>Array.from({length:N},(_,x)=>M((a+1)*q[(x+1)*I[a+1]%p])));
const all=(1<<N)-1, F=C[0].map((_,j)=>Array.from({length:p},(_,v)=>C.reduce((m,c,i)=>m|((c[j]===v?1:0)<<i),0)));
const agree=C.map(a=>C.map(b=>a.reduce((m,y,i)=>m|((y===b[i]?1:0)<<i),0)));
function bits(s){let a=[];for(;s;s&=s-1)a.push(31-Math.clz32(s&-s));return a;}
function win(errors,limit,erasures=0){
let memo=new Map(),ops=0;
function f(mask,L,r,e){
 let U=L.reduce((a,b)=>a|b,0);if(!(U&(U-1)))return 0;if(!r)return -1;
 let cand=L.flatMap((u,i)=>bits(u).map(a=>[a,errors-i]));
 for(let i=0;i<cand.length;i++)for(let j=0;j<i;j++){let [a,x]=cand[i],[b,y]=cand[j]; if(r<=x+y+e||bits((all^mask)&~agree[a][b]).length<=x+y+e)return -1;}
 let key=[mask,r,e,...L].join('/');if(memo.has(key))return memo.get(key);ops++;
 for(let j of (mask?bits(all^mask):[0])){
  let J=mask|(1<<j); if(e&&f(J,L,r-1,e-1)<0)continue;
  let B=[];
  for(let v=0;v<p;v++){let a=F[j][v];let K=L.map((m,x)=>(m&a)|(x?L[x-1]&~a:0));let U=K.reduce((a,b)=>a|b,0);if(U&(U-1))B.push([K,bits(U).length]);}
  B.sort((a,b)=>b[1]-a[1]);
  if(B.every(([K])=>f(J,K,r-1,e)>=0)){memo.set(key,j+1);return j+1;}
 }
 memo.set(key,-1);return -1;
}
let v=f(0,[all,...Array(errors).fill(0)],limit,erasures);return {errors,limit,erasures,v,ops};
}
for(const [e,r,f] of [[0,2,0],[1,4,0],[1,5,1],[2,6,0],[2,7,1],[3,8,0]])
 if(win(e,r,f).v<0)throw Error("upper bound failed");
const S=[1,2,15,17,18].map(x=>x-1);
const bank=S.reduce((m,j)=>m|(1<<j),0), seen=new Set(), bad=new Set();
for(let a=0;a<N;a++)for(let b=0;b<a;b++)if(bits(bank&agree[a][b]).length>1)throw Error("prefix distance");
function verify(i,L){
 const U=L.reduce((a,b)=>a|b,0);if(!(U&(U-1)))return;
 const k=[i,...L].join('/');if(seen.has(k))return;seen.add(k);
 if(i===S.length){
  const A=bits(U);if(A.length!==2||L[0]||L[1]||!(all&~bank&~agree[A[0]][A[1]]))throw Error(k);
  bad.add(k);return;
 }
 for(const a of new Set(F[S[i]].map(x=>x&U)))verify(i+1,L.map((m,j)=>(m&a)|(j?L[j-1]&~a:0)));
}
verify(0,[all,0,0]);if(bad.size!==45)throw Error(bad.size);
```

This decodes a minimum residue inventory, not its higher root digits or the terminal Witt witness.
