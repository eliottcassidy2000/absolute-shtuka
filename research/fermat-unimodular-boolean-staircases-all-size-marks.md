# A unimodular Boolean staircase for all-prime named faces

**Scope: proved, one-sided integral coordinate marks.** Given distinct Boolean labels V for the original axes and a maximum marked face size k, there is one integer idempotent on those axes preserving every named face of size ≤k by a literal unit minor. Its rank is bounded by the number of squarefree monomials of degree at most floor(log₂ k). The idempotent need not have height one. This is a model for keeping named all-prime observations, not an absolute-shtuka comparison theorem or a two-sided result.

## The staircase and its unit pivots

Fix an order of d Boolean coordinates. Split V at the last bit; let U be the union of the projected halves and I their intersection. Use the family of monomials
```
S(V) = S(U) ∪ x_d S(I).
```
The empty point set has empty family; in zero coordinates, the single point has family {1}. This recursion is the classical Boolean lexicographic standard-monomial / order-shattering construction (see [Standard Complexes of Matroids and Lattice Paths](https://link.springer.com/article/10.1007/s10013-021-00546-z), which traces the order-shattering recursion to Anstee–Rónyai–Sali). The application here uses its **integer unit pivots** plus its inclusion monotonicity, rather than only a rank test in each characteristic. Compare [Gauss's Boolean moment lift](https://github.com/eliottcassidy2000/math/blob/72b1013a068e43e8f14d90820b1e7ac61a8c2465/research/gauss-coordinate-hypergraph-boolean-moment-lift.md), which gives all-prime primitivity by a fieldwise support argument.

On V, keep one evaluation row per u in U, and for each i in I replace the duplicate row by its upper lift minus its lower lift. The resulting evaluation matrix is block triangular: its diagonal blocks are the matrices of S(U) on U and S(I) on I. By induction both determinants are ±1, so the original square evaluation matrix is unimodular. This produces one actual minor, not just a gcd of minors.

If A⊆V then both of its projected sets are contained in the corresponding sets for V. By induction S(A)⊆S(V). The selected families are downsets in variable supports (removing x_d uses S(I)⊆S(U)). Each selected support is shattered by V: in the second branch every projected pattern in I has both lifts, and in the first branch projection preserves shattering. Finally the maximum degree in S(V) is ≤floor(log₂ |V|): |U|≤|V| and 2|I|≤|V|. Now retain just the rows indexed by S(V) of degree ≤floor(log₂ k). On every face A of size ≤k this bank contains S(A) and hence its actual unit determinant. Rank is the number of retained rows, at most the number of shattered coordinate sets up to that degree and at most the usual binomial bound. Degree cannot be reduced universally, since a full m-cube of 2^m points has fewer than 2^m squarefree reads below degree m.

## One idempotent, no auxiliary axes

Use the transpose of the full unimodular evaluation matrix as a read on the old axis module: its columns evaluate each label. Delete the unwanted rows, giving a map D onto the retained coordinate module. A section J is obtained by zero-filling the deleted coordinates and applying the integral inverse of the full matrix. Then DJ=1 and P=JD is an integer idempotent on the original axes. Face vectors remain primitive in its target: J and D are mutually inverse between the retained free module and the split image of P, and the retained evaluation has a unit minor on each named face. One label representative per color suffices when original labels repeat, provided no named face repeats a label.

For example 000,011,101,110 make the full naive affine matrix (1,x,y,z) have determinant of magnitude 2, though every triple has a unit minor. The canonical bank for an order projecting first to the first two coordinates keeps {1,x,y,xy}, and the rank-three cutoff {1,x,y} is the actual split chart for the named triples. This is why a fixed larger unmarked matrix is not the same as the truncated unit-pivot chart.

## At the exact power-of-two threshold

[The box-versus-flat classification](https://github.com/eliottcassidy2000/math/blob/6392bbb2d2064bcb3aba9bb3c5c4613342a662c0/research/boolean-moment-threshold-box-versus-flat-smith.md) distinguishes degree m−1 marks on 2^m labels. Here is a direct unit-minor selection for the non-affine case. If no set of m coordinates is shattered, the staircase already has no degree-m monomial. Otherwise these m coordinates give every pattern exactly once, and all other coordinates are Boolean functions of them. If the set is not an affine subspace over F₂, one such f is non-affine. Some pivot coordinate i has a nonconstant binary derivative of f, since constant derivatives in all directions characterize affine functions. In the recursion, first discard every coordinate except f and the pivots; each discard is injective, so the intersection branch is empty. Then split at i. The projected intersection size counts edges of the i-direction on which f agrees at both ends. Its size is strictly between 0 and 2^(m−1). The projected union has size strictly below 2^m. The degree bound on the two smaller sets, including the extra factor x_i on I, is now ≤m−1. The unimodular evaluation therefore gives a literal unit minor using only degrees ≤m−1. This order may depend on the face; no global threshold truncation is asserted for all faces at that equality.

## Exact replay

On all 65,535 nonempty subsets of the four-bit cube I evaluated the recursive staircase and checked its square determinant by fraction-free elimination (absolute value always 1). The induction proves the unbounded result; finite counts are a cross-check.

```js
function S(V,d){
 if (!V.length) return []; if (!d) return [0];
 const b=1<<(d-1), lo=new Set(V.filter(x=>!(x&b))),
       hi=V.filter(x=>x&b).map(x=>x^b);
 return [...S([...new Set([...lo,...hi])],d-1),
         ...S(hi.filter(x=>lo.has(x)),d-1).map(x=>x|b)];
}
function det(V,M){
 const a=V.map(v=>M.map(m=>BigInt((v&m)===m)));
 let prev=1n,sign=1n;
 for(let k=0;k<a.length-1;k++){
   let i=k; while(i<a.length&&!a[i][k])i++;
   if(i===a.length)return 0n;
   if(i!==k){[a[i],a[k]]=[a[k],a[i]];sign=-sign;}
   for(let j=k+1;j<a.length;j++)for(let l=k+1;l<a.length;l++)
      a[j][l]=(a[j][l]*a[k][k]-a[j][k]*a[k][l])/prev;
   prev=a[k][k];
 }
 return sign*a.at(-1).at(-1);
}
for(let mask=1;mask<1<<16;mask++){
 const V=Array.from({length:16},(_,i)=>i).filter(i=>mask>>i&1);
 const g=det(V,S(V,4)); if(g!==1n&&g!==-1n)throw Error(mask);
}
```
