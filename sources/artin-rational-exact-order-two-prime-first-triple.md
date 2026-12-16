# First rational three-way coatom collision at exact order pq

Let p<q be distinct primes. Keep the rank and trace at 1, and erase traces at p and q for rational factors of **exact** order pq. The first rank with three distinct factors in a single fiber is
```
(p,q)=(2,3):        6
p=2, q≥5:          2q+1
p=3, q≥5:          4q−2
p≥5:               pq+p+q−3.
```
Without the exact-order condition it is [pq−1](https://github.com/eliottcassidy2000/absolute-shtuka/blob/445f1b5aa432beb1fbb970057c6e5d8b0cacc96f/sources/artin-rational-coatom-first-pair-and-triple-ranks.md). The [exact-order pair threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d557ff3ff1c85c4fe6504de36fae6749c657d28/sources/artin-rational-coatom-erasure-exact-order-star.md) instead pads a single coatom move. Here a three-way fiber may use multiple layers of the composite block.

Write (a,b,c,d) for the multiplicities of V₁,V_p,V_q,V_(pq). Exact order is equivalent to d>0 or both b,c>0. Let φ=(p−1)(q−1). At rank R the traces agree precisely when
```
K = R−trace(1) = p b + q c + (pq−p−q)d
```
agrees; a is determined by R. Within a fixed d layer, moves in (b,c) are integer multiples of (q,−p). To show a lower bound it suffices to rule out the appropriate collections of nonnegative integer points in these layers.

## p≥5: two candidates at d=0 and one at d=1

Set R*=pq+p+q−3. We have 2φ>R* since pq−3p−3q+5≥4 for p≥5,q≥7. Thus only layers 0 and 1 can occur. Two candidates at layer 1 would require a point with c≥p and hence rank at least φ+p(q−1)>R*. Three candidates at layer 0 would require a point with c≥2p+1 and b≥1, again exceeding R*.

A triple below or at R* must therefore have two layer-0 points of the form (b,c)=(i,j+p),(i+q,j) with i,j≥1. A separation of two jumps or more is ruled out by the same c≥2p+1 bound. The first of these points costs (p−1)i+(q−1)(j+p), whose minimum at i=j=1 is pq+q−2, just p−1 below R*. Thus j=1 and i≤2. The required layer-1 point must satisfy pb'+qc'=p(i+1)+2q, so b'=i+1+kq and c'=2−kp. Nonnegativity forces k=0. Its rank is at least φ+(p−1)(i+1)+2(q−1), which is R* or larger, with equality only at i=1. The unique triple at R* is
```
(p−1,1,p+1,0),  (q−1,q+1,1,0),  (0,2,2,1).
```

## p=3: the first triple uses layers 0,1,2

For R<4q−2 and q≥5, d≤2. Two points at layer 0 would force b≥1,c≥4 at one point, costing at least 4q−2. Two at layer 1 force c≥3 at one, costing at least 5q−5; layer 2 has less than two units free beyond its base dimension. Thus a triple would need one point in each layer. At layer 2 the remaining rank is at most one, so b=c=0. Its K is 4q−6. A layer-1 point with that K would have 3b+qc=2q−3, forcing b≡−1 mod q, impossible for b,c≥0. At R=4q−2 an explicit triple is
```
(q+1,q−1,1,0),  (2,0,2,1),  (0,1,0,2).
```
All have K=4q−3 and exact order 3q.

## p=2: a parity obstruction across the three layers

For R≤2q with q≥5, d≤2. At layer 0, two points force b≥1,c≥3 at one and cost at least 3q−2. At any higher layer two points force c≥2 at one and cost at least 3(q−1). Both bounds exceed 2q. A triple would therefore need all three layers. At layer 2 we have c=0 and b=j≤2. Its K is 2(q−2)+2j. A layer-1 point has odd c from its K, so c=1 and b=j−1. A layer-0 point has even c and exact order forces c≥2; under the rank cap c=2 and then b=j−2≤0, impossible. At rank 2q+1 the triple is
```
(2,1,2,0),  (1,2,1,1),  (0,3,0,2).
```
For (2,3) the lower ranks are the finite exception. At rank six the triple (3,1,1,0), (2,2,0,1), (0,0,1,2) already has exact order and common K=5.

The following exact replay checks the exceptional lower bound and independently tests the layer argument on a small prime grid.
```js
function first(p,q,Rmax){
 const phi=(p-1)*(q-1);
 for(let r=1;r<=Rmax;r++){
  const map=new Map();
  for(let d=0;d*phi<=r;d++)
   for(let b=0;d*phi+b*(p-1)<=r;b++)
    for(let c=0;d*phi+b*(p-1)+c*(q-1)<=r;c++){
     if(!d&&(!b||!c))continue;
     const K=p*b+q*c+(p*q-p-q)*d;
     const n=(map.get(K)??0)+1;map.set(K,n);if(n===3)return r;
    }
 }
}
const primes=[2,3,5,7,11,13,17,19];
for(const p of primes)for(const q of primes)if(p<q){
 const want=p===2?(q===3?6:2*q+1):p===3?4*q-2:p*q+p+q-3;
 if(first(p,q,want)!==want)throw Error([p,q,want]);
}
```

This is about local rational Euler factors of exact order pq. It does not assert realization by global Artin data.
