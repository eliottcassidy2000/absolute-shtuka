# Exact sparse-grid approximation of inverse powers: occupancy is not enough

The [released homogenizer inverse](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M69435.lean#L94-L140) is a formal finite expression on the named Witt chart. The [full-ball inverse-power theorem](https://github.com/eliottcassidy2000/math/blob/35e20228ce81d05e1095a1a500b8cedc7b34d5c5/research/project11_principal_unit_inverse_exact_interpolation_degree_20261215.md) and [arbitrary sparse inverse of exponent one](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03a1006d6859915333ae6e3fdafc8f4b834b0f94/notes/sparse-unit-line-exact-inverse-polynomial-precision.md) suggested combining both extensions. This is a pointwise calculation on supplied marked centers, not evidence that the selected X-table is such a line.

Let S⊆Z_p have a p-ordering a_j, w_j=v_p(∏_{i<j}(a_j−a_i)), and u=p^t β with t≥1 and β an unramified unit. For positive k, set y_i=(1+u a_i)^(-1) and let h_(k−1) be the complete homogeneous symmetric polynomial. Then (1+u x)^(-k) on S has j-th normalized Newton coefficient of valuation exactly
```
  t j + w_j + v_p(h_(k−1)(y_0,…,y_j)).
```
For precision N the minimum degree is the largest j for which this expression is <N (indices stop at |S|−1 for finite S). The last term is zero in valuation for k=1, but it can bring an arbitrarily large improvement for a specified sparse grid when k>1.

**Proof.** Take the coefficient of Z^(k−1) in the j-th divided difference in x of (1+ux−Z)^(-1). That divided difference is (-u)^j times ∏(1+ua_i−Z)^(-1). This gives the displayed coefficient after normalization. The Newton basis divided by its j-th pivot product is integer-valued on S; its evaluation on the ordered nodes is lower triangular with diagonal one. Thus congruence on S forces congruence of all normalized coefficients that are read. Truncating all invisible terms attains the bound. For infinite S, the divided difference with an additional evaluation point is still visibly divisible by u^j, so the exact finite interpolation remainder vanishes modulo p^N once j≥ceil(N/t). No limiting exchange is needed.

## Same complete distance matrix, arbitrarily different precision

Use p=3, u=3, k=3 and S_z={0,3,z}, with z a 3-adic unit. All these *named* grids have the same pairwise distance valuations (0,0,1), and p-ordering weights (0,0,1). The best precision of a linear polynomial is nevertheless 4 at z=1 and 5 at z=2, and is unbounded among integer z≡2 mod 3.

To prove it, let a=1/10 and b=1/(1+3z). The relevant h_2(1,a,b) is b²+(1+a)b+(1+a+a²). Its reduction is b(b−1), and the derivative at b≡1 is a unit. There is a unique root b_*≡1 mod 3. Modulo 9 the value of h_2 is 6−3z; hence z_*=(b_*^(-1)−1)/3 lies in 2 mod 3. The other root is not in the b≡1 branch (or just use the difference-of-values factor b+b_*+1+a, a unit on that branch). Thus v_3(h_2)=v_3(b−b_*)=1+v_3(z−z_*). The best precision below degree two is exactly 4+v_3(z−z_*); z=2 gives 5 by direct reduction mod 27. Truncate z_* to any high depth and use the resulting integer z. The discriminant of the quadratic in b is −323/100, so it has no rational root and no such finite integer z makes the approximation exact.

This supplies a concrete relational obstruction: even all pairwise p-adic distances, not just center counts, fail to determine the degree budget for an inverse power. A divided-difference mark on the named triple does determine it. It is distinct from a fault code for the normalized span, which need not see this symmetric cancellation.

## Archive transfer

[Exact interpolation denominator bounds](https://github.com/eliottcassidy2000/abstract-structures/commit/25e6c53bd6af84baa67039d45f4d4cde140f1dfe) informed the separation of pivot from numerator. [Normalized trace versus marked multiplication](https://github.com/eliottcassidy2000/translations/commit/660fe32beb949e95b4a32e72568e50e3f8d9b490) motivates retaining the higher symmetric read rather than only the linear one. [Marked trace/multiplication gates](https://github.com/eliottcassidy2000/each-problem/commit/6bce0fe50739a5a14bd657fa8379d9a70a906f89). [Interpolation numeral index](https://github.com/eliottcassidy2000/numerology/commit/02f54644bcde184fc557a3437b9ab530e5226489) was a search cue only. Companion replay checks 480 modular runs on sparse grids plus the named ternary examples and successive root lifts.
