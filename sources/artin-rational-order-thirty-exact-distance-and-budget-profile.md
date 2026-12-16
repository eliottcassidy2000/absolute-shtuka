# Exact-support and budget thresholds differ at the intermediate Frobenius distances

Take rational factors of order dividing 30, with one trace per divisor and trusted rank. The [power-of-two theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26cf223b54ee826c820054eb977331685d60db53/sources/artin-squarefree-rational-power-of-two-trace-distance-thresholds.md) gives thresholds 15, 3, 1 at distances 1, 2, 4. The complete finite computation gives:

| Disagreeing divisor slots | Exactly this distance: least rank | At most this distance: least rank |
| --- | ---: | ---: |
| 1 | 15 | 15 |
| 2 | 3 | 3 |
| 3 | 6 | 3 |
| 4 | 1 | 1 |
| 5 | 6 | 1 |
| 6 | 2 | 1 |
| 7 | 4 | 1 |

Thus a *third* allowed disagreement does not lower the rank-three noise threshold, but a pair differing on *exactly three* slots costs twice that rank. Its witness is (V₅+V₆) versus (V₃+V₁₀). In Boolean coordinates its trace polynomial is `(1−(2x₂−1))((5x₅−1)−(3x₃−1))`. It vanishes on the entire face x₂=1, and at (x₃,x₅)=(0,0) on the other face. Its three nonzero reports are therefore at 3, 5 and 15.

The proof enumerates signed multiplicities in the eight rational cyclotomic factors. A virtual difference whose positive and negative ranks are each at most 15 has coefficient for V_e between minus the remaining negative budget divided by φ(e) and the remaining positive budget divided by φ(e). Enumerating those integer ranges successively exhausts every candidate. Equal positive and negative ranks are necessary and sufficient for a difference of two factors of equal rank; padding cannot lower that rank. Every exact-distance minimum in the table has a witness at or below 15, so no larger rank needs to be searched. This finite census does not classify intermediate distances for arbitrary squarefree order.

```js
const A=[1,2,3,5,6,10,15,30], w=[1,1,2,4,2,4,8,8];
const V=A.map(e=>A.map(t=>[2,3,5].reduce((r,p)=>e%p?r:r*(t%p===0?p-1:-1),1)));
const found=Array(8).fill(null), z=Array(8).fill(0);
function walk(j,pos,neg){
  if(j===8){if(!pos||pos!==neg)return;
    const count=A.reduce((s,t,i)=>s+Number(z.reduce((a,x,k)=>a+x*V[k][i],0)!==0),0);
    if(!found[count]||found[count][0]>pos)found[count]=[pos,z.slice()];
    return;
  }
  for(let x=-Math.floor((15-neg)/w[j]);x<=Math.floor((15-pos)/w[j]);x++){
    z[j]=x;walk(j+1,pos+Math.max(x,0)*w[j],neg+Math.max(-x,0)*w[j]);
  }
}
walk(0,0,0);if(found.slice(1).map(x=>x?.[0]??0).join()!=='15,3,6,1,6,2,4')throw Error(JSON.stringify(found));
const cap=found.slice(1).map((_,i)=>Math.min(...found.slice(1,i+2).map(x=>x[0])));
if(cap.join()!=='15,3,3,1,1,1,1')throw Error('caps');
```
