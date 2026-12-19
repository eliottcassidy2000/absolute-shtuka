# Exact five-face parity budgets at eight, nine and ten information bits

The [systematic-code criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c782e5fe3fd69c868c9a4341d635ca393df1971/research/heraclitus-five-face-parity-systematic-disjoint-support.md) says a t-row parity bank is universal exactly when the columns of its check matrix [M|I_t] have no four disjoint nonempty zero-sum subsets. The minimum numbers of additional rows at **8, 9 and 10** information bits are respectively **4, 5 and 5**.

## A reduction to distinct labels

A zero column can be replaced by any nonzero column without increasing maximal packing: the new zero-sum block containing that column, if there is one, can be replaced by the old zero singleton. Thus it suffices to bound multisets of nonzero check labels.

For any duplicated label, some maximum packing takes two of its occurrences as a pair. If both belong to different packed circuits, extract the matching pair and replace the two remaining pieces by their union, a nonempty zero-sum block. If only one is used, replace its block by the pair. If both are in a single minimal circuit they already form a pair, and if both are unused the packing was not maximum. Therefore repeatedly extracting duplicate pairs is exact: the maximum packing equals the number of duplicate pairs plus the packing number of the set S of odd-multiplicity labels. The latter packing can use only distinct-label circuits, each of size at most t+1.

At t=3, the largest length with packing at most three is 10; at t=4 it is 12. To reproduce the complete upper bound, below we test the 128 and 32768 subsets of nonzero check labels, without enumerating multiplicities. This even permits nonspanning sets, so no upper-bound candidates were discarded.

For r=8 take the four check axes and information columns [3,5,6,7,9,10,1,1]. The distinct residual set is {1,…,10}, of packing number two, plus one duplicate pair. For r=10 and t=5 take 15 of the 16 vectors of odd Hamming weight in F₂⁵, including the five unit columns. There is no zero-sum block of size 1, 2 or 3, so four blocks would require at least 16 columns. Delete any non-axis column to get r=9. The preceding upper ceilings exclude fewer rows, since a working bank can always be given extra all-zero parity rows without breaking earlier repairs.

```js
for(const [t,expected] of [[3,10],[4,12]]){
 const n=(1<<t)-1,N=1<<n,xor=new Uint8Array(N),size=new Uint8Array(N);
 const dp=new Uint8Array(N),C=Array.from({length:n},()=>[]);
 let best=0;
 for(let m=1;m<N;m++){
   const b=m&-m,i=31-Math.clz32(b);
   xor[m]=xor[m-b]^(i+1);size[m]=size[m-b]+1;
   if(xor[m]||size[m]>t+1)continue;
   let ok=true;
   for(let z=(m-1)&m;z;z=(z-1)&m)if(!xor[z]){ok=false;break;}
   if(ok)for(let j=0;j<n;j++)if(m>>j&1)C[j].push(m);
 }
 for(let m=0;m<N;m++){
   if(m){
     const b=m&-m,j=31-Math.clz32(b);
     dp[m]=dp[m-b];
     for(const c of C[j])if((c&m)===c)dp[m]=Math.max(dp[m],1+dp[m^c]);
   }
   if(dp[m]<=3)best=Math.max(best,size[m]+2*(3-dp[m]));
 }
 if(best!==expected||(t===4&&dp[1023]!==2))throw Error([t,best]);
}
```

The duplicate-pair step is an exact simplification for these systematic parity banks; it is not a bound on arbitrary integral lift rows.
