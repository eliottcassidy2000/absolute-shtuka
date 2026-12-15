# Exact full-support signed margins of the first five cyclic Newton backbones

Let M_k(g) be the minimum number of same-sign edges over all ± assignments on the cycle power C_g^k, for g>2k. This is the exact detection count when every name is in the signed difference support and the read bank is the short-offset backbone alone. It is not the minimum distance over arbitrary supports and does not price the optional long matching.

The [native signed-pair atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/native-newton-signed-pair-read-graphs.md) distinguishes this full-support question from ordinary cut connectivity. The [odd inventory construction](https://github.com/eliottcassidy2000/math/blob/7aceb74034f8dd41f9ed2b046dc0bdd33716d222/research/project04-odd-newton-cycle-power-arbitrary-matchings.md) needs only a lower bound. The local window method gives the *entire exact margin* for k=2 through 6, including every order, by the following finite min-plus certificate.

| k | Period p | Increase c | A base period of g | M values on that period |
|---:|---:|---:|---|---|
| 2 | 4 | 2 | 5,…,8 | 4,4,4,4 |
| 3 | 2 | 2 | 11,12 | 11,12 |
| 4 | 6 | 8 | 15,…,20 | 22,24,24,24,26,28 |
| 5 | 8 | 14 | 19,…,26 | 37,38,39,40,41,42,45,48 |
| 6 | 10 | 22 | 34,…,43 | 76,78,80,82,84,86,88,92,94,96 |

For valid orders smaller than the displayed base period, the remaining exact values are:
- k=3, g=7,…,10: 9,8,9,10. Thus the entire width-three answer is M_3(g)=g for g≥8, with g=7 exceptional.
- k=4, g=9,…,14: 16,16,16,16,18,20.
- k=5, g=11,…,18: 25,24,25,26,27,28,31,34.
- k=6, g=13,…,33: 36,36,36,36,38,40,42,44,48,52,54,54,56,58,60,62,64,66,70,72,74.

Consequently M_2(g)=2⌈g/4⌉. At k=4, g=20, for example, there are always at least **28** detected short-offset reports at full support, not merely the ten guaranteed by counting consecutive triangles. In the odd bank at g=21,h=9, short offsets alone give at least 30 before any matching or singleton reads. This does not raise the global distance, because a singleton support still costs h.

## Exact reduction and why the replay certifies infinitely many orders

Use binary words of length k as de Bruijn states. Shift in a new sign v. Give the transition cost equal to the number of its k remembered bits agreeing with v. A closed walk of length g in this transition graph is exactly a cyclic sign word with a starting state. For g>2k every edge of C_g^k is counted once. Thus M_k(g) is the smallest diagonal entry of the g-th min-plus matrix power P^g.

For k=2,…,6 respectively, verify the **whole matrix** identity
```
P^(N+p) = P^N + c
N = 3, 11, 15, 19, 34 respectively.
```
The left-right difference is the same constant in every entry, not just in the optimal diagonal. Multiplying by P on the right commutes with adding c to a finite min-plus matrix, so the equality propagates to all larger g. This is the reason the finite replay certifies the entire rays. A mere empirical check of repeated diagonal differences would not justify that inference.

```js
function cert(k,p,c,limit=160){
 const Q=1<<k, mask=Q-1, inf=1e9;
 let rows=Array.from({length:Q},(_,i)=>Int32Array.from({length:Q},(_,j)=>i===j?0:inf)), hist=[rows], diag=[0];
 const E=Array.from({length:Q},(_,s)=>[0,1].map(v=>{let w=0;for(let j=0;j<k;j++)w+=((s>>j)&1)===v;return [((s<<1)+v)&mask,w];}));
 for(let n=1;n<=limit;n++){
  rows=rows.map(u=>{let v=new Int32Array(Q).fill(inf);for(let s=0;s<Q;s++)if(u[s]<inf)for(const [j,w] of E[s])v[j]=Math.min(v[j],u[s]+w);return v;});
  hist.push(rows);diag.push(Math.min(...rows.map((r,j)=>r[j])));
  if(n>=p+k&&rows.every((r,i)=>r.every((x,j)=>x===hist[n-p][i][j]+c)))return {n,k,p,c,diag};
 }
 return {n:null,k,p,c,diag};
}
const cases=[[2,4,2,7],[3,2,2,13],[4,6,8,21],[5,8,14,27],[6,10,22,44]];
for(const [k,p,c,n] of cases){
 const r=cert(k,p,c,n);
 if(r.n!==n)throw Error(JSON.stringify(r));
}
```
