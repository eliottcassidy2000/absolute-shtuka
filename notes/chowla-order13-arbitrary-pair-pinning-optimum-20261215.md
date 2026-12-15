# Eighteen pair-XOR reads are optimal at cube order 13

With the ordered cube tensor trusted, the unknown root signs are a length-16 periodic Pascal gauge with 13 independent coefficient bits. [The clean-basis pair-XOR problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/871860c45e36c47d4bdac70b1221b17635701608/notes/heraclitus-chowla-orientation-two-pin-xor-exact-fault-budget.md) needs 21 extra reads for one wrong return when pairs can come only from the same 13 pinned addresses. If a pair may use **any** of the 16 genuine orientation addresses, the exact optimum falls to **18**. One wrong return plus one flagged erasure needs at least 19 and at most 20 in this larger model.

## Model and lower bounds

Lucas gives g(i)=Σ_(j<13) b_j [j⊆i] over F₂, with i read modulo 16. An allowed row is g(i)+g(k) or g(i) alone. Label a dummy grounded vertex 16 so both cases are edges. Known offsets from the trusted tensor can be subtracted before decoding. Repeated addresses or edges would not improve the general lower bound: for m returned bits the 2^13 messages need disjoint Hamming balls of radius one, so 2^(m−13)≥m+1, impossible when m≤17. For distance four, puncturing any one coordinate leaves a distance-three code of the same size, so m≥19.

## Certificates

The following graphs have 18 and 20 distinct reads, respectively. Full enumeration of the 8191 nonzero gauges computes exact distances 3 and 4. In the first case 28 gauges have returned weight 3; in the second 94 have weight 4. The second code is even. These certificates require only the addresses 0,...,15, no repeated physical orientation reads.

```js
const singleWrong = [[4,16],[1,8],[12,16],[6,15],[5,13],[3,7],
 [7,12],[14,16],[8,13],[10,15],[10,11],[9,15],[4,10],[0,7],[1,3],
 [5,14],[0,2],[5,6]];
const wrongAndErased = [[9,10],[2,11],[0,2],[8,16],[6,14],[6,11],
 [10,13],[12,16],[7,13],[5,15],[3,6],[5,14],[4,9],[4,6],[3,16],
 [7,12],[0,7],[7,15],[1,16],[1,8]];
const pin=Array.from({length:17},(_,i)=>{
 let v=0;if(i!==16) for(let j=0;j<13;j++)if((i&j)===j)v|=1<<j;
 return v;
});
function parity(n){let p=0;while(n){n&=n-1;p^=1}return p}
for(const [E,want,freq] of [[singleWrong,3,28],[wrongAndErased,4,94]]){
 const a=E.map(([i,j])=>pin[i]^pin[j]), hist=new Uint32Array(E.length+1);
 for(let b=1;b<8192;b++)hist[a.reduce((v,x)=>v+parity(x&b),0)]++;
 if(hist.findIndex(x=>x)!==want || hist[want]!==freq)throw Error("distance");
}
```
The decoder chooses the unique codeword compatible with the error/erasure budget, then adds the known offset word. The full degree-13 gauge restricts the graph cut tests: only cuts obeying the Pascal relations need distance three, so lower bounds that require all cuts of an independent pin basis to be large need not apply. The fault is in a returned check, not a corrupted source edge reused by several checks.
