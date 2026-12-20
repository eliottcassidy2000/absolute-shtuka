# Two exact four-lane Witt cutoffs, with a limit of the minor test

The [three-lane result](https://github.com/eliottcassidy2000/math/blob/fa6039405a1e2c89a0857329c65ced4e840a788e/research/project11-witt-weighted-binary-three-lane-all-depths.md) uses independent matrix columns to witness the kernel indicator's weighted degree. At four lanes, I checked two exact slices using the full reduced indicator. For F₂⁴ inside F₄⁴, among additive retractions:

| Lane weights | Minimum degree at depth one | Matrices attaining it |
| --- | ---: | ---: |
| (1,2,3,4) | 18 | 512 |
| (1,2,4,8) | 30 | 5,120 |

The minima are attained by a two-lane pack plus two traces in the first case and by four traces in the second. At common depth d the strict cutoffs are respectively 1+18(2^d−1) and 1+30(2^d−1), using [the same leading-coefficient recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bec9adf0fdf4d628b83d3558ab75883a4de1100f/research/shannon-project11-witt-weighted-binary-switch-all-depths.md): the top kernel slice is a translate of a depth-one kernel, and its leading coefficient is a nonzero constant times the lower kernel indicator. The fiber-indicator degrees at depth one are identical for all output labels, by translation along F₂⁴; translation cannot change maximal weighted degree. Disjoint packs/traces attain the bounds at each depth.

## Why the full product matters

For four lanes the matrix B swapping lanes 1↔2 and 3↔4 (row-major mask 18450) illustrates a strict gap. At weights (1,2,3,4), the maximum-weight independent minor of its eight named columns has weight 16, while its actual kernel indicator has degree 20. The indicator factors across the two pairs, each with a nonzero coefficient at powers (2,2). Direct multiplication gives degrees 6 and 14 for the two pairs. Thus minors are certified lower witnesses, not a complete read of degree. The extra term comes from repeated-column carries after reducing X⁴=X, so this is another place where the named tensor level must be composed before taking its shadow. No general four-lane switching theorem is claimed.

## Standalone integer replay

As in the three-lane proof, let each row be s_i + Σ B_ij t_j, with t=X+X² and s=α²X+αX². For each of 65,536 matrices, multiply the four factors (1+row_i), doing exact field arithmetic and reduction at every stage. A positive power e reduces to 1+(e−1 mod 3), with exponent zero separate. Count the surviving monomial weights, not the uncollected products.

```js
const mq=(a,b)=>{let t=0;for(;b;b>>=1){if(b&1)t^=a;a<<=1;if(a&4)a^=7;}return t;};function degree(mask,w){let p=new Map([[0,1]]);for(let i=0;i<4;i++){let q=new Map(p);for(const [k,z] of p)for(let l=0;l<8;l++){let j=l>>1,s=2*j,d=(k>>s)&3,g=1+l%2,e=1+(d+g-1)%3;let h=k+((e-d)<<s),c=(i===j?(l%2?2:3):0)^((mask>>(4*i+j))&1);q.set(h,(q.get(h)||0)^mq(c,z));}p=new Map([...q].filter(x=>x[1]));}return Math.max(...[...p.keys()].map(k=>w.reduce((s,x,i)=>s+x*((k>>(2*i))&3),0)));}
for(const [w,wanted,count] of [[[1,2,3,4],18,512],[[1,2,4,8],30,5120]]){
 let z=Infinity,n=0;
 for(let mask=0;mask<65536;mask++){
  const d=degree(mask,w);
  if(d<z){z=d;n=0;}
  if(d===z)n++;
 }
 if(z!==wanted||n!==count)throw Error([w,z,n]);
}
if(degree(18450,[1,2,3,4])!==20)throw Error("minor gap");
```

This result concerns weighted additive point retractions, not nonlinear or integral descent.
