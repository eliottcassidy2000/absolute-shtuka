# An O(NkD) verifier for heterogeneous effective jet caps

The [effective-degree verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ce6e1a544d9ebadc68d6bfd3b4accb45cd558f6/sources/project04-frobenius-effective-heterogeneous-cap-dp.md) uses a segment tree to exclude one congruence class in each interval transition. That logarithmic factor is unnecessary. **An exact O(NkD) integer-operation verifier with O(kD) memory works for every tame radical R, not just R=1.** State sizes and integer bit lengths have the same scope as in that note. This is local hidden-index recovery, not specialization.

With effective retained length b, previous total q, and new total s=q+b, the paid truncation transition minimizes old(q)+Wq over a sliding interval. The division test for entering the bad state excludes exactly one color q mod R=s mod R. An interval therefore needs only its two cheapest old-A entries of **distinct** colors; use the first unless it has the excluded color, and otherwise use the second. Keep in the same summary the unrestricted minimum for the old-bad array.

The top-two-distinct-color summary of a union can be obtained by merging the at most four entries from its two summaries, then coalescing duplicate colors and keeping two. No discarded candidate can reenter the summary: two cheaper different colors already compete with it in its part. Hence the summary is associative (ties may be broken canonically), with constant merge time. Model the sliding interval as a queue made from two stacks, each entry also storing its cumulative summary. Append at one end, expire at the other, and merge the two stack summaries for the current interval. Each candidate transfers stacks at most once and each query does O(1) amortized merges, including when R exceeds D. The free transition b=u remains a separate point update.

The result is the same exact minimum raw truncation cost for a bad agreeing k-subset. It needs no assumption that purchased or residual lengths share an order. The short replay tests 3,500 random instances against direct raw-digit enumeration:

```js

function solve(h,c,k,D,W,R){
 const rows=()=>Array.from({length:k+1},()=>Array(D+1).fill(Infinity)),A=rows(),B=rows();
 A[0][0]=0;
 const merge=(x,y)=>{
   let out=[];
   for(const [a,c] of [...x[1],...y[1]].sort((x,y)=>x[0]-y[0]))
     if(!out.some(([,d])=>c===d)){out.push([a,c]);if(out.length===2)break;}
   return [Math.min(x[0],y[0]),out];
 };
 const empty=[Infinity,[]];
 function window(){
  const L=[],R=[];
  function push(S,i,z){S.push([i,z,merge(S.at(-1)?.[2]??empty,z)]);}
  function move(){if(!L.length)while(R.length){let [i,z]=R.pop();push(L,i,z);}}
  return {put:(i,z)=>push(R,i,z),drop:lo=>{move();while(L.length&&L.at(-1)[0]<lo){L.pop();move();}},ask:()=>merge(L.at(-1)?.[2]??empty,R.at(-1)?.[2]??empty)};
 }
 for(let i=0;i<h.length;i++){
  const u=Math.ceil(h[i]/W),l=Math.ceil(Math.max(0,h[i]-c[i])/W);
  for(let j=Math.min(k,i+1);j>0;j--){
   let Q=window();
   for(let s=0;s<=D;s++){
    const hi=s-l,lo=Math.max(0,s-u+1);
    if(u>l&&hi>=0)Q.put(hi,[B[j-1][hi]+W*hi,[[A[j-1][hi]+W*hi,hi%R]]]);
    Q.drop(lo);
    const [y,L]=Q.ask(),z=h[i]-W*s;
    A[j][s]=Math.min(A[j][s],z+(L[0]?.[0]??Infinity));
    B[j][s]=Math.min(B[j][s],z+y,z+(L.find(([,r])=>r!==s%R)?.[0]??Infinity));
    if(s>=u){A[j][s]=Math.min(A[j][s],A[j-1][s-u]);B[j][s]=Math.min(B[j][s],(u%R?A:B)[j-1][s-u]);}
   }
  }
 }
 return Math.min(...A[k].slice(0,D),B[k][D]);
}
function brute(h,c,k,D,W,R){let best=Infinity;function f(i,n,s,b,e){if(n===k){if(s<D||s===D&&b)best=Math.min(best,e);return;}if(i===h.length||s>D)return;f(i+1,n,s,b,e);for(let z=0;z<=Math.min(h[i],c[i]);z++){let q=Math.ceil((h[i]-z)/W);f(i+1,n+1,s+q,b||q%R!==0,e+z);}}f(0,0,0,false,0);return best;}
let v=29,r=n=>((v=(Math.imul(v,1664525)+1013904223)>>>0)>>>12)%n;
for(let a=0;a<3500;a++){let N=1+r(6),k=1+r(N),D=1+r(24),W=1+r(8),R=1+r(16),h=Array.from({length:N},()=>1+r(18)),c=Array.from({length:N},()=>r(8));if(solve(h,c,k,D,W,R)!==brute(h,c,k,D,W,R))throw Error(JSON.stringify([h,c,k,D,W,R]));}
```
