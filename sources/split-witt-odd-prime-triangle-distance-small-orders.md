# Complete small-order boundary for the oriented triangle distance

The [odd-prime oriented bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md) has distance 3q−5 for all odd prime powers q=p^r, including the small orders. Its equality case is a single nonzero point flip modulo the linear gauge, **except at q=5**. There the 24 minimum words comprise 16 one-point and eight two-point classes. A two-point representative is g(0…4)=(0,0,1,1,0).

At q=17 the same majority argument works: for w≤46, rejection ε≤46/289<1/6 and the corrected support is at most εq/(1−2ε)≤782/197<4. For support t=2,3 the count of ordered pairs hitting the support in exactly one of a,b,a+b is at least 3qt−6t², strictly larger than 46. A single-point flip has exactly 3q−5 failures, because the only cancellations among the overlaps of its three lines of pairs happen at (a,0) and (0,a).

For q=3,5,7,11,13 the full scan reduces to intervals. If the weight w≤3q−5, some **nonzero** row has at most two failures since the zero row always passes and w<3(q−1). Rescale its row index to 1 and subtract the linear function matching g(1), so that the failures in that row are exactly the nonzero successive increments of g. They sum to zero around the circle, and the increment out of 0 is zero. A nonzero phase thus has exactly two opposite increments at positions 1≤a<b≤q−1. The phase is a nonzero constant on [a+1,b] and zero elsewhere. A finite interval scan now gives the minima and representatives, independent of any conjecture. At q=9 use the two basis points to fix the linear gauge, leaving just 3^6 choices.

```js
function check(p,r) {
  let q=p**r, mods=x=>(x%p+p)%p;
  const add=(x,y)=>r===1?(x+y)%p:(x%p+y%p)%p+p*((Math.floor(x/p)+Math.floor(y/p))%p);
  const phases=[];
  if(r===1) {
    for(let a=1;a<q;a++)for(let b=a+1;b<q;b++)for(let v=1;v<p;v++)
      phases.push(Array.from({length:q},(_,i)=>i>a&&i<=b?v:0));
  } else {
    for(let j=1;j<729;j++){
      let k=j, g=Array(9).fill(0);
      for(const i of [2,4,5,6,7,8]){g[i]=k%3;k=Math.floor(k/3);}
      phases.push(g);
    }
  }
  let best=q*q,leaders=new Set;
  for(const g of phases){
    let w=0,t=q;
    for(let a=0;a<q;a++)for(let b=0;b<q;b++)w+=+(mods(g[a]+g[b]-g[add(a,b)])!==0);
    for(let a=0;a<p;a++)for(let b=0;b<(r===1?1:p);b++)
      t=Math.min(t,g.filter((v,i)=>v!==mods(a*(i%p)+b*Math.floor(i/p))).length);
    if(w<best){best=w;leaders.clear();}
    if(w===best)leaders.add(t);
  }
  return [best,[...leaders].sort()];
}
console.log([3,5,7,11,13].map(p=>check(p,1)),check(3,2));
// [[4,[1]],[10,[1,2]],[16,[1]],[28,[1]],[34,[1]]], [22,[1]]
```

For the q=5 multiplicities, enumerate the 5³ phases with g(0)=g(1)=0. This is a unique gauge; testing the 25 ordered pairs gives 16 minimum phases with a one-point leader and eight with a two-point leader. Equivalently the latter are the nonzero scalar multiples and input rescalings of the interval representative, counted after fixing the gauge. This is an exact finite p=5 exception to a fault-rigidity statement, not a claim about Fermat primes.
