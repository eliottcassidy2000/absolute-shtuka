# Sharp first degree for unequal tags on a marked conic

The [independent-tag dimension formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bce3adcf26e000e8857a8a853685687f64945f4f/sources/witt-conic-independent-cap-marks-finite-generators.md) and the [arbitrary-view equal-tag analysis](https://github.com/eliottcassidy2000/math/blob/853c071a84a79a6420f98a7f161a11ee8f7507fd/research/marked-conic-equal-tag-generators-arbitrary-number-of-views.md) yield a simple sharp support law. Sort the desired nonnegative tangent-weight orders (n_1\ge n_2\ge n_3\ge\cdots), padding with zeros when needed. The smallest plane degree of a nonzero form is

    ceil((n_1+n_2)/2) + [n_1,n_2 are odd and n_2=n_3].

Thus only the first three tags can affect the first supported degree, even though lower tags can affect the dimension and algebra. In particular the correction on an arithmetic ray of tags is parity-periodic and can occur only when its second and third highest slopes coincide and the top two slopes are odd.

**Proof.** Factor out the maximal conic power (Q^j). By the marked conic restriction and chord-lift argument, the smallest degree possible for this choice is

    f(j)=2j+ceil(Σ_i max(n_i−2j,0)/2).

Each of the first two terms bounds this below by ceil((n_1+n_2)/2). If (n_2) is even, choose (2j=n_2); the bound is attained. If (n_2) is odd and (n_3<n_2), choose (2j=n_2−1), again attaining it. If (n_2=n_3) is odd and (n_1) even, choose (2j=n_2+1). Since (n_1\ge n_2+1), this also attains the bound. In the remaining case, the sum (n_1+n_2) is even. For (2j\le n_2−1), the positive contribution of the third tag forces an extra degree. For (2j\ge n_2+1), the second padded term (2j) is already at least one greater than (n_2), so the same lower bound with one extra degree holds. Taking (2j=n_2+1) attains that bound (also when all three top tags are equal).

A complete intersection or a global Wick certificate is not being asserted. Only the marked conic model is used.

```js
for(let a=0;a<=20;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++)for(let d=0;d<=c;d++){
 const n=[a,b,c,d];
 const exact=Math.min(...Array.from({length:a+2},(_,j)=>
  2*j+Math.ceil(n.reduce((s,x)=>s+Math.max(x-2*j,0),0)/2)));
 if(exact!==Math.ceil((a+b)/2)+Number(a%2&&b%2&&b===c))throw Error(n);
}
```
