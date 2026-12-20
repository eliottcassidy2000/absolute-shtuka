# Nonabelian two-read selector law

The [sharp unequal-price ratio](riemann-project11-weighted-two-level-sharp-quotient-gap.md) remains valid for every surjection G → Q of finite groups, not necessarily abelian, with K-element kernel. Orient the edges and predict the label on u → v by P_u⁻¹P_v. Coarse and fine failure weights test the labels in Q and G respectively. Assume Q is nontrivial for sharpness over hosts.

Choose a fine-optimal potential P and a coarse-optimal potential q_v; the coarse correction at v is h_v=q_v bar(P_v)⁻¹. For each distinct h, sample one independent uniform lift g(h). Use P'_v=g(h_v)P_v. If h_u=h_v then P'_u⁻¹P'_v=P_u⁻¹P_v exactly. Otherwise
```
P'_u⁻¹P'_v = P_u⁻¹ g(h_u)⁻¹ g(h_v) P_v
```
is uniform over the K lifts of the new coarse prediction q_u⁻¹q_v: one may hold g(h_u) fixed and vary g(h_v), since the two correction values are distinct. This uses the left gauge on potentials and the ordered right quotient on edges. No commutation or choice of group section is needed. An unchanged coarse-correct edge has h_u=h_v, so its fine residual is preserved. Every newly coarse-correct edge hits exactly with probability 1/K. Consequently the same two-candidate proof gives the ratio (λ+μ)²/[λ²+(1+1/K)λμ+μ²].

Sharpness also uses no commutation. On a bundle of internally disjoint directed paths, the ordered label product B_i is the fine terminal prediction if all edges match. Any discrepancy can be assigned to the cheapest edge: fix the labels on all other edges, and solve for this edge by multiplying the desired terminal value by the inverses of the fixed prefix and suffix. Its coarse status agrees with the coarse status of the path discrepancy. Take K path products filling one fiber, and one in another fiber, with the weights of the abelian sharp construction. This is a finite gain-graph result, not a claim about the tensor or descent laws of the source.
