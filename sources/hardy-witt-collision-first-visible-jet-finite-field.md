# Witt collision jets: the exact first-visible order over a finite field

This complements the [Vandermonde collision test](https://github.com/eliottcassidy2000/abstract-structures/blob/97dda723054e0bc6a9d8a2d95e930812b2aced25/abstract-concepts/witt-symmetric-reads-labelled-base-cover-and-collision.md) and the [minimal algebra-generator register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b02326f9b0d076621e50507314b57fa2dc1bf01d/sources/witt-collision-symmetric-jets-exact-generators.md). Here the question is different: if there is a nonzero named displacement, how long can the *whole* unordered polynomial fail to show it?

Let one block consist of s copies of b over F_q, q=p^f. Fix h≥1 and let the displacements δ_i(t) be power series with minimum t-order h. Let D_q(s) be the maximum first nonzero positive degree in
`prod_i (1+a_i u)-1`
for a nonzero vector a in F_q^s. Then the worst first-visible order of the perturbed unordered polynomial compared to (X−b)^s is **exactly h D_q(s)**, even with arbitrary higher terms in the displacements.

Indeed, if a_i is the t^h coefficient, the e_j coefficient of the block difference begins at order ≥jh and its coefficient there is e_j(a). The X−b powers carrying the different e_j are independent. This is the upper bound. Equality is attained with δ_i(t)=a_i t^h. For several distinct block centers, the first-visible order of the product is the minimum of the individual block orders: at the first potentially nonzero order, reduce the sum of block differences times the other base factors modulo (X−b)^s for each b. Those other factors are units there and the block difference has degree <s, so the first terms cannot cancel across blocks.

In the actual one-parameter truncated overlap F_q[t]/(t^N), the requirement δ_i^m=0, m=p^r, is exactly that each displacement start at order at least ceil(N/m). At a fixed minimum h with h<N and mh≥N, all nonzero displacements are detected iff N>h D_q(s). If N≤h D_q(s), an extremal straight line is a nonzero invisible displacement. This is a statement relative to the fixed central polynomial; it does not recover labels or compare two arbitrary moving packets.

## Computing the field clock

Write c_a for the nonzero slope multiplicities, and set v=min_{a:c_a>0} v_p(c_a). Frobenius pulls out p^v from the first-visible order. The residual multiplicities d_a=c_a/p^v are not all divisible by p. Their first-visible order is at most q−1: the power sums sum_a d_a a^j, j=1,...,q−1, cannot all vanish because the matrix is the Vandermonde on F_q^× with a nonzero column scaling. Newton identities imply that a nonzero jth power sum forces some nonzero e_i for i≤j, regardless of whether p divides j.

Thus, for every q, the remaining factor of the first-visible order can be computed from d_a mod q: changing d_a by q changes nothing below u^q. For the optimum under s slots it suffices to enumerate nonzero tuples 0≤d_a<q not all divisible by p. If the first-visible order of the tuple is j, it offers the order p^v j precisely at budgets s≥p^v sum_a d_a, with the remaining slots padded by zero. Sufficiency uses the exact tuple; necessity follows from reduction decreasing the budget. Over a prime field, first nonzero e_j and first nonzero power sum agree in the residual problem because 1,…,p−1 are units.

Consequences:

- F₂: D₂(s) is the largest power of 2 ≤ s. This is a first-hit version of the Pascal/Rule 90 stencil, not a count of its algebra generators.
- F₃: D₃(s) is the largest of 3^v and 2·3^v ≤s, equivalently the leading base-three digit times its place value.
- F₅: D₅(s) is the largest of 5^v, 2·5^v and 4·5^v ≤s. A residual order three cannot use just three slots: e₁=e₂=0 and e₃≠0 would split X³−c into three roots in F₅, impossible since cubing is bijective on F₅^× and the polynomial is separable. If it costs ≥4, the four nonzero elements already give order four at that budget. Thus three colliding slopes over F₅ may hide through order 2h−1, not 3h−1. Over F₂₅ the three cube roots of unity attain 3h. Over a field containing all roots of X^s−1, with multiplicities allowed in characteristic p, the maximum s is attained.
- More generally the maximum s is attainable over F_q **iff** the p-free part of s divides q−1. Indeed all s slots then must be nonzero and their leading polynomial must be X^s−c. Write s=p^v d with p∤d; over a perfect finite field this is a p^v-th power of X^d−c' and complete splitting requires the dth roots of unity. Conversely take c'=1. In particular, the least extension degree over F_q attaining the geometric order s is the multiplicative order of q modulo d (degree 1 if d=1). Over F₅ three coincident slopes need extension degree 2, whereas seven need degree 6. This is a different clock from the graded corner descent period.

## Small exact prime-field replay

A dash means the order is unavailable with at most p−1 slots, so it is dominated by the packet of all nonzero elements. These are residual slot costs before inflation by p^v.

| p | costs in order 1,…,p−1 | nonempty multisets checked |
|---|---|---:|
| 2 | 1 | 1 |
| 3 | 1,2 | 5 |
| 5 | 1,2,–,4 | 69 |
| 7 | 1,2,3,–,–,6 | 923 |
| 11 | 1,2,4,6,5,–,–,–,–,10 | 184755 |

For example over F₁₁, directions (1,3,4,5,9) give order five while (1,1,3,8,10,10) give order four. The order-four branch costs more than the order-five branch and never sets the worst-case clock. Verification:

```js
for (const p of [2,3,5,7,11]) {
  const budget = Array(p).fill(null);
  let count=0;
  function walk(k,lo,S) {
    if (k) {
      count++;
      const j=S.findIndex(x=>x!==0);
      if(j>0&&(budget[j]===null||k<budget[j])) budget[j]=k;
    }
    if(k===p-1) return;
    for(let a=lo;a<p;a++) {
      const T=S.slice(); let z=1;
      for(let j=1;j<p;j++) {z=z*a%p; T[j]=(T[j]+z)%p;}
      walk(k+1,a,T);
    }
  }
  walk(0,1,Array(p).fill(0));
  console.log(p,budget.slice(1),count);
}
```

Archive connections: the [Golay centroid moment](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/littlewood_ternary_golay_centroid_rank_one_second_moment_20261212.md) is an independent use of symmetric low-order marks. The [Berggren observer lag](https://github.com/eliottcassidy2000/math/blob/a9b1c7410825222bc9d22d3e474d0416e174132b/research/berggren-pythagorean-moore-observer-lag.md) similarly distinguishes hidden movement from a first visible report. Unlike the [graded corner extension clock](https://github.com/eliottcassidy2000/math/blob/0281ab6cffd0e5c451c53aa2e4b29258b819d91b/research/witt-quinary-graded-corner-base-change-spectrum.md), the new degree is governed by complete splitting of a binomial packet. No absolute comparison or Lean source assertion is made.
