# At least two of the six conic prisms are rigid

Fix two disjoint triples on a smooth parametrized conic over an odd prime field. Put the triangle edges in the fixed bank, and complete it with a perfect matching between the triples. The adjustable edges are the complementary six-cycle. By the [conic rigidity dictionary](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e40b21987cbc94998a7e79e16e4f772c7aed3349/sources/scalar-conic-smith-edge-control-complement-rigidity.md), the adjustable cycle fails precisely when one projective involution pairs the three matching edges. There are six possible matchings. **At most four fail**, and the exact worst case, under coordinates sending the first triple to (∞,0,1), is the second triple **{−1,1/2,2}**. Thus there are always at least two minimum perimeter control banks, sharpening [the existence result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/564e377d0e7ec2cdc9793a40b34eecfbbac56360/notes/scalar-conic-gram-perimeter-control-prism-complement.md).

Here projective normalization is only used to test the involution. For an original affine chart, the rigidity result follows by applying the projectively invariant test back to its original parameters.

## Proof and exact extremal count

In normal coordinates, label the matched parameters from the other triple as x,y,z in the order matched to ∞,0,1. All are finite and outside {0,1}. The involution carrying ∞ to x and 0 to y must have matrix
```
[x  −xy]
[1   −x]
```
up to scale; its determinant is x(y−x)≠0. The third pair passes exactly when (1−x)z=x(1−y). For a fixed x there are two possible orderings of y,z. Subtracting their two equations gives (1−2x)(z−y)=0. Therefore both can fail only when x=1/2, and then exactly when y+z=1. The other two choices for x allow at most one failure each, so the total is at most four.

To have four, write the second triple as {1/2,y,1−y}. When assigning ∞ to y, the two possible equations for failure reduce respectively to (2y−1)(y−2)=0 or (2y−1)(y+1)=0. Since y≠1/2, this means the unordered remaining pair is {−1,2}. Conversely this triple gives two failures at x=1/2 and one each at x=−1 and x=2. These three points are distinct at every odd prime admitting disjoint projective triples (p≥5).

Each projective first triple has exactly one extremal second triple. Reordering ∞,0,1 does not change that set: the transformations x↦1−x and x↦1/x generate their permutations and preserve {−1,1/2,2}. Extremality is symmetric between the two triples, by inverting each matching involution. Thus the number of unordered extremal triple pairs projectively is binom(p+1,3)/2. The projective line action is transitive, so a fraction 6/(p+1) of those pairs use infinity. In the affine chart the count is
```
p(p−1)(p−5)/12.
```
This counts marked pairs of triples, not isomorphism classes. For p=7,11,13 the affine counts are 7,55,104.

## Affine replay

```js
function prismCounts(p){
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],hist=Array(7).fill(0),ex=[];
const comb=[];for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let k=j+1;k<p;k++)comb.push([i,j,k]);
for(let i=0;i<comb.length;i++)for(let j=i+1;j<comb.length;j++){const A=comb[i],B=comb[j];if(A.some(c=>B.includes(c)))continue;const bad=[];
for(const z of perms){const S=A.map((a,i)=>a+B[z[i]]),T=A.map((a,i)=>a*B[z[i]]);if(((S[1]-S[0])*(T[2]-T[0])-(S[2]-S[0])*(T[1]-T[0]))%p===0)bad.push(z.join(""));}
hist[bad.length]++;if(!ex[bad.length])ex[bad.length]=[A,B,bad];
}
return [hist,ex];}
for(const p of [7,11,13,17,19,23]){
 const [h]=prismCounts(p);
 if(h[4]!==p*(p-1)*(p-5)/12||h[5]||h[6])throw Error(JSON.stringify([p,h]));
}
```
