# Three pair-tight geometric banks cannot reach scalar distance four

The published [optimal whole-report banks on 13, 16 and 28 labels](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ebd621ff65dc0bad6cc240179ca358f630eff889/sources/littlewood-split-witt-optimal-one-lie-banks-13-16-28.md) each meet the incidence lower bound: every pair occurs in exactly three selected quartets. For **each of those specific banks**, every assignment of denominator pairings gives scalar distance **exactly three**. In particular one wrong scalar plus one erased scalar cannot always be corrected in any of them. The result does not rule out a different pair-tight bank having distance four.

## Balance would require an exact cover

Each selected quartet gives two signed scalar valuations relative to its denominator pairing. A difference in just one named pair is seen in three quartets and changes a second scalar precisely when that pair is in the denominator matching. Thus to reach scalar distance four, every named pair must appear in a denominator. There are exactly as many denominator slots (two per quartet) as named pairs, so every pair must be used exactly once. This is an exact-cover problem: an option covers one quartet label and the two named pair labels of one of its matchings.

The exhaustive replay below shows no cover for the three published banks, visiting respectively 174, 358, and 38,694 nodes. The factor of two within the physical quartet, rather than the pair-incidence count, is the obstruction. Every uncovered pair yields a distance-three witness by moving just that collision in a sufficiently large residue field. Conversely the original whole-report code has distance at least three, so its separate-scalar code always has distance at least three.

## Replay

Use the `Q` generated in the final loop of the [original standalone bank replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ebd621ff65dc0bad6cc240179ca358f630eff889/sources/littlewood-split-witt-optimal-one-lie-banks-13-16-28.md) and check
`balance(Q,n)` against `[false,174]`, `[false,358]`, `[false,38694]`.
The search always picks an uncovered constraint with the fewest surviving options. It contains no heuristic cutoff.

```js
function balance(Q,n) {
  const pos=new Map(); let s=Q.length;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pos.set(i*n+j,s++);
  const E=(a,b)=>pos.get(a*n+b);
  const opts=Q.flatMap(([a,b,c,d],i)=>[
    [i,E(a,b),E(c,d)], [i,E(a,c),E(b,d)], [i,E(a,d),E(b,c)]
  ]);
  const C=Array.from({length:s},()=>[]);
  opts.forEach((a,i)=>a.forEach(c=>C[c].push(i)));
  const need=new Uint8Array(s).fill(1),ban=new Uint8Array(opts.length);
  let calls=0;
  function search(){
    calls++;
    let pick=-1,K=4;
    for(let c=0;c<s;c++)if(need[c]){
      let k=0;for(const o of C[c])if(!ban[o])k++;
      if(k<K){K=k;pick=c;if(!k)return false;}
    }
    if(pick<0)return true;
    for(const o of C[pick])if(!ban[o]){
      for(const c of opts[o]){need[c]=0;for(const j of C[c])ban[j]++;}
      if(search())return true;
      for(const c of opts[o]){need[c]=1;for(const j of C[c])ban[j]--;}
    }
    return false;
  }
  return [search(),calls];
}
```

This distinguishes physical scalar redundancy from whole-quartet redundancy in local split recovery; it is not a cross-prime descent result.
