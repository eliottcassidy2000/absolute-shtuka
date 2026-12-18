# Two independent phases in the physically merged triangle bank

For odd p and N=|F_p^r|>=81, the second generalized erasure weight in the [projectively merged bank](https://github.com/eliottcassidy2000/abstract-structures/blob/4b483010981b79a1367ab7935a6a0e182acb2fc1/abstract-concepts/witt-odd-prime-triangle-projective-bank-distance.md) is exactly
```
3N−6   if p>=5,
3N−10  if p=3.
```
Equality requires the span of two named point changes, up to linear gauge. For p>=5 every distinct nonzero pair attains it, **including doubling pairs**. For p=3 every nonantipodal pair attains it, and antipodes cost two additional erasures. This differs from the [ordered bank](split-witt-odd-prime-triangle-second-erasure-weight.md), in which a doubling pair is never extremal.

## Sparse joint reduction

If the proposed union size is at most 3N−6 (or the smaller ternary threshold), each member's ordered report weight is at most 6N−12 at p>=5. At p=3 use ordered weight 2D+2K with D the merged weight and K the number of failing merged antipodal classes, giving at most 7N−21. In both cases it is less than 7N, so the majority lemma applies because 7/N<1/6. It returns a sparse representative with fewer than 9 nonzero places since 7/(1−14/N)<9. The exactly-once lower bound 3hN−6h² for 3<=h<=8 exceeds 7N (check the endpoints by concavity, N>=81). Thus every representative has support at most two. The additivity and two-point union argument in the ordered weight proof applies unchanged: any gauge discrepancy would be a nonzero linear function supported on at most six points. This reduces every minimizing plane to its two point registers.

## Which overlaps survive merging?

A generic nonzero pair occurs together in six ordered rows: two input-input rows and four input-output rows. These pair off by input exchange, leaving three physical classes. At p>=5 a doubling pair coalesces two of the ordered rows into one diagonal, leaving five ordered rows, exactly one diagonal. After input exchange the number of physical classes is still three. Thus the merging removes the ordered bank's doubling penalty.

At p=3 a doubling pair is antipodal. Its four ordered rows merge to one class, since its two diagonals and antipodal input row are proportional. A nonantipodal pair still has the three generic physical classes. The single-point distances are (3N−3)/2 and (3N−7)/2 respectively, so subtracting the largest common support, three, from twice each individual distance proves the formulas.

These are ordered-versus-physical fault comparisons in one characteristic. No descent across distinct arithmetic primes is implied.
