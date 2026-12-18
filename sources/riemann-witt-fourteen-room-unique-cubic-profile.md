# The fourteen-dimensional all-triples register is unique as an unmarked graded algebra

The [exact fourteen-dimensional size](https://github.com/eliottcassidy2000/absolute-shtuka/blob/054da58eeecc304627dea134121854c76e0c7d8a/sources/riemann-witt-all-seven-triples-sharp-fourteen.md) for seven and eight binary labels has exactly one unmarked associated graded type. Nine labels cannot fit in dimension fourteen. This parallels [the two Paley-only optimal types](https://github.com/eliottcassidy2000/math/blob/6f6dfbc5b25aa015fef314cc882c6cb4ec589ca1/research/paley-seven-two-optimal-witt-graded-quotients.md), but here the all-triples condition removes the extra type. Filtered lifts and named kernels are classified in the addendum.

Write the associated graded dimensions as (1,d,e,f); J^4=0 as before. The single-output dependence obstruction forces d>=7 for either seven or eight labels, with e>=7 as well, so it cannot occur in dimension fourteen. For f>=2, e>=5 as before. If e=5 and a rank-five scalar form occurs, its contraction space lies in Λ²W for its five-dimensional support W. Every other form then lives on W too, and the contraction calculation in the earlier proof permits only that one form. (In general if all contractions lie in Λ²W, so does the support of the form: contract in a basis extending W.) Thus with e=5 all forms have rank three. Two independent volume supports must intersect in a plane; their contractions already fill E* and lie in Λ² of the four-dimensional sum of supports. All cubic reads therefore factor through a four-space, where three independent forms require e=6, and two cannot read every triple on seven labels. This excludes e=5 at every d.

Now d>=4, e>=6, f>=2. If d=4 the affine hyperplane argument in the previous proof forces (1,4,6,3), the unique quotient obtained by killing the wedge of its three-dimensional direction and the full degree four. If d>=5 the only candidate has (1,5,6,2). If both basis volume forms have rank three and their support sum is four-dimensional, discard it as above. Otherwise the two support three-spaces share just one coordinate; their sum is five-dimensional and their sum as cubic forms has rank five (normal form x∧(y∧z+u∧v)). Thus any remaining candidate contains a rank-five form, which can be normalized to f=012+034.

## Exact replay for the last candidate

Here b is a second cubic form; replacing b by b+f does not change the bank. Enumerate the possible banks whose contraction spaces together have dimension <=6. Every one serves at most six labels. The replay searches subsets of the 31 nonzero directions in increasing order, dropping a candidate precisely when it fails a triple involving the newest direction and a previously selected one.

```js
const T=[], P=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  P.push([i,j]);for(let k=j+1;k<5;k++)T.push([i,j,k]);
}
const C=Array.from({length:1024},(_,g)=>Array.from({length:5},(_,i)=>{
  let r=0;
  T.forEach((t,k)=>{if((g>>k&1)&&t.includes(i)){
    const [a,b]=t.filter(x=>x!==i);
    r|=1<<P.findIndex(([x,y])=>x===a&&y===b);
  }});
  return r;
}));
function rank(A){
  const B=[];
  for(let v of A){
    while(v&&B[31-Math.clz32(v)])v^=B[31-Math.clz32(v)];
    if(v)B[31-Math.clz32(v)]=v;
  }
  return B.filter(Boolean).length;
}
function wedge(a,b,c){
  let r=0;
  T.forEach(([i,j,k],m)=>{
    let z=0;
    for(const [I,J,K] of [[i,j,k],[i,k,j],[j,i,k],[j,k,i],[k,i,j],[k,j,i]])
      z^=(a>>I&1)&(b>>J&1)&(c>>K&1);
    r|=z<<m;
  });
  return r;
}
const D=new Uint16Array(32768);
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)
  D[(a<<10)+(b<<5)+c]=wedge(a,b,c);
const parity=v=>{v^=v>>8;v^=v>>4;return 0x6996>>(v&15)&1;};
const f=33; // 012 + 034 in the order of T
let banks=0;
for(let b=1;b<1024;b++){
  if(b===f||b>(b^f)||rank(C[f].concat(C[b]))>6)continue;
  banks++;
  let best=0;
  function go(R,P){
    best=Math.max(best,R.length);
    for(let j=0;j<P.length && R.length+P.length-j>best;j++){
      const v=P[j];
      go([...R,v],P.slice(j+1).filter(w=>R.every(u=>{
        const z=D[(u<<10)+(v<<5)+w];
        return parity(z&f)||parity(z&b);
      })));
    }
  }
  go([],Array.from({length:31},(_,i)=>i+1));
  if(best!==6)throw Error('unexpected capacity');
}
if(banks!==31)throw Error('unexpected bank count');
```

The unique grade-one space in the optimum is four-dimensional and its sum-free capacity is eight. Thus nine labels need more space. The replay uses only binary exterior operations and does not infer anything about the arithmetic certificate.

## Filtered rigidity and the exact named census

Choose arbitrary lifts of a basis of J/J² in any optimal quotient. They are square-zero and generate. There are no quadratic leading relations since e=6. The single cubic relation is exactly its graded version, not just a leading term, because J^4=0; in adapted coordinates it is the product of the three H directions. Consequently the map from the explicit graded fourteen-dimensional algebra onto the filtered quotient is an isomorphism. Thus there is also exactly one unmarked filtered type.

Now fix that target algebra and count surjections from the named n-generator square-zero ring, for n=7 or 8, preserving every triple. The n linear parts are distinct points in the prescribed affine coset V\H, giving (8)_n=8! ordered choices. Each named generator can then receive any correction in J² of dimension nine, independently. These maps are all surjective since the seven or eight linear parts span V; the corrections do not change cubic marks and every element of J is square-zero. Two surjections have the same kernel exactly when postcomposed by a target automorphism.

The graded automorphism group preserves H and acts as AGL(3,2) on the affine coset, with order 8*168=1344. Every such automorphism lifts; the kernel of the graded action allows every one of four basis images to change arbitrarily by J², giving 2^36 choices. The defining relations remain valid because every element of J is square-zero and products of three basis images are unchanged by those corrections. Hence the number of distinct optimal named ideals is

    (8)! * 2^(9n) / (1344 * 2^36) = 30 * 2^(9(n-4)).

This gives 4,026,531,840 for seven labels and 2,061,584,302,080 for eight labels. These are kernel counts, not counts of unmarked algebras; compare [the different filtered census for just Paley's directed triangles](https://github.com/eliottcassidy2000/math/blob/a0a9e7464b0c04acd899eb9ad00f4150ac2c297e/research/paley-seven-filtered-rigidity-and-labelled-optimum-count.md).
