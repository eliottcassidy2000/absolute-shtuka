# Full order delays the first binary–odd mixed Artin fiber by one rank

For order \(2q\), \(q\) an odd prime, retain rank and the primitive trace only. The [shared-offset formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28667cf8231493219f4a520e8a4fe17a796166c8/sources/artin-two-prime-shared-offset-trace-fibers.md) gives every fiber; the [binary-axis extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d232e8774fdb33379af6cd26b4385b420ab25047/sources/artin-binary-axis-first-joint-trace-fiber.md) explains why two axes are exceptional. Here “mixed” means that a difference has nonconstant components on **both** axes, not just that the fiber has two offsets.

Let \(H(z)=z^{-1}+1+z\). Without the exact-order requirement the first mixed rank is \(q\), with \([z^0]H^q-1\) mixed fibers, each of size two. In the full-order sector the first mixed rank is **\(q+1\)**. For \(q\ge5\) its mixed-fiber census is:
* \([z^1]H^q\) fibers of size \(q+1\);
* \(q[z^1]H^{q-1}\) fibers of size two.

For \(q=3\) the same counts apply but exactly one of the first kind drops from size four to size three. For order 14, there are 392 unrestricted mixed fibers at rank 7 but none of full order. At rank 8 there are 357 full-order mixed fibers of size eight and 882 of size two.

## Proof

The difference of any two same-rank arrays with the same primitive trace has entries on opposite rows \(r+v_j,-r+v_j\), with \(r\in\mathbb Z\), \(\sum v_j=0\). Its positive mass is \(\sum_j\max(|r|,|v_j|)\). At rank \(q\), a mixed pair requires \(|r|=1\), \(v_j\in\{-1,0,1\}\), and \(v\ne0\). The two arrays are the positive and negative parts; each occupies only one binary shore, and only one of the two shores has full binary order. A nonzero \(v\) with sum zero determines the pair uniquely after fixing the positive shore. At rank below \(q\), no pair can move both axes.

For rank \(q+1\), let \(z_j\) be the retained relative column contrasts and let \(d\) be a possible common offset (column differences are \(d+z_j\)). Its mass cost is \(L(d)=\sum|d+z_j|\). Candidate offsets have the same parity, and two offsets separated by 4 or more have combined cost at least \(4q>2(q+1)\). Thus a fiber with a mixed difference has exactly two offsets \(d,d+2\). Put \(w_j=d+1+z_j\), the midpoint column differences. The midpoint uniquely recovers the trace label because it determines the relative contrasts, and a label has at most one such offset pair. The sum of the two costs is \(2\sum_j\max(1,|w_j|)\).

If all \(|w_j|\le1\), the two costs are \(q\pm\sum_jw_j\), both even, so \(\sum w_j=\pm1\). The cheaper chart has \(q\) ways to put one reserve pair in a column. The expensive chart has one array. For sum \(+1\), the expensive chart occupies shore 1, and the reserve pair makes each cheap array occupy shore 1 as well. All have the \(q\) part except when \(q=3\), the cheap baseline lies entirely at column 0, and the reserve is placed there too. This happens for exactly \(w=(-1,1,1)\). For sum \(-1\) the expensive chart occupies shore 0 alone and is removed. For sum \(+1\) a pure-axis pairing can coexist with the mixed ones only when \(w\) is a singleton \(+1\), in which case only the reserve at that singleton gives equal column totals. The remaining reserve choices still give mixed pairs.

Otherwise exactly one \(|w_j|=2\), the other coordinates have magnitude at most one, and both costs are \(q+1\). The signs of the \(w_j\) sum to zero. The exceptional coordinate must be \(+2\) to keep the two arrays on the full-order side: for \(-2\) the low-offset array occupies shore 0 only. For \(+2\) both arrays meet shore 1 and at least two columns. Their column totals differ at that coordinate, so their difference is mixed. This gives \(q[z^1]H^{q-1}\) choices.

Thus the delay in reaching a genuinely mixed **full-order** fiber is not an independent correction per prime. It comes from a common reserve or one exceptional coordinate in the same offset chart. This remains a finite Artin trace model, not cross-prime Frobenius gluing for absolute shtukas.

The replay enumerates the offset fibers at \(q=3,5,7\). The raw rank-\(q\) offset census includes one pure row pair (the flat trace) in addition to the genuinely mixed fibers described above.

```js
function check(q,R){
 const a=Array(2*q).fill(0),F=new Map();
 function go(i,r){
  if(i<a.length-1){for(let k=0;k<=r;k++){a[i]=k;go(i+1,r-k)}return}
  a[i]=r;const d=a[q]-a[0],z=Array.from({length:q},(_,j)=>a[q+j]-a[j]-d).join();
  let f=F.get(z);if(!f){f={d:new Set(),x:new Set(),n:0,y:0};F.set(z,f);}
  f.d.add(d);f.n++;
  if(a.slice(q).some(Boolean)&&a.some((v,j)=>v&&j%q)){f.x.add(d);f.y++}
 }
 go(0,R);let dist={},dx={};
 for(const f of F.values()){
  if(f.d.size>1)dist[f.n]=(dist[f.n]??0)+1;
  if(f.x.size>1)dx[f.y]=(dx[f.y]??0)+1;
 }
 return {q,R,dist,dx};
}
for(const q of [3,5,7])for(const R of [q,q+1])console.log(check(q,R));
```
