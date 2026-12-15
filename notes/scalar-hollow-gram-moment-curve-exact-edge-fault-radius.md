# Exact edge-loss radius for a hollow Gram chart with moment-curve radical

When the radical's coordinate rows lie on a marked moment curve, the [edge-bank spanning test](https://github.com/eliottcassidy2000/absolute-shtuka/commit/69d6380cd9bbb1f10111999cecf51d944f3a0db1) has an exact fault margin. Let the radical dimension be r, and take n>r distinct marked scalars a_i in F_p, p odd, with rows v_i=(1,a_i,…,a_i^(r−1)). Start with all unordered edges. Then:

* The smallest edge deletion that destroys full control of the residual symmetric block has size **binom(n−r+1,2)**.
* The only deletions of that minimum size that destroy control are the edges of a complete graph on n−r+1 marked vertices. Each such loss removes exactly one control direction.
* The complete bank still controls each successive p-adic digit after any smaller set of unavailable edges. In the dual *read* problem on one digit, a budget of e errors and s erasures is correctable precisely when 2e+s<binom(n−r+1,2).

This is a calculation on marked scalar Gram fibers, not a claim about a Lean projective comparison.

## Minimum and equality

A linear functional on the residual block is a symmetric pairing B. Up to the unit factor 2 its read on edge ij is the value of the symmetric bivariate polynomial

    F(x,y)=(1,x,…,x^(r−1)) B (1,y,…,y^(r−1))^T

at (a_i,a_j). It has degree at most r−1 in each variable. Let z be the number of marked x-values at which F(x,y) is identically zero as a polynomial in y. Since F is nonzero, z≤r−1. Every zero row contributes a linear factor in x; symmetry supplies the same factor in y. Thus F=G(x)G(y)H(x,y), where G is the product of the z row roots and H has individual degree at most r−1−z.

On each of the remaining n−z rows, at most r−1−z of the other n−z−1 marked columns can annul H. Hence at least n−r of the off-diagonal entries in every such row are nonzero. Double counting gives at least (n−z)(n−r)/2 nonzero edges, minimized only when z=r−1. At equality H is a nonzero constant. Put the r−1 roots on the complement of any chosen n−r+1 vertices to attain this, giving exactly that complete graph as the support. All nonzero functionals supported on that minimum deletion graph are multiples of the same G(x)G(y), so its annihilator is one-dimensional. The resulting code also has exactly (p−1)·binom(n,r−1) minimum nonzero words. The read criterion is the standard distance test for an injective linear code; the actuation criterion is spanning after the specified edges are removed. For later digits it uses the same first-digit derivative as the original Schur-complement construction.

## The same theorem for every independent-row arc

The moment curve is only one realization. The conclusions above hold whenever **every r of the n radical rows are independent** (the usual linear arc or MDS condition). Indeed a nonzero B has at most r−1 zero rows, since any r independent rows span its whole input. For a nonzero row v_i^T B, its linear functional vanishes on at most r−1 marked rows in total, including all z kernel rows. The same row count gives (n−z)(n−r)/2 nonzero edges. Equality again requires z=r−1. Then B kills the hyperplane spanned by those independent rows; by symmetry it is a scalar times the square of the unique linear form vanishing on that hyperplane. Its edge support is the full clique on the other vertices and the annihilator is one-dimensional. This proof strips the coordinate formulas away: it is an incidence condition on the radical rows, not on the basis used to write them.

## The hollow squared-distance family

On all p vertices of F_p, p≥5, take s_uv=(u−v)². This symmetric hollow matrix has rank 3, by its factorization through 1,u,u² with invertible coefficient matrix. Its radical has basis the vectors of evaluations of 1,u,…,u^(p−4): field power sums show these vectors are orthogonal to u^j for j=0,1,2, and there are p−3 independent vectors. Thus the lost-edge distance is **6** for every p in this family, and its least rank-breaking deletions are precisely the four-vertex complete graphs. In particular any five edge failures can be absorbed when setting the full residual block.

There is also an exact small-bank table at p=5. Retain only some of the ten edges, and require a chosen minimum read distance D, or equivalently control after any D−1 of the retained edges disappear. Direct enumeration gives:

| D | fewest retained edges | number of minimum banks |
|---:|---:|---:|
|1|3|100|
|2|4|85|
|3|5|12|
|4|7|30|
|5|9|10|
|6|10|1|

In particular correcting one wrong read costs five edges, and correcting one wrong plus one erased read costs seven, not six. At distance four one can take all six edges between {0,1} and {2,3,4} plus edge {2,3}.

```js
const E=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const W=[];
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)if(a||b||c)
 W.push(E.reduce((z,[i,j],l)=>z+(((a+b*(i+j)+c*i*j)%5?1:0)<<l),0));
function pop(n){let z=0;while(n){n&=n-1;z++;}return z;}
const best=Array(7).fill(99), count=Array(7).fill(0);
for(let S=0;S<1024;S++){
 const d=Math.min(...W.map(w=>pop(w&S))), k=pop(S);
 for(let need=1;need<=d;need++){
  if(k<best[need]){best[need]=k;count[need]=1;}
  else if(k===best[need])count[need]++;
 }
}
if(String(best.slice(1))!=="3,4,5,7,9,10"||
   String(count.slice(1))!=="100,85,12,30,10,1")throw Error("bank table");
```
