# Sharp tower distortion for independent cosets, in every composite degree

The [cycle carrier for arbitrary intermediate degrees](https://github.com/eliottcassidy2000/absolute-shtuka/blob/53ecb4b1c2015beb6d28041a6b06b1ebe3cff70a/notes/frobenius-cycle-tower-quantile-exact-all-intermediate-degrees.md) and the [sharp quadratic line construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6b95231567ea7c352814f6761874d3d82533a39/notes/frobenius-quadratic-stage-sharp-line-threshold-inflation.md) give different obstructions. Here is the sharp factor for all intermediate degrees whenever each individual coset consists of independent lines.

Take n=qs distinct lines partitioned into q cosets of s independent lines, q,s>=2. Compress each coset before taking the downstream quantile. The last nonzero threshold can inflate by at most **q-(q-1)/s**, attained by a genuine cyclic Frobenius orbit with q(s-1)+1 ambient dimensions in every characteristic.

## Bound

In one independent coset the quantile is its span U through threshold 1/s and zero above. Indeed a query can contain no more coset lines than its dimension, and the span attains equality. Thus each coset contributes its span with weight 1/(qs) to the staged profile.

Fix a positive-rank query Y, of dimension y; let a be the number of spans meeting it nontrivially, and J the sum of their intersection ranks. Ignore J=0. Joining these a spans to Y adds at most as-J dimensions and makes at least as original lines available. The ratio of staged density at Y to the greatest direct density is therefore at most
```
 J(y+as-J)/(as y) = u+(1-u)c,  c=J/y, u=J/(as).
```
If c<=1, this is at most 1. Otherwise c<=a and u>=c/(as), so it is at most c-c(c-1)/(as). This function is increasing up to a when s>=2, hence the result is at most a-(a-1)/s <= q-(q-1)/s.

## Equality carrier

In an n-dimensional Frobenius-permuted basis E indexed by Z/n, group the indices modulo q. Quotient by the relations identifying all q coset sums, and call their common nonzero image z. These relations are stable under coefficient Frobenius, so the construction gives a genuine orbit over F_(p^n) with intermediate field F_(p^q). The coset spans consist of the common line Z=span(z) and q independent private spaces modulo Z. Each coset's s marked lines are still independent; their sum vector equals z and no proper subset spans z.

The direct flag is the whole rank-R space W through 1/R, then zero, where R=q(s-1)+1. To check this, a subset of k marks containing d full cosets has rank k-max(0,d-1): the only relations are among the sums of full cosets. If d>0, k>=ds gives k(q-1)>=qs(d-1); this is exactly the inequality that its density is at most 1/R. If d=0, its density is 1/(qs)<=1/R. The whole space attains equality. Below 1/R it remains greatest because no query exceeds density 1/R.

The staged flag stays W through 1/(qs), then Z through 1/s, and then zero. Indeed the projected portions of Y∩U_i are independent modulo Z, giving a total rank at most dim(Y)+(q-1)dim(Y∩Z), with equality at W, Z and zero. The staged query Z is supported in every compressed span, yet intersects none of the original lines. The ratio of ending thresholds is R/s=q-(q-1)/s, as claimed.

For degree 12 with cosets of size 3, the direct flag ends at 1/9 and the staged flag holds the false line through 1/3, a factor of three. For fixed intermediate degree s>=2 the factor grows linearly in the number of cosets. The independence assumption concerns the original lines within each coset; neither the bound nor this calculation establishes a bound for arbitrary higher-rank charts. No cross-prime gluing is involved.

## Small combinatorial replay

Checks the direct density inequality for every marked subset in the cases (q,s)=(2,2),(2,3),(3,2),(3,3),(4,3). The rank test works in every characteristic.
```js
for(const [q,s] of [[2,2],[2,3],[3,2],[3,3],[4,3]]){
  const R=q*(s-1)+1, N=q*s, mask=(1<<s)-1;
  for(let M=1; M<(1<<N);M++){
    let k=0,d=0;
    for(let i=0;i<N;i++)k+=(M>>i)&1;
    for(let i=0;i<q;i++) if(((M>>(i*s))&mask)===mask)d++;
    const rank=k-Math.max(0,d-1);
    if(k*R>N*rank || (M===(1<<N)-1&&rank!==R))throw Error([q,s,M]);
  }
}
```
