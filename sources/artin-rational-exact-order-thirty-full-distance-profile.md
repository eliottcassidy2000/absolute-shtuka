# Exact order thirty: the third available discrepancy now saves rank

For rational cyclic factors of **exact order 30**, with rank trusted, the complete minimum-rank table by exact divisor-trace distance is
```
distance     1   2   3   4   5   6   7
least rank  16   7   6   6   8   8   8
```
In particular allowing at most three discrepancies lowers the one-error threshold of rank seven to **rank six**. With order merely dividing 30, [the same change of budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6823d58bd9c65a1d3692fb46eef7dac3b956fcba/sources/artin-rational-order-thirty-exact-distance-and-budget-profile.md) leaves the threshold at rank three. The two existing cases of distance at most two were proved structurally in the [exact-order one-error result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5494cec6bb249bf37b59423844844b4394abd059/sources/artin-squarefree-rational-one-error-with-exact-order.md). The new difference first appears for one wrong report plus one erased report.

**Proof.** Represent a signed trace trade by its eight integer multiplicities. Without common summands, record which prime factors of 30 occur in at least one occupied block on each sign. A shared padding block must cover the union of the two deficit sets. The exact price of this common padding is an eight-state shortest path: from a set of covered primes S, adding V_d goes to S union primes(d) and costs φ(d). Costs are positive, so transitions that do not add a prime never help, and the small recurrence can sweep the subset masks in numeric order because union only increases that index. Thus it suffices to enumerate signed parts with positive and negative rank at most sixteen, add the exact padding, and read the support of each difference. Every displayed minimum has a witness in the search range.

The rank-six distance-three pair has no padding: V₅+V₆ versus V₃+V₁₀, with trace differences at 3,5,15. The rank-seven distance-two witness uses V₂+V₆ versus V₁+V₃ before padding, with common V₁₀ supplying both missing primes 2 and 5 at cost four. Exact order can therefore make an intermediate, non-power-of-two budget genuinely useful, even though the smaller-rank model showed no such jump at three.

```js
const P=[2,3,5],A=[1,2,3,5,6,10,15,30],w=[1,1,2,4,2,4,8,8];
const V=A.map(e=>A.map(t=>P.reduce((r,p)=>e%p?r:r*(t%p===0?p-1:-1),1)));
const pm=e=>P.reduce((a,p,i)=>a|(e%p===0?1<<i:0),0);
const F=Array(8).fill(null),z=Array(8).fill(0);
const pad=Array.from({length:8},(_,bad)=>{
 const v=Array(8).fill(Infinity);v[0]=0;
 for(let s=0;s<8;s++)for(let j=0;j<8;j++){const t=s|j;v[t]=Math.min(v[t],v[s]+P.reduce((a,p,i)=>a*(j>>i&1?p-1:1),1));}
 return Math.min(...v.filter((_,s)=>(s&bad)===bad));
});
function rec(j,pos,neg,S,T){
 if(j===8){
  if(!pos||pos!==neg)return;
  const d=A.reduce((s,t,i)=>s+Number(z.reduce((u,x,k)=>u+x*V[k][i],0)!==0),0),N=pos+pad[7^(S&T)];
  if(!F[d]||F[d][0]>N)F[d]=[N,z.slice(),7^(S&T),pos];
  return;
 }
 for(let v=-Math.floor((16-neg)/w[j]);v<=Math.floor((16-pos)/w[j]);v++){
  z[j]=v;
  rec(j+1,pos+Math.max(0,v)*w[j],neg+Math.max(0,-v)*w[j],v>0?S|pm(A[j]):S,v<0?T|pm(A[j]):T);
 }
}
rec(0,0,0,0,0);
if(F.slice(1).map(x=>x?.[0]).join()!=='16,7,6,6,8,8,8')throw Error(JSON.stringify(F));

```
