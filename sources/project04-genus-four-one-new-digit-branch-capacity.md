# Genus four: one new Picard digit is affine line search

Let the residue direction already be known and off the canonical image. In genus four, with one unknown further digit over a field of size q, the hidden digit is a point of A³(F_q). Every informative canonical-pencil query is an affine-line membership test. Two particular independent parallel classes of affine lines are geometrically available for q>7 by the valid-pencil basis in the [higher-genus jet proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78020b7b9ad92fdf84592b88f086c8d7d07f1d46/sources/project04-higher-genus-pencil-jets-fixed-versus-adaptive.md).

For q>7 the deterministic worst-case costs satisfy:
```
adaptive: q² + floor(q/2) ≤ cost ≤ q² + q − 2
fixed:    2q² − 2q + 2 ≤ cost ≤ 2q² − q − 1.
```
For q=13 the brackets are 175–180 and 314–324, respectively. The lower bounds allow *all* affine lines, not just those whose special-fiber pencil is basepoint-free. Consequently missing pencil directions cannot invalidate them. In the unrestricted finite line model the adaptive bounds coincide for q=2,3,4, giving 4, 10, 18 respectively; this small-field statement does not assert geometric availability of both classes. At q=2 the fixed cost is 5.

## Adaptive lower bound: charge the yes-branch before following the no-branch

The residue-zero pencils give two independent affine linear equations on the three coordinates of the new digit, so a nonconstant response is exactly membership in one line. On the all-no traversal, write s_i for the number of remaining points on the ith tested line. On a yes, distinct later lines meet that first line in at most one point, and retesting it tells nothing. Finding the target among s_i points on this branch takes at least s_i−1 further tests. If D is the worst-case budget, therefore s_i≤min(q,D−i+1). A no-traversal can stop when at most one point remains (including zero if the last no was impossible); it cannot leave two. Consequently
```
q³ ≤ 1 + Σ_{i=1}^D min(q,D−i+1)
   = 1 + qD − q(q−1)/2     (D≥q).
```
The weaker raw volume count already forces D≥q, including when q=2. Taking the ceiling gives the stated lower bound. In particular the last q−1 calls may not all remove q possibilities. The upper bound first tests all but one possibility of the first two coordinates, then uses the anchored second pencil to find the remaining coordinate in at most q−1 extra queries.

## Fixed banks

At most one point can have the zero membership word. At most M points can have weight one in a bank of M queries. The total membership weight is Mq, and hence Mq≥2(q³−1)−M, yielding the stated lower bound (for q=2 it gives 5). For the upper bound choose coordinates (x,y,z) so the two available families fix (x,y) and (x,z), respectively. They form two crossing parallel classes in each slice x=constant. Omit one line in the first family in every slice; in one distinguished slice omit one line in the other family too. A point that retains both labels is identified by their intersection. A point with only one label is the unique point on that line whose competing label was removed. Only the intersection of the two omitted lines in the distinguished slice has no labels. Thus the bank of 2q²−q−1 separates all points.

## Archive draws and boundary

The [adaptive pivot atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/adaptive-pivot-charging) motivates charging the actual unresolved branch instead of charging every touched cell. The [collision-free projection gate](https://github.com/eliottcassidy2000/math/commit/38ebfca05ccd78232aaf76b3d646a86bcdf5fc16) points to checking collisions after projection, here the fixed bank's singleton labels. The [tight-line packing audit](https://github.com/eliottcassidy2000/math/commit/32a7f2e85acf72816ee61258ca9d1ce9cdc76679) suggests separating packing capacity from the availability of a geometric witness; the tail capacity bound need not be attained. The [structured adversarial cluster search](https://github.com/eliottcassidy2000/math/commit/a16fe190b718814f7addc53e159756f99762a837) motivates retaining a true worst-case transcript instead of sampling typical targets. None of their tournament or runner conclusions is used. This is one additional digit with known residue, not a lower bound multiplied by the number of digits and not a global shtuka comparison.

### Small unrestricted check (Node.js)

```js

// Exhaustively check the unrestricted affine line model over F2.
const masks=[];
for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)masks.push((1<<a)|(1<<b));
const memo=new Map;
function cost(S){
 if(!(S&(S-1)))return 0;
 if(memo.has(S))return memo.get(S);
 let n=8;
 for(let M of masks){let A=M&S,B=S^A;if(A&&B)n=Math.min(n,1+Math.max(cost(A),cost(B)))}
 memo.set(S,n);return n;
}
if(cost(255)!==4)throw Error('adaptive');
function fixed(k,start=0,C=[]){
 if(!k)return new Set(Array.from({length:8},(_,i)=>C.map(m=>m>>i&1).join(''))).size===8;
 for(let j=start;j<=masks.length-k;j++)if(fixed(k-1,j+1,[...C,masks[j]]))return true;
 return false;
}
if(fixed(4)||!fixed(5))throw Error('fixed');
for(const q of [3,4,5,7,13,101]){
 const D=q*q+Math.floor(q/2);
 const budget=d=>1+Array.from({length:d},(_,j)=>Math.min(q,j+1)).reduce((a,b)=>a+b,0);
 if(budget(D-1)>=q**3||budget(D)<q**3)throw Error('packing formula');
}

```
