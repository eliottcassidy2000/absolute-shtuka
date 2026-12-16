# Effective cap verification is parameterized by unavoidable-slack width

The [linear-amortized cap verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1611e6f2847cead3ca7cf2217c54ca22af3e6681/sources/project04-effective-cap-verifier-linear-amortized-queue.md) works on the full 0…D grid. This is unnecessary when most of the degree is unavoidable even after caps.

Use N reports, an agreeing subset of size k, effective target degree D, Frobenius step W, and tame radical R. Report i has raw length h_i, cap c_i, and inevitable retained effective length l_i=ceil(max(0,h_i−c_i)/W). Define
```
L = sum of the k smallest l_i,   S = D−L,   κ = 1+min(k,N−k).
```
If S<0 there can be no bad agreeing subset. Otherwise the minimum raw erasure cost for a bad agreeing set can be found exactly in **O(N log N+Nκ(S+1))** integer operations and **O(N+κ(S+1))** memory, with no assumption on how the caps are ordered. This bound is parameterized by reducible slack S, not by the absolute deflated degree. This is local hidden-index verification, not a specialization theorem.

## Two-sided bounds eliminate the degree grid

After i reports have been processed with exactly j selected, let P(i,j) be the sum of the j smallest lower lengths in that prefix, and Q(i,k−j) the sum of the k−j smallest lower lengths in the remaining suffix. The only total lengths worth retaining are the interval
```
P(i,j) ≤ s ≤ D−Q(i,k−j).
```
Indeed the lower bound holds already, and exceeding the upper bound makes it impossible to complete to a bad subset, since no truncation can beat a future cap. The two optimizing selections in the disjoint prefix and suffix form one legal k-subset, so P+Q≥L. The interval width in states is at most S+1. Also max(0,k−N+i)≤j≤min(i,k), an interval of at most κ choices even when k is near N. These bounds use mandatory final cardinality as well as mandatory digits; prefix pruning alone does not give the result.

Store the intervals with their actual integer origins. Keep the two arrays (unrestricted and known tame violation) from the source algorithm; retain final totals s<D from the first array and s=D only from the second. A paid transition b∈[l,u−1] from a previous interval minimizes old(q)+Wq on the clipped sliding interval [s−u+1,s−l]. Even when integer origins are far apart, each previous row touches at most S+1 queue entries. Compare colors q mod R using the two distinct-color minima; the free transition b=u is a separate point test. This is the same exact cost recurrence, not a restriction on actual truncation strategies.

## Computing the bounds at the promised cost

Maintain the prefix and suffix as dynamic sorted inventories of the lower lengths (break ties by input index). A weight/count Fenwick tree gives the rank and the sum at the starting count in O(log N), while successor and predecessor pointers on the currently present ranks give subsequent consecutive counts in O(1) each. Each insertion or deletion needs one rank/select and two list splices. At each i the required rank counts are consecutive intervals on both sides, so computing all their sums costs O(log N+κ), not O(κ log N). Rolling the previous and current grids gives the stated memory. Arithmetic uses the same bit-length conventions as the original verifier.

## Replay

The test below agrees with brute raw-digit enumeration on 3,500 instances. A second case has **10,000 reports, k=9,998, effective degree 9,998,000,000,007 and slack just seven**. Only three cardinality rows and eight length cells per row are needed. The exact defeating cost is **389,866**: keeping all selected reports paid permits seven effective surplus digits, giving 9998·39−8·7, while using a free report uses five of those surplus digits and costs one more in the optimum. There are always retained digits violating tame divisibility at the equality boundary in the minimizing construction.

```js
function totalVerifier(h,c,k,D,W,R){
 const N=h.length,lo=h.map((x,i)=>Math.ceil(Math.max(0,x-c[i])/W)),hi=h.map(x=>Math.ceil(x/W));
 const ord=Array.from({length:N},(_,i)=>i).sort((i,j)=>lo[i]-lo[j]||i-j),rank=[];
 const val=[0,...ord.map(i=>lo[i])];ord.forEach((v,i)=>rank[v]=i+1);
 const S=D-val.slice(1,k+1).reduce((a,b)=>a+b,0);if(S<0)return Infinity;
 function stock(){
  const cnt=new Int32Array(N+1),sum=new Float64Array(N+1),prev=new Int32Array(N+1),next=new Int32Array(N+1);
  function walk(T,i){let v=0;for(;i;i-=i&-i)v+=T[i];return v;}
  function kth(t){let i=0;if(!t)return 0;for(let k=2**Math.floor(Math.log2(N));k;k=Math.floor(k/2))if(i+k<=N&&cnt[i+k]<t){i+=k;t-=cnt[i];}return i+1;}
  function ch(i,e){
   if(e===1){
    const p=kth(walk(cnt,i-1)),q=next[p];prev[i]=p;next[i]=q;next[p]=i;if(q)prev[q]=i;
   }else{next[prev[i]]=next[i];if(next[i])prev[next[i]]=prev[i];}
   for(let j=i;j<=N;j+=j&-j){cnt[j]+=e;sum[j]+=e*val[i];}
  }
  function take(a,b){let i=kth(a),s=walk(sum,i),r=[s];for(let j=a;j<b;j++){i=next[i];s+=val[i];r.push(s);}return r;}
  return {ch,take};
 }
 const P=stock(),F=stock();for(let i=1;i<=N;i++)F.ch(i,1);
 const I=Infinity,empty=[I,[]];
 function merge(x,y){let r=[];for(const z of x[1].concat(y[1]).sort((a,b)=>a[0]-b[0])){if(!r.some(w=>w[1]===z[1]))r.push(z);if(r.length===2)break;}return [Math.min(x[0],y[0]),r];}
 function queue(){
  const L=[],Q=[];
  function push(A,i,v){A.push([i,v,merge(A.at(-1)?.[2]??empty,v)]);}
  function turn(){if(!L.length)while(Q.length){const [i,v]=Q.pop();push(L,i,v);}}
  return {put:(i,v)=>push(Q,i,v),drop:x=>{turn();while(L.length&&L.at(-1)[0]<x){L.pop();turn();}},ask:()=>merge(L.at(-1)?.[2]??empty,Q.at(-1)?.[2]??empty)};
 }
 let old=new Map([[0,{l:0,u:0,A:[0],B:[I]}]]);
 const at=(row,n,z)=>row?.[z]?.[n-row.l]??I;
 for(let i=1;i<=N;i++){
  P.ch(rank[i-1],1);F.ch(rank[i-1],-1);
  const j0=Math.max(0,k-N+i),j1=Math.min(i,k),m=P.take(j0,j1),f=F.take(k-j1,k-j0),cur=new Map;
  for(let j=j0;j<=j1;j++){
   const l=m[j-j0],u=D-f[j1-j];if(l>u)continue;
   const a=old.get(j),b=old.get(j-1),X={l,u,A:[],B:[]},Q=queue(),w=hi[i-1],v=lo[i-1];
   let q=b?.l??I;
   for(let s=l;s<=u;s++){
    let z=Math.min(at(a,s,'A'),at(b,s-w,'A')),y=Math.min(at(a,s,'B'),at(b,s-w,'B'),w%R?at(b,s-w,'A'):I);
    if(v<w&&b){
     while(q<=Math.min(b.u,s-v)){Q.put(q,[at(b,q,'B')+W*q,[[at(b,q,'A')+W*q,q%R]]]);q++;}
     Q.drop(s-w+1);
     const [x,L]=Q.ask(),offset=h[i-1]-W*s;
     z=Math.min(z,offset+(L[0]?.[0]??I));
     y=Math.min(y,offset+x,offset+(L.find(([,color])=>color!==s%R)?.[0]??I));
    }
    X.A.push(z);X.B.push(y);
   }
   cur.set(j,X);
  }
  old=cur;
 }
 const a=old.get(k);if(!a)return Infinity;
 let b=at(a,D,'B');for(let s=a.l;s<D;s++)b=Math.min(b,at(a,s,'A'));return b;
}
function brute(h,c,k,D,W,R){
 let best=Infinity;function f(i,n,s,b,e){if(n===k){if(s<D||s===D&&b)best=Math.min(best,e);return;}if(i===h.length||s>D)return;f(i+1,n,s,b,e);for(let z=0;z<=Math.min(h[i],c[i]);z++){let q=Math.ceil((h[i]-z)/W);f(i+1,n+1,s+q,b||q%R!==0,e+z);}}f(0,0,0,false,0);return best;
}
let v=29,r=n=>((v=(Math.imul(v,1664525)+1013904223)>>>0)>>>12)%n;
for(let a=0;a<3500;a++){let N=1+r(6),k=1+r(N),D=1+r(24),W=1+r(8),R=1+r(16),h=Array.from({length:N},()=>1+r(18)),c=Array.from({length:N},()=>r(8));if(totalVerifier(h,c,k,D,W,R)!==brute(h,c,k,D,W,R))throw Error(JSON.stringify([h,c,k,D,W,R]));}
const test=totalVerifier(Array(10000).fill(8000000039),Array(10000).fill(39),9998,9998000000007,8,3);
if(test!==389866)throw Error(test);
```
