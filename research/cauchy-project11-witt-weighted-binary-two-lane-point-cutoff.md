# Sharp weighted point cutoff for two binary Witt lanes

In [Shannon's packed depth-one point model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md), give the two source coordinates of F₄² weights u≤v, both positive integers, with target F₂². Require every target polynomial function to pull back below the strict cutoff. The exact cutoff is

    1 + min(3v, 2u+2v).

Packing wins when v<2u, separate traces win when v>2u, and they meet at v=2u. The lower bound allows arbitrary nonlinear set retractions, not just additive maps. At (1,2) the strict cutoff is 7, not the unweighted cutoff 4.

## Upper bound

Packing x+αy, α∉F₂, and decoding by cubic interpolation costs at most 3v. Independently, choose a degree-two trace functional F₄→F₂ that fixes F₂ and apply it separately to x and y. Target point indicators are products of affine functions of the two trace bits; their weighted degree is at most 2u+2v. Both constructions are retractions.

## Lower bound by restricted fibers

Work with the unique representatives reduced to degrees at most three in each variable. Reduction via x⁴=x and y⁴=y never increases the weighted degree. Suppose all four output-fiber indicators have weighted degree strictly less than both 3v and 2u+2v.

The coefficient of y³ is absent. On every slice of fixed x, the y³ coefficient of a function is the sum of its four values in F₄. Thus all fibers of the output restricted to a slice have even size. At x=0 the two target points (0,0),(0,1) must retain their different labels, so the slice splits exactly into these two size-two fibers. Likewise the slice x=1 splits into the two disjoint labels (1,0),(1,1).

Let A(x) be the vector of the y² coefficients of the four indicators at a fixed x. Each nonempty size-two fiber has nonzero y² coefficient: a nonzero indicator of degree at most two with two distinct zeros must have degree two. Consequently A(0) and A(1) each have exactly two nonzeros and their supports are disjoint. The weight bound excludes all terms x^i y² with i≥2, so the vector is affine, A(x)=(1−x)A(0)+xA(1). At either x outside F₂ both scalars are nonzero, hence all four coordinates of A(x) must be nonzero. Yet every fiber in that slice is even, so at most two can be nonempty. This contradiction proves the bound.

## Replay and old mechanisms

The following independently exhausts all 16 additive retractions: fixing the two target basis vectors leaves the two other binary basis images free in F₂². It checks all 136 ordered weight pairs 1≤u≤v≤16. The lower proof above is what covers nonlinear retractions.

```js
function scan(w1,w2){
 const mul=(a,b)=>{let r=(b&1)?a:0;if(b&2)r^=(a<<1)^((a&2)?7:0);return r;};
 const delta=Array.from({length:4},(_,a)=>{const s=mul(a,a);return [1^mul(s,a),s,a,1];});
 let best=Infinity,att=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  const poly=Array.from({length:4},()=>new Uint8Array(16));
  for(let x=0;x<4;x++)for(let y=0;y<4;y++){
   const t=(x&1)^((y&1)<<1)^((x&2)?a:0)^((y&2)?b:0);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)poly[t][4*i+j]^=mul(delta[x][i],delta[y][j]);
  }
  const degree=Math.max(...poly.flatMap(P=>Array.from(P,(c,k)=>c? w1*(k>>2)+w2*(k&3):0)));
  if(degree<best){best=degree;att=0;}if(degree===best)att++;
 }
 return [best+1,att];
}
for(let u=1;u<=16;u++)for(let v=u;v<=16;v++)
 if(scan(u,v)[0]!==1+Math.min(3*v,2*(u+v))) throw Error([u,v]);
```

The [mixed digit axes and hidden nilpotence](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/05-knowledge/results/mixed_one_two_digit_axes_hidden_nilpotence_and_rank_20261212.md) suggest naming the expensive coordinate instead of pooling its degree. The [four-vertex six-contact ledger](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/05-knowledge/results/chanpak_mahler_backward_port_20261205/six-contacts-four-vertex.md) motivates keeping named supports rather than just their two cardinalities: disjointness of the supports is what makes the affine read impossible. The [offline anchor packing comparison](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/research/gilbreath_local_rank_escape_and_offline_anchor_pareto_packing_20261214.md) gives the comparison between packing once and paying two separately weighted costs; its rank statistic does not transfer.

This is a finite weighted point retraction at depth one. It does not claim Frobenius equivariance, a higher-depth cutoff, or integral descent.
