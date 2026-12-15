# The first Skolem residue-class field splits occur at orders six and eight

For an integer linear recurrence, use its minimal recurrence order and any uniform residue period L that kills the root-of-unity ratios in the representation. In a nonzero residue class, its **active field** is the field generated over Q by the surviving powered bases, not by the coefficient packet before removal of its common scale. Then:

- Distinct **nontrivial** active fields first occur at order **6**.
- **Incomparable** active fields first occur at order **8**, even with both residue classes nonzero.

This answers the field question in the [grouped-field source audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/670828dff45111a2a29f7f1cfccfd6ff8f846a01/sources/fermat-project03-grouped-field-no-height-penalty.md) and keeps separate the [active-root recovery problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e355a675d3a8cd586e78d8bfea5e0c8d5dfd50fe/notes/project03-shifted-packets-active-root-recovery.md).

## The disappearing-orbit charge

Write the recurrence over its splitting field as u_n=sum_alpha P_alpha(n) alpha^n with nonzero coefficient polynomials and distinct original roots. Ignore a zero characteristic root, since it cannot contribute a nonzero powered base and cannot lower the order. For a fixed nonzero beta, the grouped polynomial at residue r is the sum of alpha^r P_alpha(LX+r) over the original roots alpha with alpha^L=beta. A base that appears in one phase and vanishes in another needs at least two original roots above it: if there is only one, its nonzero polynomial cannot vanish identically after this invertible affine change of variable.

Each residue subsequence is rational, so uniqueness of its polynomial-exponential expansion makes its set of active powered roots Galois-stable. Its active field is thus a splitting field, and if it contains a powered root it contains its whole orbit. Suppose two active fields differ. Choose a powered root beta in one generating set but outside the other field; its orbit is nonlinear (size at least two), and the entire orbit vanishes in the other phase. It costs at least four original roots. Because the other field is nontrivial it needs at least one nonlinear orbit of its own, distinct from the disappearing orbit, costing at least two more roots. The recurrence order bounds the number of distinct original roots from below, giving six. If the two fields are incomparable, each class has a distinct disappearing nonlinear orbit of the same kind, so the lower bound becomes eight. The same reasoning applies to repeated characteristic roots: multiplicities only increase order.

## Exact integer examples

Put A_n=(1+sqrt(2))^n+(1−sqrt(2))^n and B_n=(1+sqrt(3))^n+(1−sqrt(3))^n. Both are integer sequences (they are sums of conjugate algebraic integers). For any even L≥2, the L-th powers of each conjugate pair are distinct and irrational: one conjugate has absolute value >1 and the other <1, so the powers cannot agree. Consequently the two pairs generate Q(sqrt(2)) and Q(sqrt(3)) after powering, respectively. The only nontrivial ratios of roots that are roots of unity in these examples come from negation; all other ratios are real and not ±1.

- **Order 6:** u_n=(1+(−1)^n)A_n+B_n. Its characteristic polynomial is (X⁴−6X²+1)(X²−2X−2); all six roots are distinct with nonzero coefficients. Even classes have the biquadratic active field, odd classes have Q(sqrt(3)).
- **Order 8:** u_n=(1+(−1)^n)A_n+(1−(−1)^n)B_n. Its characteristic polynomial is (X⁴−6X²+1)(X⁴−8X²+4). The even and odd active fields are the two different quadratic fields.

The construction works for any permitted even period, not just the smallest one. These are sharp order bounds on the original integer source. They neither reduce the quantitative zero bound nor rebuild the Lean caller.
