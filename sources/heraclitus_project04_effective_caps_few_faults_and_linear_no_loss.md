# Heterogeneous jet verification with few discarded reports

This extends [Riemann's linear-time queue per DP row](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1611e6f2847cead3ca7cf2217c54ca22af3e6681/sources/project04-effective-cap-verifier-linear-amortized-queue.md) and [Neményi's effective-degree model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ce6e1a544d9ebadc68d6bfd3b4accb45cd558f6/sources/project04-frobenius-effective-heterogeneous-cap-dp.md). For N probes, k agreeing reports, deflated degree D and rounding width W, the minimum raw truncation cost of a bad agreement can be read in **O(ND(1+min(k,N−k)))** integer operations and O(D(1+min(k,N−k))) memory. With **no whole report lost** (k=N) there is a separate exact algorithm using **O(N) integer operations**, independent of D, W or total truncation cap in unit-operation count (and polynomial in input bit size). Sorting instead of linear selection gives the simpler O(N log N) replay below. Both allow the tame divisibility condition and heterogeneous caps. They solve the local bad-agreement test, not specialization.

Concurrent comparison: [Lagrange’s two-sided unavoidable-slack verifier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9f0e09d4e1944cea0ae2107967670c2147a62eb/sources/project04-effective-cap-verifier-unavoidable-slack-width.md) independently gets the same small fault-count width and also shrinks each row by unavoidable retained digits. The complement-counter version below is a simple alternative on the full effective grid. The separate no-whole-loss discount algorithm is independent of the slack width and does not need the grid or a sort.

## The complement counter

Let f=N−k. After processing i probes, index by the exact number of skips j≤f, the total effective retained length s≤D, and either the unrestricted cheapest cost or the cheapest cost with a completed length not divisible by tame radical R. Initialize cost zero at (i,j,s)=(0,0,0) for the unrestricted state, and infinity otherwise. Keeping a probe applies Riemann's same window-minimum transition **within old row j**; dropping the probe copies old row j−1, at zero raw-digit cost. Descend in j and assemble the new row from scratch before replacing old row j. The upper bound on its cost is the same min over total <D plus the bad state at D, now at j=f. Capping sums at D is safe since retained lengths are nonnegative. Use the original keep-counter version if k<f. For e erased reports and t wrong ones, f=e+2t, so this is a fault-count bound when those faults are sparse. A replay using this counter agreed with 3,500 brute-force cases.

## No whole-report loss: one fixed discount per touched probe

Probe i is purchased at length h_i with cap c_i. Put u_i=ceil(h_i/W), l_i=ceil(max(0,h_i−c_i)/W), q_i=u_i−l_i, and a_i=Wu_i−h_i. Its effective reduction x ranges from 0 to q_i. The minimum raw cost is zero at x=0, and Wx−a_i for x>0: reach the largest raw retained length whose effective value is u_i−x. The discount a_i lies in [0,W−1], regardless of q_i.

Let Q=Σq_i and m=# {i:q_i>0}. To buy any exact reduction X∈[0,Q] with all probes, the minimum is WX minus the sum of the largest min(X,m) discounts among q_i>0. If X≤m, activate the top X probes and reduce each by one. If X>m, activate every available probe and distribute the remaining units; total capacity Q guarantees this, and the discount is already maximal. The same rule applies after removing any one probe. This gives the optimum for total retained length <D by taking X=Σu_i−D+1 (or zero if Σu_i<D), because reductions cost monotonically.

At equality, let X=Σu_i−D and choose a pivot i whose retained length u_i−x is required not to be divisible by R. Feasible x is the integer interval [max(0,X−(Q−q_i)),min(X,q_i)]. Compare x=0 if allowed, and the **least** feasible positive x with u_i−x not divisible by R. For R>1 the latter skips at most one integer at the bottom. To see why this suffices, when x>0 increasing x by one costs W on this pivot and can save at most W in the optimal reductions on the other probes. Their incremental costs from the discount rule lie in [1,W]. So the combined cost is nondecreasing on the positive feasible interval. For R=1 there is no tame equality obstruction. Minimize over all pivots and the strict-thickness case.

After sorting discounts, prefix sums and each probe's rank evaluate any cost with one deleted probe in constant time. For the linear-operation variant only a constant number of order statistics are needed. The unrestricted strict-thickness case uses X+1, and each pivot with positive candidate at most 2 requests a tail of size X, X−1, or X−2 (zero candidate requests X). To remove one probe from a top-T sum, precompute top-T and top-(T+1) at these fixed lengths, clamped at the number of available discounts, with a consistent tie order. Obtain those sums by deterministic selection and a scan, and retain each cutoff to test membership. For the other case the positive candidate uses the capacity lower bound L=X−(Q−q_i)≥2 or L+1. The tail is then at full capacity or one below it, and thus takes either all tail discounts or all but its smallest (each active probe supplies at least one effective digit). The two smallest global discounts and totals suffice with one probe removed. These are O(1) tests per probe, so the cost calculation is O(N), with divisions and arithmetic on binary input integers. No loop depends on the raw cap or D.

## Replay

Sorting implementation and a direct raw-digit brute verification (12,000 cases, including zero purchased length):
```js
function noLoss(h,c,D,W,R){
 const u=h.map(x=>Math.ceil(x/W)),q=h.map((x,i)=>u[i]-Math.ceil(Math.max(0,x-c[i])/W));
 const U=u.reduce((a,b)=>a+b,0),Q=q.reduce((a,b)=>a+b,0);
 if(U<D)return 0;
 const s=h.map((x,i)=>W*u[i]-x),ids=h.map((_,i)=>i).filter(i=>q[i]>0).sort((i,j)=>s[j]-s[i]||i-j),m=ids.length;
 const rank=h.map(()=>Infinity),P=[0];ids.forEach((i,j)=>{rank[i]=j;P.push(P[j]+s[i]);});
 function tail(y,id=-1){
  const cap=Q-(q[id]??0);if(y<0||y>cap)return Infinity;
  const j=rank[id]??Infinity,b=Math.min(y,m-Number(j<Infinity));
  return W*y-(j<b?P[b+1]-s[id]:P[b]);
 }
 const X=U-D;let best=tail(X+1);
 if(R===1)return best;
 for(let i=0;i<h.length;i++){
  const low=Math.max(0,X-(Q-q[i])),high=Math.min(q[i],X);
  if(low>high)continue;
  if(low===0&&u[i]%R)best=Math.min(best,tail(X,i));
  let z=Math.max(1,low);if((u[i]-z)%R===0)z++;
  if(z<=high)best=Math.min(best,W*z-s[i]+tail(X-z,i));
 }
 return best;
}
function brute(h,c,D,W,R){let best=Infinity;function f(i,s,b,e){if(i===h.length){if(s<D||s===D&&b)best=Math.min(best,e);return;}if(s>D)return;for(let z=0;z<=Math.min(h[i],c[i]);z++){let q=Math.ceil((h[i]-z)/W);f(i+1,s+q,b||q%R!==0,e+z);}}f(0,0,false,0);return best;}
let v=427,r=n=>((v=(Math.imul(v,1664525)+1013904223)>>>0)>>>12)%n;
for(let i=0;i<12000;i++){let N=1+r(6),D=1+r(29),W=1+r(12),R=1+r(19),h=Array.from({length:N},()=>r(24)),c=Array.from({length:N},()=>r(9));if(noLoss(h,c,D,W,R)!==brute(h,c,D,W,R))throw Error(JSON.stringify([h,c,D,W,R]));}
```

The recoded DP below uses the original two-summary queue and can be checked by substituting `skipSolve` in the linked Riemann replay. It retains the unrestricted and tame-bad arrays, so zero effective length is handled correctly.
```js
function skipSolve(h,c,k,D,W,R){
 const f=h.length-k;
 const blank=()=>Array(D+1).fill(Infinity);
 const A=Array.from({length:f+1},blank),B=Array.from({length:f+1},blank);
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
  for(let j=Math.min(f,i+1);j>=0;j--){
   let Q=window(),a=blank(),b=blank();
   for(let s=0;s<=D;s++){
    const hi=s-l,lo=Math.max(0,s-u+1);
    if(u>l&&hi>=0)Q.put(hi,[B[j][hi]+W*hi,[[A[j][hi]+W*hi,hi%R]]]);
    Q.drop(lo);const [y,L]=Q.ask(),z=h[i]-W*s;
    a[s]=z+(L[0]?.[0]??Infinity);
    b[s]=Math.min(z+y,z+(L.find(([,r])=>r!==s%R)?.[0]??Infinity));
    if(s>=u){a[s]=Math.min(a[s],A[j][s-u]);b[s]=Math.min(b[s],(u%R?A:B)[j][s-u]);}
    if(j){a[s]=Math.min(a[s],A[j-1][s]);b[s]=Math.min(b[s],B[j-1][s]);}
   }
   A[j]=a;B[j]=b;
  }
 }
 let v=B[f][D];for(let s=0;s<D;s++)v=Math.min(v,A[f][s]);return v;
}

```
