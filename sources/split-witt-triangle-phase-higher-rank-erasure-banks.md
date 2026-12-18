# Triangle phase readout: exact adaptive erasures and rank-four and rank-five fixed banks

In the [projective triangle phase code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83ef8db72d3550bd69ab3c9fc867617f2ddf137a/sources/split-witt-triangle-phase-code-projective-distance.md), a report on {a,b,a+b} is the parity of its three phase values. Write K=2^r−1−r for the dimension modulo linear gauge. With e flagged erasures, the exact adaptive budget without rereading is **K+e** for 0<=e<2^(r−1)−1. With one erasure, the exact minimum fixed budgets are **12 at r=4** and **28 at r=5**. Thus rank four ties feedback, whereas rank five costs one additional fixed read.

## General bounds

For feedback, always read a line outside the span of the already received line vectors, avoiding erased lines. Until K successes the un-erased full bank still spans: removing fewer reports than its minimum distance cannot lose rank. Thus each read either grows the span or spends one erasure. Conversely flag the first e intended reads and use the binary leaf count for the 2^K possible phase classes on the remaining transcript. This forces at least K successful bits. Once e reaches the full-bank distance, the erased support of a minimum word can hide a difference from every strategy.

A fixed bank of size K+1 survives one erasure only if it is a circuit: its only nonzero dependence uses every line. But every line has odd point-incidence weight, so every dependence uses an even number of lines. For odd r, K+1=2^r−r is odd, and any fixed one-erasure bank therefore needs at least K+2. This obstruction lives in the full point-incidence vectors; it would be lost by forgetting the common linear gauge before asking whether a circuit is possible.

## Exact fixed certificates at ranks four and five

Below, positive integers are the nonzero binary vectors and addition is XOR. Each listed line is distinct. In each bank, deleting any row leaves rank K over F₂. This gives the upper bounds, matching dimension plus the circuit-parity obstruction. The statements at r=4,5 are about abstract phase registers; only the existing r=3 realization was checked on the named physical board.

```js
const L4=[[3,13,14],[5,11,14],[1,14,15],[1,10,11],[1,2,3],[5,8,13],[1,12,13],[7,10,13],[7,9,14],[4,8,12],[6,9,15],[2,4,6]];
const L5=[[8,16,24],[1,2,3],[8,23,31],[7,18,21],[1,6,7],[5,25,28],[2,12,14],[4,11,15],[8,17,25],[7,25,30],[1,20,21],[8,19,27],[4,9,13],[6,17,23],[5,17,20],[1,18,19],[3,4,7],[14,17,31],[9,19,26],[6,10,12],[6,16,22],[10,21,31],[3,29,30],[3,12,15],[9,18,27],[2,24,26],[11,22,29],[13,17,28]];
function rank(lines){
  const B=[];
  for(const l of lines){
    let x=l.reduce((v,a)=>v^(1n<<BigInt(a-1)),0n);
    while(x){const k=x.toString(2).length-1;
      if(B[k])x^=B[k];else{B[k]=x;break;}
    }
  }
  return B.filter(Boolean).length;
}
for(const [r,L] of [[4,L4],[5,L5]]){
 const K=(1<<r)-1-r;
 if(new Set(L.map(a=>a.join(','))).size!==L.length||
    L.some(([a,b,c])=>!(0<a&&a<b&&b<c&&c<(1<<r))||(a^b)!==c)||
    L.some((_,i)=>rank(L.filter((_,j)=>j!==i))!==K))throw Error(r);
}
```

This continues the distinction between pair information and named triangle phases. It is not a cross-prime comparison theorem.
