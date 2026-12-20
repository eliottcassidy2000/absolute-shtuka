# Exact multiplicities for four weighted binary lanes in F₄

The [contiguous-block theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e989de2bbcbefe4735fce27b1959181a757ec1f6/research/project11-weighted-prime-field-witt-contiguous-blocks.md) gives the optimum for any number of additive lanes. For four binary lanes inside F₄, one can additionally count **all** optimal depth-one additive retractions at arbitrary weights, including ties. The 65,536 maps collapse to 25 support profiles. This extends [Euler's independent degree checks on two weighted faces](https://github.com/eliottcassidy2000/absolute-shtuka/blob/988a252c7af4d5e5b87fdd17dede8585ef1d8201/research/euler-project11-witt-four-lane-two-weighted-faces.md) to the full degree function and multiplicity.

For ordered weights a≤b≤c≤d, evaluate any four-digit string by dotting it with (a,b,c,d). Let D be the minimum of strings 2222, 2203, 2032, 0322, 0303 evaluated this way. The strict cutoff is 1+D. **Count rule:** retain a row exactly when every string in it evaluates to ≤D, and sum its multiplicity. At (1,1,1,1) the optimum degree is 6 and there are 112 maps. At (1,3,9,27) the degree is 80 and there are 1,024. At (2,3,7,9) the degree is 36 and there are 64 maps, of which 48 carry the two-string profile 2302 0303. At the exact geometric transition (1,2,4,8) the degree is 30 and 5,120 maps attain it; at (1,2,3,4) the degree is 18 and 512 attain it. This counts named maps, not packings or equivalence classes. No count at higher depths is claimed.

| Maximal profile | Number of maps | One map mask |
| --- | ---: | ---: |
| 0033 | 96 | 4713 |
| 0223 | 6400 | 27 |
| 0223 0033 | 4608 | 91 |
| 0232 | 1280 | 23 |
| 0232 0033 | 1152 | 389 |
| 0303 | 16 | 19475 |
| 0322 | 256 | 19 |
| 0322 0303 | 192 | 2067 |
| 2023 | 1280 | 736 |
| 2023 0033 | 1152 | 632 |
| 2032 | 256 | 608 |
| 2032 0033 | 288 | 616 |
| 2203 | 256 | 19456 |
| 2203 0303 | 192 | 19458 |
| 2222 | 1024 | 0 |
| 2222 0223 | 19200 | 8 |
| 2222 0223 0033 | 13824 | 72 |
| 2222 0232 | 3840 | 4 |
| 2222 0232 2023 0033 | 3456 | 132 |
| 2222 0322 | 768 | 2 |
| 2222 0322 2203 0303 | 576 | 2050 |
| 2222 2023 | 3840 | 128 |
| 2222 2032 | 768 | 64 |
| 2222 2203 | 768 | 2048 |
| 2302 0303 | 48 | 19731 |

## Exact coefficient method

Write x_i=u_i+α t_i with α²=α+1. Every additive retraction fixing the binary subgrid is u+Mt for a unique binary 4×4 matrix M. Its kernel consists of the sixteen points Mt+αt. The fiber indicators are translates of the kernel indicator and have the same highest weighted degree. At a field point z the reduced indicator coefficients in order are (1+z³,z²,z,1), from 1+(x+z)³. Multiply across the four coordinates, then sum the sixteen disjoint point indicators. This recovers the full reduced kernel coefficients exactly, not just the top independent-minor witness.

Exponent e dominates f for all sorted nonnegative weights exactly when every suffix sum of e is at least the corresponding suffix sum of f. Delete dominated support terms to obtain the profiles. Each profile contains a string whose suffix sums dominate those of one of the five matching cost strings. Thus its degree cannot beat the matching optimum, and every named singleton/pair block packing is realizable. The count uses only rational comparisons when the weights are rational.

```js
const coef=[[1,0,0,1],[0,1,1,1],[0,3,2,1],[0,2,3,1]];
const mul=(a,b)=>(!a||!b)?0:a===1?b:b===1?a:a===b?5-a:1;
const E=Array.from({length:256},(_,n)=>Array.from({length:4},(_,i)=>(n>>(2*i))&3));
const tail=E.map(e=>e.map((_,i)=>e.slice(i).reduce((x,y)=>x+y,0)));
const dom=(e,f)=>tail[e].every((x,i)=>x>=tail[f][i]);
const above=E.map((_,i)=>E.map((_,j)=>j).filter(j=>j!==i&&dom(j,i)));
const B=E.map(x=>Uint8Array.from(E,e=>e.reduce((z,k,i)=>mul(z,coef[x[i]][k]),1)));
const count=new Map(), raw=new Uint8Array(256);
const core=["2222","2203","2032","0322","0303"].map(s=>[...s].reduceRight((n,x)=>4*n+Number(x),0));
for(let M=0;M<65536;M++){
  raw.fill(0);
  for(let t=0;t<16;t++){
    let x=0;
    for(let i=0;i<4;i++){
      let z=0,v=t&(M>>(4*i));while(v){v&=v-1;z^=1;}
      x|=(z|((t>>i&1)<<1))<<(2*i);
    }
    for(let j=0;j<256;j++)raw[j]^=B[x][j];
  }
  const keep=E.map((_,j)=>j).filter(j=>raw[j]&&!above[j].some(k=>raw[k]));
  const profile=keep.map(j=>E[j].join(""));
  if(!keep.some(j=>core.some(k=>dom(j,k))))throw Error("missing matching lower bound");
  const key=profile.join(" ");
  if(!count.has(key))count.set(key,[0,M]);count.get(key)[0]++;
}
if(count.size!==25||[...count.values()].reduce((s,v)=>s+v[0],0)!==65536)
  throw Error("census");
console.log([...count].sort());
```

This is a census of finite additive point retractions, not of nonlinear retractions, Frobenius-equivariant maps, or integral Witt descent.
