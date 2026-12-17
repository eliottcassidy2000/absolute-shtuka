# The exceptional first 2-adic disagreement has an exact iterate rank window

In the [marked difference theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/230cbdeb509f282a932839e877cf9bedd793cb44/research/project03-normalized-wild-jet-difference-smith.md), the exceptional case is two even strides with v₂(d−e)=1. One has v₂=1 and the other at least 2. Their named-map difference modulo 2, and all its operator powers in the common logarithmic basis, are independent of the remaining stride digits.

For a dyadic iterate power K=2^k, let Q=2^K. Through degree N the rank of the K-th power of the mod-2 difference is zero for N<Q, and

    rank = 1+floor((N−Q)/2)             for Q≤N≤Q².
    rank = 2+floor((N−Q)/2)             for N=Q²+1.

The first new pivot beyond the approximate-invariant prediction arrives at Q²+1, not Q². For K=1 this explains why rank becomes three at degree five. For K=4 the window reaches degree 256 and breaks first at 257. This is local characteristic-two rank data, not the full integer Smith list or cross-prime descent.

## The inverse substitution is additive

In f_d(Z)=(exp(dZ)−1)/d, the valuation of the degree-n coefficient at v₂(d)=1 is v₂(d^(n−1)/n!)=popcount(n)−1. Its residue is one exactly for dyadic n. If v₂(d)≥2 only degree one survives. Thus the discrepancy is B_f−I where f(Z)=Z+Z²+Z⁴+… and B_f is substitution. The inverse substitution is g(Z)=Z+Z², because f+f²=Z. The operator B_f−I equals B_g^(−1)(I−B_g); those factors commute and the first is invertible, so its powers have the ranks of the corresponding powers of B_g−I.

In characteristic two, taking power K=2^k gives B_g^K−I. Since g as an additive polynomial is 1+F for the squaring operator F, its K-fold iterate is Z+Z^(2^K), namely Z+Z^Q. This also gives an exact dyadic visibility clock: the K-th power first becomes nonzero at degree Q.

## The approximate invariant gives an exact rank count

For g_Q(Z)=Z+Z^Q put J=Z²+Z^(Q+1). Direct multiplication gives

    J(g_Q(Z))−J(Z) = Z^(Q²+1)+Z^(Q²+Q).

The monomials J^j and ZJ^j have distinct leading degrees 2j and 2j+1; those up to N form a triangular basis of the truncated space. Through degree Q² the first family is fixed. The second family is sent by the difference operator to Z^Q J^j. The nonzero outputs have distinct leading degrees Q+2j, giving the first formula. Through degree Q²+1 the only first-family vector with nonzero image is J itself, with odd leading degree Q²+1. Corrections in the second family would start at Q²+2, so the old independent even pivots survive and the new one adds exactly one. This is an exact instance of the [marked first-hit distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/65f0d4e690c5636a3d81344344c100712fecc94b/abstract-concepts/first-hit-shadow-and-microscopic-read-floor.md): preserving the approximate invariant through one truncation does not preserve its first visible failure at the next.

## Replay

Compares against direct binary elimination for all 279 cutoffs through the first new pivot at Q=2,4,16.

```js
function rank(Q,N){
 const mask=(1n<<BigInt(N+1))-1n,B=[];
 let r=0;
 for(let j=1;j<=N;j++){
  let v=0n;for(let s=j;s;s=(s-1)&j){let i=j+s*(Q-1);if(i<=N)v^=1n<<BigInt(i);}
  v&=mask;
  while(v){const a=(v&-v).toString(2).length-1;
    if(B[a])v^=B[a];else{B[a]=v;r++;break;}
  }
 }
 return r;
}
let checks=0;
for(const Q of [2,4,16])for(let N=1;N<=Q*Q+1;N++){
 const target=N<Q?0:1+Math.floor((N-Q)/2)+Number(N===Q*Q+1);
 if(rank(Q,N)!==target)throw Error([Q,N,target]);
 checks++;
}
if(checks!==279)throw Error(checks);
```
