# Mordell norm: exact loss strata and what clearing a shift costs

This continues the [symbolic norm](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf9f1cf7ef1183d207d53abd0cd78c240b6fc8f1/sources/mordell-symbolic-norm-ramification-and-fixed-denominator-bank.md) and [rational height shift choice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b225f3a48b033c46c7b35fe5c8fa9dae9b7dbb1/sources/mordell-denominator-rational-height-shift-budget.md). The original [Lean denominator argument](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62953.lean#L120-L224) takes one shift before showing divisibility of a candidate denominator. This note supplies exact algebraic tests to choose that single shift, and transfers the rational coefficient saving to the height of the displayed norm coefficient pair. It does not identify or replace the later global height argument, rebuild Lean, or construct an absolute shtuka.

## 1. Read the lost degree as nullity, including nonreduced branch divisors

Work with the standard characteristic-zero symbolic norm and suppose its coefficient field is Q (the matrix part applies over any field with the given data). Write F(T,t)=G(T,t)/D(t) with G in Q[T,t], D in Q[t], d=deg D and no polynomial factor of D dividing every coefficient of G. Scale D to monic for this step. In the d-dimensional quotient algebra A=Q[t]/(D), form the d-by-d matrix L(T) of multiplication by G(T,t), in the power basis.

For any scalar lambda, let C=gcd(D,G(lambda,t)) after extending scalars if necessary and write D=C D1, G=C G1. Then L(lambda) kills the class of f iff D1 divides f: just cancel C and use gcd(D1,G1)=1. The kernel is isomorphic to the vector space of residues modulo C, by multiplication by D1. Thus
```
lost denominator degree = deg C = nullity L(lambda).
```
No squarefree reduction of D is allowed here: it would throw away multiplicity. The proof also covers G(lambda,t)=0. Matrix degree in T is at most N (the norm degree), irrespective of how specialization changes the degree in t.

For any loss threshold 1≤k≤d, let B_k(T) be the monic gcd of the minors of order d−k+1 of L(T), omitting zero minors. It is nonzero: at a generic shift multiplication by G is invertible, since every branch factor is avoided generically. Standard rank tests followed by Bézout in Q[T] show that the roots of B_k are exactly the shifts whose lost degree is at least k. Replacing B_k by its squarefree part preserves that exact set. It has degree at most N(d−k+1). For k=1 the determinant is the usual norm/resultant of G against D; for larger k the smaller minors ignore harmless low-degree cancellations. In the Lean denominator step with g≥2, k=2g−2 is the threshold for a reduced denominator of degree at most 2N when d=2g−2+2N.

Choose the primitive integral multiple of B_k and write L_k for its nonzero leading coefficient. A reduced rational root a/b must have b dividing L_k (apply the equation modulo b after multiplying by b to the degree of the polynomial). Thus **the first b≥1 not dividing |L_k| gives the certified shift 1/b**, avoiding every loss of size k or larger. This combines with the Farey bound: take whichever certified candidate bound is smaller. It does not need the branch values to split over Q, or their individual residues to be enumerated. It does require a Q-model of the symbolic norm. For a constant eliminant the bad set is empty and shift 0 is allowed.

For a small algebra replay, set D=t²(t−1) and G=D T³+(t−1)(T−1/2)+t²(T−1/3). At T=1/2 the loss is two, at T=1/3 it is one, elsewhere it is zero. Thus the primitive squarefree B_1=(2T−1)(3T−1), whereas B_2=2T−1. The first denominator not dividing its leading coefficient is 3, so 1/3 is certified for threshold two even though it is not safe if the entire denominator is required. This is a quotient-algebra example, not asserted to be the symbolic norm of that curve.

## 2. Homogenize once; do not charge b twice

Use integral coefficient polynomials G_i,D after common scaling, with G_N=D. Let H be their joint coefficient sup norm, and take primitive (a,b), b>0, 0≤a≤b. An integral representative of the scalar norm F(a/b,t) is the numerator/denominator pair
```
P_ab = sum_i G_i a^i b^(N−i),     Q_ab = b^N D.
```
Its projective logarithmic coefficient height (divide the integer coefficient vector by its common content, including the coefficients of both polynomials) is at most
```
log H + N log b + log(N+1).
```
This is coefficientwise, with no dependence on the number of t coefficients. It compares with the elementary bound log H + N log max(1,l) + log(N+1) for integer shift l≥0. Farey selection therefore replaces the **shift contribution to this particular height** from N log K+O(N) to (N/2) log(K+1)+O(N), not a claim that the overall bound in the theorem drops by this amount. For full-denominator-safe shifts this pair already has no common positive-degree factor. For partial survival the estimate is for the displayed pair; reducing polynomial factors is a separate height operation.

There is also a useful exact local check. If p divides b and D has at least one coefficient a p-adic unit, then P_ab ≡ a^N D mod p, so P_ab is primitive at p. In the representative (G(a/b,t),D), the p-adic coefficient sup norm is exactly p^(N v_p(b)). Thus clearing b is not a harmless step in an affine norm, but it is already priced once in the projective height above. One cannot add a second N log b charge merely for writing b∂s+a, nor erase the genuine local denominator. Nonprimitive D primes require separate accounting.

Mechanism links: [one height](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/shared-height), [ramified precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/ramified-frobenius), and [overlap before reduction](https://github.com/eliottcassidy2000/math/commit/81291d93b96f67da9c1a5de15e47919a8fa4e5e3).