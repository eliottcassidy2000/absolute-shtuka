# Unrestricted four-site charts have sharp all-prime cost 23/96

On consecutive integer addresses $0,\ldots,n-1$, let a fixed bank of physical four-site charts imply every integral four-site interpolation test at every prime. Its sharp minimum is
```
(23/96 + o(1)) n² / log n.
```
This is a companion to the [sharp unrestricted triple-bank constant 1/3](https://github.com/eliottcassidy2000/absolute-shtuka/blob/939c49cc613eba783332d3455312edfedb0dc192/notes/unrestricted-all-prime-triple-chart-bank.md), not the [one-Newton-read packing problem](https://github.com/eliottcassidy2000/math/blob/98837c7b559ae71d0c91fef623c56ae29aaf3d7e/research/absolute-shtuka-prime-packet-bank-all-widths-harmonic-optimum.md). The difference at width four is that a mandatory three-site class can absorb one pair duty, and an otherwise free chart can absorb four.

## Three local duties at large primes

Work first with primes $p>\max(2,\sqrt{n-1})$. Every within-class distance has valuation exactly one, and CRT separates classes. There are three duties:

* A class of size $m\ge4$ needs $m-3$ wholly internal charts. To prove necessity, give all its reports the form $p^2u_i$, with normalized addresses $y_i=(x_i-a)/p$ distinct mod $p$. Any restriction to three sites is already integral; inside a four-site chart the four $u_i$ must match a quadratic mod $p$. The joint space has codimension $m-3$, and each chart supplies just one linear equation. Three fixed anchors and each remaining site suffice for arbitrary reports: the tests enforce a common constant mod $p$, then an affine normalized residue after subtracting it and dividing by $p$, then a quadratic normalized residue after subtracting that lift and dividing by another $p$. Lifting those three pieces gives a single integral polynomial that agrees mod $p^3$ throughout the class. Any remaining report error divisible by $p^3$ interpolates on any four-site subset, since its normalized Vandermonde is a unit and only degrees through three are used.
* A class of size three needs one chart containing all three. Otherwise take reports $p u_i$ with a non-affine normalized residue: every observed intersection of size at most two passes, and the full triple fails. Containing the class is sufficient.
* A class of size two needs one chart containing its edge. Otherwise mark unequal residues mod $p$ on the two sites. This again is necessary and sufficient.

As in the triple case, these local witnesses imply lower bounds for integer all-prime banks: choose integer representatives to sufficient finite $p$-precision and multiply by a $p$-unit divisible to sufficient precision at every other prime dividing a marked distance.

Call the resulting counts $D$ (dedicated four-site charts), $T$ (three-site duties), $E$ (pair duties). One pair of addresses cannot lie in a common residue class at two distinct large primes, as its distance is less than their product. Thus a dedicated chart does no other duty, and a chart cannot meet two distinct three-site duties: their triples would share two vertices. Each pair duty is exactly one edge of a graph.

## Why a padded triple absorbs at most one edge

A size-two class is $(u,u+q)$ for a large odd prime $q$. The absence of an earlier and a later member gives $u<q$ and $u+2q\ge n$. Thus its edge connects the lower and upper halves of $[0,n-1]$, and also connects opposite parities. Now consider a size-three class $(x,x+p,x+2p)$. Since $x<p$ and $x+3p\ge n$, one has $p>n/4$, so its two extremes lie in opposite halves. No pair among its three sites is itself a pair duty. A padding vertex can connect only to triangle sites on the opposite spatial half; if there are two such sites, they are adjacent in the progression and hence of opposite parity. At most one can therefore be its duty neighbor.

Any remaining four-site chart covers at most four pair edges (the pair graph is bipartite). Hence the lower bound is
```
D + T + (E-T)/4.
```

## The matching construction reaches this bound to lower order

Each three-site duty with least site $x$ has $x<n/3$ and its prime lies in the interval from $(n-x)/3$ to $(n-x)/2$. For each such $x$, assign distinct primes $q\in(n/2,n-1-x]$ to its three-site duties. Each gives a size-two class edge $(x,x+q)$, and padding by $x+q$ uses that edge at no extra chart cost. Assignments made at different $x$ cannot use the same edge because their smaller endpoints are different. There are enough $q$ uniformly for large $n$: the supply interval has length $n/2-x+O(1)$, the demand interval has length at most $(n-x)/6+O(1)$, and the former is larger by at least $n/18+O(1)$. The prime number theorem on these intervals, whose endpoints stay fixed positive fractions of $n$, gives the claim.

For the remaining pair duties, greedily remove four-cycles and take their four vertices as physical charts. The leftover graph is bipartite and four-cycle-free, so has $O(n^{3/2})$ edges: any two vertices on one side have at most one common neighbor, and summing the binomial coefficients of the degrees on the other side proves the bound. Cover leftovers individually. This gives
```
D + T + (E-T)/4 + O(n^(3/2))
```
for large primes. For the small primes use the [sparse local bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aec87281354075920aecd708e91e9459513bb474/notes/sparse-k-chart-bank-arbitrary-valuation-boards.md), with at most $n-3$ charts per prime and total $O(n^{3/2}/\log n)$.

## Constants and a census

By the prime number theorem and partial summation, $D$ has leading constant $\int_0^{1/3}(1-3u)du=1/6$ in units of $n^2/\log n$. The density of size-three classes per prime, divided by $n$, is a triangle on $[1/4,1/2]$ of height $1/3$, so $T$ has constant $1/24$. The size-two duties similarly give $E$ constant $1/6$. Thus the total coefficient is
```
1/6 + 1/24 + (1/6 - 1/24)/4 = 23/96.
```
At $n=1000$, the exact large-prime counts are $D=26918$, $T=6732$, $E=25455$, and the simple per-$x$ prime supply already suffices to absorb all 6732 triples. The construction uses four cycles in the **duty graph**, not four-cycle orientation in a tournament. It infers all four-site tests without asserting that those tests imply global interpolation.

```js
function count(n){
 const S=new Uint8Array(n).fill(1);S[0]=S[1]=0;
 for(let p=2;p*p<n;p++)if(S[p])for(let j=p*p;j<n;j+=p)S[j]=0;
 let D=0,T=0,E=0;const cap=new Int32Array(n),need=cap.slice();
 for(let p=3;p<n;p++)if(S[p]&&p*p>n-1){
   D+=Math.max(0,n-3*p);const m=Math.floor(n/p),r=n%p;
   if(m===3){T+=p-r;for(let x=r;x<p;x++)need[x]++;}
   if(m===2){T+=r;E+=p-r;for(let x=0;x<r;x++)need[x]++;}
   if(m===1){E+=r;for(let x=0;x<r;x++)cap[x]++;}
 }
 return [D,T,E,need.every((c,x)=>c<=cap[x])];
}
if(String(count(1000))!=="26918,6732,25455,true")throw Error(count(1000));
```
