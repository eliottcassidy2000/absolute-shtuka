# Chronological one-erasure deadlines for adjacent ranks 9, 10 and 11

For a shared physical clock with ranks M−1 and M, one flagged erasure, no wrong values, and **strictly increasing** time indices, the sharp latest times at the optimum M+1 reads are:

| M | Exact latest time | One successful path with no erasure |
|---:|---:|---|
| 9 | 44 | 0,1,3,7,13,14,20,26,33 |
| 10 | 52 | 0,1,3,8,14,15,16,22,29,37 |
| 11 | 62 | 0,1,3,8,9,15,16,17,24,32,51 |

The checks extend the [chronological trie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e03dc0b124dcfc348fe11a85889a23ae7e28fd17/sources/hardy-project03-chronological-shared-clock-one-erasure-height.md) and its [two-deadline compression through rank eight](https://github.com/eliottcassidy2000/abstract-structures/blob/97581462611865d6a8b6d79c4c5c92ebe0e2df5f/research/project03-chronological-one-erasure-ranks-seven-eight-deadline.md). This is only the adjacent pair, with automatic divisor ranks; it is a lower bound if all ranks are present. With random access the corresponding heights are only 17,19,21, by the [consecutive-window repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/067ff284447dde4584e5120fd6c46a51ce1d7e04/sources/project03-one-erasure-shared-clock-sharp-physical-height.md). No conclusion for general M is claimed.

## Replay and exactness

Keep two masks of successful residues at ranks M and M−1. At an optimal count a successful query must add a fresh mod-M residue: on a redundant success branch the adversary can still spend the erasure, and if the erasure was already spent there are only M successes allowed. Thus the number k of successes is recorded by the mask. At a fixed horizon, the latest next time with no further erasure and the latest next time with an erasure pending suffice. Chronology makes feasibility monotone in how early the prefix ended. Scan possible next times in descending order. The first feasible ordinary time a is the largest possible first query after an erasure from that prefix. A robust next time must be strictly below a *and* have a feasible robust successor. This tests all possible strategies on an all-zero success transcript; the shared-clock signature in a missing class gives necessity, and covering both masks gives sufficiency even for arbitrary correct values.

The code checks each feasible height and its immediate predecessor. It also reconstructs all fallbacks and tests the resulting time lists directly, apart from the dynamic program. JavaScript bit masks are safe at these ranks.

```js
function solve(M,H){
  const full=(1<<(2*M-1))-1,maskM=(1<<M)-1;
  const B=Array.from({length:H+1},(_,t)=>(1<<(t%M))|(1<<(M+t%(M-1))));
  const memo=new Map;
  function f(s,k){
    if(k===M)return s===full?[H+1,H+1]:[-1,-1];
    if(memo.has(s))return memo.get(s);
    let p=0,q=s>>>M;
    while(q){q&=q-1;p++;}
    if(M-1-p>M-k){memo.set(s,[-1,-1]);return [-1,-1];}
    let a=-1,r=-1;
    for(let t=H-M+k+1;t>=0;t--){
      if(s&B[t]&maskM)continue;
      const [ordinary,robust]=f(s|B[t],k+1);
      if(a<0&&ordinary>t){a=t;continue;}
      if(a>=0&&robust>t){r=t;break;}
    }
    memo.set(s,[a,r]);return [a,r];
  }
  const ans=f(0,0),P=[],A=[];let S=0;
  if(ans[1]>=0)for(let k=0;k<M;k++){
    const [a,r]=f(S,k);
    let x=a,X=S|B[a];const Q=[...P,a];
    for(let j=k+1;j<M;j++){x=f(X,j)[0];Q.push(x);X|=B[x];}
    A.push(Q);P.push(r);S|=B[r];
  }
  return {ok:ans[1]>=0,states:memo.size,P,A};
}
function check(P,H,M){
  return P.length===M&&P.every((t,i)=>t>=0&&t<=H&&(!i||t>P[i-1]))
    &&[M-1,M].every(r=>new Set(P.map(t=>t%r)).size===r);
}
for(const [M,H] of [[9,44],[10,52],[11,62]]){
  const w=solve(M,H);
  if(!w.ok||solve(M,H-1).ok||!check(w.P,H,M))throw Error("threshold");
  for(let i=0;i<M;i++){
    const F=w.A[i];
    if(!check(F,H,M)||F[i]<=w.P[i]||
       F.slice(0,i).some((t,j)=>t!==w.P[j]))throw Error("fallback");
  }
  console.log({M,H,...w});
}
```

A prefix is a genuine extra mark: the same residues with a later last time may be unusable. This mirrors the [first-hit endpoint-budget distinction](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md), but neither model certifies the other's global claim. The all-zero transcript is used only for the information lower bound, not as an assumption on successful input values.
