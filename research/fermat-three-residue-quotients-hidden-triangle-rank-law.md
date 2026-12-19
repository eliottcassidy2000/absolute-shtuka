# Three pairwise independent residue tests can have a hidden triangle

This extends the [two marked residue quotients](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0e123e91a57c846ae1ad6f27739915772cd5e78/research/euler-two-projected-reservoirs-joint-rank-law.md) and the [rank-one circuit example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c9545272e5b5bafea0eb8c77ce4ba7a8eae0246/research/cauchy-shared-source-fixed-residue-rank-law.md). It is an ordinary finite residue model, not Frobenius descent.

Let n independent uniform physical columns in V over F_q be projected into three quotients, and ask if each resulting bank spans. Let U_1,U_2,U_3 be the three dual row spaces in V*. Assume pairwise intersections zero. This makes each pair of entire projected matrices independent, not just each pair of Boolean success indicators. Write r_i=dim U_i and k=dim(U_3 intersect (U_1+U_2)). The complete three-rank law depends only on n,q,r_1,r_2,r_3,k under this hypothesis.

## Normal form and full law

Projection of the k-dimensional intersection into either of U_1 or U_2 is injective, since its kernel would lie in U_3 intersect the other space. Choose paired bases for those two images and their sums for the intersection inside U_3, and complete to bases of the three spaces. The remaining basis vectors of U_3 are independent modulo U_1+U_2. On the physical columns this gives the first k rows as A,B,A+B, with independent uniform k-by-n A,B; all remaining rows are independent private rows.

Condition on A,B and put s_1=rank A, s_2=rank B, s_3=rank(A+B). The additional ranks are conditionally independent, with distributions of uniform (r_i−k)-by-(n−s_i) matrices. Indeed quotient the row coordinate space F_q^n by the first k rows of each quotient, then project its private rows. Averaging this conditional law over A,B determines every joint rank pattern. There are no other invariants in the pairwise-disjoint three-space model. Without pairwise disjointness, this normal form is not claimed.

## Rank two: three explicitly different coupling experiments

Let r_i=2 and n≥2. For k=0 the failure rate of each bank is `f=(1+R)/q^(2n)`, where `R=(q+1)(q^n−1)` is the number of nonzero rank-one 2-by-n matrices. All three fail with probability f³.

For k=1 set `t=q^(−n), z=q^(1−n)`. The three marked rows are a,b,a+b. Each zero produces failure with certainty; each nonzero row is not extended to rank two with probability z. The three zero flags are pairwise independent with marginal t and triple intersection t², so
```
P(all fail) = f³ + t²(1−t)(1−z)³,   f=t+(1−t)z.
```

For k=2 let `U=q+1, W=(q^n−1)/(q−1)`. All three fail exactly for ranks of A,B,A+B at most one. Count the pair with both zero, the 2R pairs with one zero, and pairs with both rank one. If A=u v^T and B=u' v'^T are nonzero, their sum has rank at most one iff their left lines agree or their right lines agree: with independent pairs on both sides the rank is two. Given A, there are (q−1)(U+W−1) possibilities for B, counting the double match once. Thus
```
P(all fail) = [1+2R+R(q−1)(U+W−1)] / q^(4n).
```

For q=2,n=3 the k=2 numerator is 232 of 4096, while the k=0 probability is (22/64)^3; every one- and two-test report has exactly the same law in these models. For fixed n≥3 and q→∞, k=2 gives q^(1−2n) to leading order versus q^(3−3n) for independent tests, a factor q^(n−2). The leading term is agreement of the left line and not a pairwise rank correlation.

Direct determinant-minor enumeration for k=2 checked (q,n)=(2,2),(2,3),(2,4),(3,2),(3,3),(5,2), finding respective triple counts 64,232,856,513,3537,6625. For k=1 the zero-flag expansion is exact over every finite field.

The ordinary charge here is a dimension of a true three-way relation. Pair overlap ranks cannot see it. Calling the three quotients vertices of a triangle is apt only if the triangle stores the additive relation on k marked directions; three ordinary adjacency labels are insufficient.
