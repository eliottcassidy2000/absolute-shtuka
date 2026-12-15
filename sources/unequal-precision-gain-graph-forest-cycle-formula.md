# Unequal p-adic precision on a gain graph: sharp tree and cycle formula

[Riemann's marked-minor formula](https://github.com/eliottcassidy2000/math/blob/9db8f29f0731640e6ae0cb6a36300882b8850148/research/project11-observable-unequal-precision-marked-minors.md) handles arbitrary rows at unequal precisions. In the structured case where rows compare two vertex scalars up to a unit, all maximal-minor searches can be replaced by one maximum spanning forest, fundamental cycle products, and subtree sums. This is a model for marked pair comparisons, not evidence that the Project 11 Witt equalizer has graph form.

Work over R=Z_p. For each oriented edge e=u→v use the homogeneous constraint x_v−g_e x_u in p^{a_e}R, for g_e a unit and a_e a nonnegative integer. These equations also describe differences between candidate solutions of prescribed inhomogeneous measurements. Orienting an edge the other way inverts g_e and preserves precision. We ask for the greatest h such that the named scalar sum c_v x_v is necessarily zero modulo p^h.

Choose a maximum-weight spanning forest, with weights a_e, and root each tree. Let u_v be the product of transports from its root to v, including inverses on backward traversals. Set y_v=x_v/u_v. Tree constraints become independent difference conditions with z_e=y_child−y_parent in p^{a_e}R. Every non-tree edge has its two vertices joined by a tree path with all weights at least a_e (otherwise exchange the light edge). Thus y_v and y_u agree modulo p^{a_e}. The non-tree constraint becomes (1−g_e u_u/u_v)y_root in p^{a_e}R: one cycle product and no tree errors. Define the predicted root depth of component C by
    B_C = max(0, max over internal non-tree edges e [a_e−v_p(1−g_e u_u/u_v)]).
When the product is 1 its term is omitted. The root y_root and all tree increments vary independently, at depths B_C and a_e respectively. This is a parametrization, not an upper bound on the solution set.

Put d_v=c_v u_v. The sharp output depth is the minimum over components and tree edges of
    B_C + v_p(sum_{v in C} d_v),
    a_e + v_p(sum_{v below e} d_v).
Ignore zero sums, or assign them infinite valuation. Express each y_v as root plus the increments on its root path to get all these coefficients. Varying one independent coordinate shows sharpness. The formula applies also to disconnected graphs and isolated vertices. Since it equals the exact image ideal, the numerical answer is independent of maximum-tree tie breaks and root choices.

## Signed-cycle specialization

If the graphs have gains +1 or −1, a negatively signed cycle with bottleneck weight B yields trace product −1 and root depth B at odd p but max(0,B−1) at p=2. The maximum bottleneck of a negative cycle equals that maximum over the fundamental negative cycles: if a cycle at weight threshold b is negative, at least one of its edges disagrees with the tree's root signs, and its fundamental path has weights at least b. This gives a threshold test on the underlying graph. In the all-minus case a negative cycle is exactly an odd cycle, so the root budget is read off the first nonbipartite threshold; invisible orientation at that step does not imply orientation-independent general unit gains.

For example at p=3 give tree edges gains 1 and depths 5,4, and the closing edge depth 4 with gain 4. Its cycle product is 4 or 1/4 (same valuation of 1−product), hence root depth 3. The sum of the three vertex variables is nevertheless certified to depth 4: its root coefficient is 3 and its lowest tree contribution has weight 4. Replacing gain 4 by 1 leaves every gain unchanged modulo 3 but the root loses all certified digits. This is a sharp elementary contrast between equal reductions and actual cycle transport, related to the [four-line height shadow](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9ae1bb64599fd5cd10156b3cf9a4c3efc7570817/sources/ulam-height-shadow-four-line-cross-ratio-smith-length.md), not an implication of it.

Replay: independently exhausted vertex residues for 220 sampled three-vertex gain charts at p=2,3, with edge depths 0–2 and readout capped at three digits. The forest formula agreed in every case.
