# Exact rank-five fault budgets for integral lattice gluing at every prime

For the [integral lattice decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bae344d0c784a2796f2dceb2d55ffd50db8d61e/sources/robust-integral-lattice-gluing-sharp-ranks-through-four.md) set d=e+2t+1, with e erased and t arbitrary wrong reports. In rank five, the exact minimum number of reports is

    n(d)=d+ceil(d/2)+ceil(d/4)+ceil(d/8)+ceil(d/16)+1_(3≤d≤6).

A single bank over Z attains each bound simultaneously at **every prime**. For d=1,…,16 the lengths are 5,6,9,10,13,14,15,16,20,21,23,24,27,28,30,31. Thus one wrong report and one erasure (d=4) need ten lines rather than the nine predicted by Griesmer alone. These are local lattice recovery budgets, not height control or Frobenius transport across primes.

## Simultaneous upper bounds

Encode binary five-coordinate columns by the nonzero integers v=1,…,31, with bit 0 in the first row. The first 16 witness banks are listed in the replay. For d=17,…,32 start with two copies of the full 31-column bank. In each copy erase the nonzero columns entirely supported on a prescribed list of mutually disjoint coordinate intervals; the replay encodes interval sizes consecutively starting at the first row. The two copies are labeled separately and may share columns.

It is enough to test only the three fields F₂, F₃ and F₅. Each surviving subbank after d−1 deletions has rank five modulo 2 by the hyperplane check. Pick a minor with odd determinant. For any 0–1 matrix M of size five, border J−2M by an initial row and column of ones. The determinant of the bordered sign matrix equals (−2)^5 det M, and Hadamard's bound for its rows gives |det M|≤6³/2⁵<7. Thus an odd prime divisor of the named minor can only be 3 or 5. The same hyperplane check separately certifies full rank modulo those primes, so no prime obstruction remains. This argument uses an odd integral minor, not the assumption that an arbitrary binary basis lifts with determinant ±1.

For d>32 add copies of the full 31-column bank, each increasing the margin by 16 at all primes. Indeed, in the full 32-point cube a nonzero linear equation has at most 16 zeros: pick one pivot coordinate and pair its two choices. The omitted origin is a zero and does not change the count of nonzeros. This recurrence attains the Griesmer expression at every d≥17 using the 17,…,32 banks.

## Lower bounds and exact replay

Reduction mod 2 gives the binary dimension-five code bound. The four small exceptions are also instances of [Logačev's binary nonattainment range, quoted as Theorem 1.4 in the recent coding paper](https://research.tue.nl/nl/publications/436dc8ac-05f7-4470-af50-7d7203a7f156). The included independent search proves all four cases: permute to systematic form, then enumerate the remaining columns as a multiset. A zero column may be replaced by any nonzero column without lowering distance, so no zero needs enumeration. At any node, if a linear form needs more nonzero evaluations than there are remaining columns, reject it. Also each new nonzero column can contribute to at most 16 of the outstanding form deficits, and a form needing every remaining read must evaluate nonzero on the next column. These are only necessary conditions, so pruning cannot lose a possible bank.

The upper replay lists all 32 banks and explicitly tests every hyperplane in the three relevant fields. The lower replay visits 153, 153, 148,840 and 148,840 nodes respectively, including its initial node. The code does not assume distinct columns for the lower bounds.

```js
let T=[];const full=0x7fffffff;function pop(j){j-=j>>>1&0x55555555;j=(j&0x33333333)+(j>>>2&0x33333333);return (((j+(j>>>4))&0xf0f0f0f)*0x1010101)>>>24}
for(const p of [2,3,5])for(let a=1;a<p**5;a++){
 const A=Array.from({length:5},(_,i)=>Math.floor(a/p**i)%p);if(A.find(x=>x)!==1)continue;
 let m=0;for(let v=1;v<32;v++)if(A.reduce((s,x,i)=>s+x*(v>>i&1),0)%p)m|=1<<(v-1);T.push(m);
 }T=[...new Set(T)].sort((a,b)=>pop(a)-pop(b));

const lo=[[2,6,17,28,29],[5,8,21,22,23,25],[3,6,7,16,21,23,28,29,30],[4,7,10,12,18,20,21,23,28,29],[4,8,9,14,16,21,23,24,26,27,28,29,30],[1,5,6,9,11,12,16,18,19,20,23,25,26,29],[1,3,5,7,8,12,14,17,19,21,23,24,26,28,30],[1,3,4,6,8,10,13,15,16,18,21,23,25,27,28,30],[1,3,4,5,6,7,8,9,11,12,14,16,18,19,20,25,28,29,30,31],[1,2,3,4,5,6,9,10,11,12,14,17,19,20,21,22,24,25,27,28,30],[1,2,4,5,6,7,8,11,12,13,14,15,16,17,18,21,22,24,25,26,27,28,31],[1,2,3,4,5,6,9,10,11,12,13,14,17,18,19,20,21,22,25,26,27,28,29,30],[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,19,20,21,22,23,24,25,26,27,28,29],[1,3,4,5,6,7,8,9,10,11,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]];
const hi=[[[1,4],[2,3]],[[4],[2,3]],[[1,4],[3]],[[4],[3]],[[1,4],[2]],[[4],[2]],[[1,4],[]],[[4],[]],[[2,3],[1]],[[2,3],[]],[[1,3],[]],[[3],[]],[[1,2],[]],[[2],[]],[[1],[]],[[],[]]];
const make=G=>{let i=0,m=full;for(const l of G){const w=((1<<l)-1)<<i;i+=l;
for(let v=1;v<32;v++)if((v&w)===v)m&=~(1<<(v-1));}return m};
const G=d=>[1,2,4,8,16].reduce((s,x)=>s+Math.ceil(d/x),0);
for(let d=1;d<=32;d++){
 const banks=d<=16?[lo[d-1].reduce((s,v)=>s|(1<<(v-1)),0)]:hi[d-17].map(make);
 const n=banks.reduce((s,x)=>s+pop(x),0);
 if(n!==G(d)+(d>=3&&d<=6)||T.some(t=>banks.reduce((s,x)=>s+pop(t&x),0)<d))throw Error("witness "+d)
}
function no13(d,n){const z=Array.from({length:32},(_,i)=>i?Math.max(0,d-pop(i)):0);
 const bits=Array.from({length:32},(_,x)=>Array.from({length:31},(_,i)=>i+1).filter(y=>pop(x&y)%2));
 const F=Array.from({length:31},(_,i)=>i+1).sort((a,b)=>pop(b)-pop(a)||b-a);let nodes=0,witness;
 function go(at,rem,S,need){nodes++;if(need>16*rem)return false;
  if(!rem){if(!need){witness=S;return true}return false;}
  let critical=0, cm=Array(32).fill(0);
  for(let j=1;j<=31;j++){if(z[j]>rem)return false;if(z[j]===rem)cm[j]=1,critical++}
  for(let i=at;i<31;i++){
   const x=F[i],M=bits[x];let h=0,nd=need;for(const y of M)h+=cm[y],nd-=z[y]>0;
   if(h!==critical||nd>16*(rem-1))continue;
   for(const y of M)z[y]--;
   const ok=go(i,rem-1,S.concat(x),nd);
   for(const y of M)z[y]++;
   if(ok)return true;
  }
  return false;
 }
 const a=go(0,n-5,[],z.reduce((a,b)=>a+b,0));return {d,n,nodes,a,witness};
}

const small=[[3,8],[4,9],[5,12],[6,13]].map(([d,n])=>no13(d,n));
if(small.some(x=>x.a)||small.map(x=>x.nodes).join()!=="153,153,148840,148840")throw Error("lower bounds");
```
