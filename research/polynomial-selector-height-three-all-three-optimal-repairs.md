# Exactly three sharp height-two repairs of the fixed integer frame

The [sharp repair bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b88f0af0580ab1bafe1f67301cccae6585b62308/research/polynomial-selector-height-three-sharp-all-prime-affine-repairs.md) admit a complete classification. For the specified eight-form integer frame there are **exactly three** unordered pairs of extra affine forms of coefficient height at most 2 that work at all finite places, up to independently reversing the signs of the two added forms:

| Added forms | Gradient nonzeros |
|---|---:|
| 1+2x₁+2x₂−2x₃−x₄; 1+x₁+2x₂−2x₃ | 7 |
| 2x₁−x₂−x₃−x₄; x₁+x₂−x₃ | 7 |
| 2x₁+x₂−x₃+x₄; x₁+x₂−x₃+2x₄ | 8 |

In particular a sharp repair can use **two homogeneous forms**, without introducing any translated hyperplane beyond the original auxiliary bank. The prime-field tests at 2,3,5,7 leave 4,212, 20, 6 and then 3 pairs; the all-prime gcd-of-minors test proves all three remaining pairs work, including over every finite extension. A repeated form, a form with zero gradient, or two proportional gradients cannot repair the original rank-two witnesses in characteristic 2. Thus excluding duplicate sign-normalized rows or zero gradients does not remove a repair. The classification is for this fixed starting frame, not up to replacing its original coordinates or auxiliaries.

Append after the definitions in the first replay of the linked note (before `const R2=points(2)`):

```js
const W=bank(2),P=[2,3,5,7],R=P.map(points),C=[0,0,0,0],out=[];
for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
 const F=[W[i],W[j]];
 let k=0;for(;k<P.length&&ok(F,R[k],P[k]);k++)C[k]++;
 if(k===P.length)out.push(F);
}
if(C.join()!=="4212,20,6,3"||JSON.stringify(out)!==JSON.stringify([[[1,2,2,-2,-1],[1,1,2,-2,0]],[[0,2,-1,-1,-1],[0,1,1,-1,0]],[[0,2,1,-1,1],[0,1,1,-1,2]]])||out.some(F=>!good(F)))throw Error("repair classification");
```
