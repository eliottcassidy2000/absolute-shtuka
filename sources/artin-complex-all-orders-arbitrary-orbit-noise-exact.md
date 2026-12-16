# Complex Frobenius: exact arbitrary-orbit noise law at every rank and order

**Theorem.** Let m>1 bound the order, and list the prime exponents as e_1≥...≥e_w≥1. Compare two distinct complex eigenvalue multisets of the same positive rank R. Report one named power trace per Galois orbit, with the rank trusted. Put
```
t = min(w, 1+floor(log2 R)).
```
The exact minimum number of disagreeing orbit reports is
```
D(m,R) = product_(i>t) (e_i+1).
```
Consequently arbitrary e wrong reports and u erased reports allow ambiguity precisely when 2e+u≥D(m,R). This covers all intermediate ranks, all exponent profiles, and both even and odd order. It combines the exponent choice in the [rank-one law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78e89e3474054e3c69c9136fa33eabe9b0827641/sources/artin-complex-rank-one-arbitrary-orbit-noise-exact-distance.md) with the two exponent choices in the [rank-two law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48de5fed861bed9e9d90202793a51766522a9980/sources/artin-complex-rank-two-arbitrary-orbit-distance.md). It differs from the [rational order-30 profile](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6823d58bd9c65a1d3692fb46eef7dac3b956fcba/sources/artin-rational-order-thirty-exact-distance-and-budget-profile.md), and does not assert a classification at every **exact** disagreement size.

## A support-to-orbits inequality

For any nonzero integral vector f on the eigenvalue indices Z/mZ, let K be its support size. Count the conductor classes on which its Fourier transform is nonzero; integrality makes nonvanishing constant on each whole Galois orbit. We prove that at least the product of the smallest w−min(w,floor(log2 K)) factors e_i+1 occur.

Split off the entire prime-power coordinate C_(p^a) by CRT. For each fixed coordinate value x let f_x be the slice on the remaining prime axes; write P_x for its remaining Fourier orbit support.

* If there is just one nonzero slice, then at any remaining character the full Fourier value is its slice value times a root of unity on the p-axis. Every conductor class of the p-axis is present, including the trivial one. Thus the count is exactly (a+1)|P_x|. Apply induction without spending a deletion from the list of factors: deleting the largest factors minimizes the product left, and cannot do worse than deleting factors in the remaining axes alone.
* If there are at least two nonzero slices, choose one with support ≤K/2. For each remaining character on which this slice is nonzero, invertibility of the Fourier transform along the p-axis implies at least one full p-axis Fourier coefficient there is nonzero. Distinct remaining conductor classes cannot use the same full class. Thus the full count is at least |P_x|. Induction on this slice removes at most floor(log2 K)−1 factors among the remaining axes. Even allowing the whole p-axis factor a+1 to be removed for free then removes at most floor(log2 K) factors from the original product. Again the cheapest such lower bound deletes the largest ones.

The zero-axis case is one nonzero coefficient. This proves the inequality using only the actual slice support, not any assumption about inseparable roots or absence of polygon cancellations.

## Sharp construction

A rank-R collision difference u has at most 2R nonzero coordinates. The inequality gives the stated lower bound. Select the t axes with largest a. On each selected C_(p^a) put the signed difference of the spikes at 0 and p^(a−1). Its transform is nonzero exactly at the primitive conductor p^a. On other axes use one spike, whose transform is nonzero at every conductor. Their tensor product has exactly 2^t signed unit entries, balanced between + and −; it hence realizes two rank-2^(t−1) multisets. Common padding makes rank R. Their orbit disagreement set has exactly the predicted size. The usual Hamming argument divides the surviving disagreements between the two explanations after marked erasures, proving the noise threshold.

At m=30 the minimum distances at ranks 1,2,3,4 are 4,2,2,1. At m=12 they are 2,1,1,1. As with the local [coatom geometry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6686c6353f5da5ba58ceb73c624079c099f9fdfa/sources/artin-complex-coatom-erasure-collision-and-mixed-axis-ranks.md), Galois orbit slots, not individual complex conjugate evaluations, are the unit of measurement. No restriction to rational/Artin-realizable spectra and no global descent claim is made.

## Exactly k disagreements at order 30

For k=1,...,7 the complete minimum-rank list over C is **4, 2, 2, 1, 2, 1, 1**. The general theorem supplies the exact-one lower bound and a four-versus-four tensor witness. For every other k, the following exact rank-one and rank-two census suffices. It forms reports in the independent tensor product of the prime cyclotomic bases; the prime basis representatives are powers up through p−2, with the remaining power equal to minus their sum. No floating equality is used. Notably an exact distance of 3 costs rank 2 over C, where it costs rank 6 over Q in the linked profile.

```js
const primes=[2,3,5],m=30;
const pp=(a,p)=>Array.from({length:p-1},(_,i)=>a===p-1?-1:Number(i===a));
const basis=Array.from({length:m},(_,a)=>Array.from({length:7},(_,k)=>{
 let z=[1];for(let j=0;j<3;j++)if((k+1)>>j&1)z=z.flatMap(x=>pp(a%primes[j],primes[j]).map(y=>x*y));return z;}));
const seen=Array(8).fill(null);
for(let R=1;R<=2;R++){
 const ids=Array.from({length:7},()=>new Map()),words=[],labels=[];
 function walk(x){
 if(x.length<R){for(let a=x.at(-1)??0;a<m;a++)walk([...x,a]);return}
 labels.push(x);words.push(ids.map((map,k)=>{
  const coeff=basis[0][k].map((_,l)=>x.reduce((s,a)=>s+basis[a][k][l],0)).join();
  if(!map.has(coeff))map.set(coeff,map.size); return map.get(coeff);
 }));
 }
 walk([]);
 for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){
  let d=0;for(let k=0;k<7;k++)d+=(words[i][k]!==words[j][k]);if(!seen[d])seen[d]=[R,labels[i],labels[j]];
 }
}
if(seen.slice(2).map(x=>x?.[0]).join()!=="2,2,1,2,1,1"||seen[1])throw Error(JSON.stringify(seen));
console.log(seen);
```
