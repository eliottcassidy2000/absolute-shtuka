# How many wild order digits can an integral matrix hide?

This isolates the *exact order mark after a lift*, rather than supplying a lift. It complements the [trace-lift tolerance](https://github.com/eliottcassidy2000/math/blob/fcde00632351897d68482586de61f1e986893c3b/research/absolute_shtuka_ramified_finite_to_exact_commutator_via_different_20261215.md) and the subsequent correction for a whole wild finite group's multiplication table.

Let L be a finite extension of Q_p with uniformizer π and v_L(p)=e. If an integral invertible matrix A of exact finite order reduces to the identity at depth k≥1, its order is a power of p. If its order is p^j>1, then
```
k ≤ e/[p^(j−1)(p−1)].
```
In fact the bound is sharp for every given L and j for which the right side permits a positive integer k. The smallest possible matrix rank with **determinant one** at any such depth is
```
d,      if Norm_(E/L)(ζ)=1,
d + 1,  otherwise,
where E=L(ζ), d=[E:L], and ζ is primitive of order p^j.
```

**Necessary depth.** Every eigenvalue λ of A has (λ−1)/π^k integral: it is an eigenvalue of the integral matrix (A−I)/π^k. Finite order makes A diagonalizable in characteristic zero. A nontrivial prime-to-p part of any eigenvalue would survive reduction, since prime-to-p roots of unity reduce injectively. Some eigenvalue must be primitive of order p^j. Its distance from 1 has valuation e/φ(p^j): the product of (1−ζ^a) over units a mod p^j is p, and each factor has the same valuation since the quotient by 1−ζ is a unit. This proves the threshold.

**Sharpness and rank.** Multiplication by ζ on the free O_L-module O_E is an integral matrix of rank d and determinant Norm(ζ). Its difference from the identity carries O_E into π^k O_E at exactly the allowed depths. Any rank-d carrier of this order has a primitive eigenvalue, so its entire characteristic polynomial is the minimal polynomial of a primitive root. All such roots are ζ^a with a prime to p; their field norms are powers of Norm(ζ), and hence are either all trivial or all nontrivial. Consequently if the norm is nontrivial rank d is impossible in SL. In rank d+1 append the scalar Norm(ζ)^−1; it is itself 1 mod π^k because it is the inverse of the determinant of the first carrier. This gives the target and proves minimality.

## Consequences for a lifted bank

- For an exact element of order m, its finite reduction at depth k has order m_k. The lost factor m/m_k is a p-power p^j satisfying the inequality above, by applying the theorem to A^m_k. In particular the prime-to-p order is fully visible already at depth 1. No commutation assumption between different arms is needed to apply this to each.
- For a finite exact group action at depth k, the invisible subgroup has exponent bounded by the largest allowed p^j; a finite kernel of that exponent is a p-group by Cauchy's theorem. If k>e/(p−1), the reduction is faithful on every finite subgroup. Thus a wild-group lift retaining this many digits recovers exact orders and detects its kernel from the retained jet. Where the inequality allows loss, a retained relation A^m=1 is not evidence of exact order m.
- In the dyadic rank-two case diag(−1,−1) attains the sharp threshold k=e while keeping determinant one. More generally, the additional rank above is a **norm test on a primitive eigenvalue**, not the scalar commutator norm or the fixed-section Smith charge. These are different marked reads.

No assertion is made that this criterion controls the existence of an exact lift, or that the released paired-label source retains this wild order information.
