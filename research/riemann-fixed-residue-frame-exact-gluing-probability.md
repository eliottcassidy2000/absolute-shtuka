# Exact gluing fractions for independent containment-compatible residue frames

[The fixed-frame criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md) separates residue alignment from the Smith lists. It also gives an exact counting problem: when a frame is sampled uniformly among invertible containment-compatible matrices in each input block, what fraction of choices admits lifts whose sum is the target? The layer tests in this question are **independent**. Each layer has an explicit two-rank recursion, even though the projected columns within a block need not be independent or uniform as vectors.

## Count one layer

At exponent t let L be the number of target rows below t and r the number at t. For one input block let d be its column count below t. Order its columns by exponent. Each column at level t is sampled uniformly from the allowed space of dimension L+r, excluding the span of the earlier columns of that block. This generates the uniform compatible frame: the number of choices for every future column depends only on its allowed space dimension and its ordinal, not on any earlier vectors. Assume each block has some compatible frame; otherwise there is no probability space.

At its j-th step in this layer (j starts at zero), track s, the rank of this block's projection to the r rows, and S, the joint rank including prior blocks in the layer. The earlier column span in this block has dimension d+j; the fiber over each point in its projection has size q^(d+j-s). There are three update weights:

| Projected point of next column | New (s,S) | Number of choices |
|:---|:---|:---|
| In this block's projected span | (s,S) | q^(L+s)−q^(d+j) |
| Else in the joint span | (s+1,S) | q^L(q^S−q^s) |
| Outside the joint span | (s+1,S+1) | q^L(q^r−q^S) |

The denominator at the step is q^(L+r)−q^(d+j). Start S=0 at a new layer, and reset s=0 for each new block. At the end of the layer retain exactly the values S such that S plus the count of all columns below t is at least L+r. The resulting retained fraction is the probability that this layer passes.

For independence, condition on **every** column of every block below t. The weight table is unchanged: at t all previous columns project to zero, and their ranks are already fixed by their counts. Thus the conditional probability of passing is constant, so multiplying across t gives the total. To count frames rather than compute probabilities, multiply by the total number of compatible frames. This total is obtained by multiplying q^v−q^j for each block, where v is that column's allowed target-space dimension and j is the number of earlier columns in that block.

## Checks and example

Enumerating rank-two frames over F2 and F3 for two blocks and exponents 0–2 matched all **168** nonempty exponent cases and **145,296** frame pairs in the original ledger's scope. With two (0,2) blocks and target (0,0), the formula gives q/(q+1): each low column picks a uniform projective line, and they must differ. Thus the fractions at q=2,3,5,7 are 2/3, 3/4, 5/6, 7/8. This does not supply preferred residue frames, or a Frobenius action.

```js
function pow(q,k){return BigInt(q)**BigInt(k);}
function count(q,c,A){
 let good=1n,total=1n;
 for(const t of [...new Set(c)].sort((a,b)=>a-b)){
  const L=c.filter(x=>x<t).length,r=c.filter(x=>x===t).length;
  let states=new Map([[0,1n]]),lower=0;
  for(const a of A){
   const d=a.filter(x=>x<t).length,n=a.filter(x=>x===t).length;lower+=d;
   let X=new Map([...states].map(([S,z])=>[S*(r+1),z])); const V=pow(q,L);
   for(let j=0;j<n;j++){
    const Y=new Map(),f=pow(q,d+j);
    for(const [k,w] of X){
     const S=Math.floor(k/(r+1)),s=k%(r+1);
     const w0=pow(q,s)*V-f,w1=(pow(q,S)-pow(q,s))*V,w2=(pow(q,r)-pow(q,S))*V;
     for(const [p,m] of [[k,w0],[k+1,w1],[k+r+2,w2]])if(m)Y.set(p,(Y.get(p)||0n)+m*w);
    }
    X=Y;
   }
   states=new Map();for(const [k,w] of X){const S=Math.floor(k/(r+1));states.set(S,(states.get(S)||0n)+w);}
  }
  let G=0n,T=0n;for(const [S,w] of states){T+=w;if(lower+S>=L+r)G+=w;}
  good*=G;total*=T;
 }
 return [good,total];
}
```

The [multiblock ordinary Smith interval](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f212c70f0b6525d94794aee3f9ee1c3cdd34a5e/research/hardy-identified-source-multiblock-smith-defect-interval.md) varies alignments to get all lengths; this count instead keeps the bases as marked data. The [capped direction tree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10e8f34157cd8345aaec547a1e9065ccce01a6fb/sources/riemann-project-zeros-rank-two-cap-tree-fibers.md) is a separate rank-two example of nested residue choices, and the [connected Smith bank composition](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/riemann-connected-smith-bank-crt-composition.md) is a distinct case where the marginal product needs a proof before drawing a global conclusion. Here the independence is within one residue characteristic only.
