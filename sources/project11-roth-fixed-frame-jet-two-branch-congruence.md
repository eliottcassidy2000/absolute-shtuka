# An axis-preserving Roth jet need not preserve two marked branches

The first-carry chart can be repaired using a diagonal Hasse jet in the original axes. The repair of the chart and its transport through a branch intersection are different tests. Below is an exact compatibility criterion, with a sharp pole order if the branches have contact.

## Two-branch test

Let R=k[[u]], and write two distinct graphs as z=h0(u), z=h1(u), with g=h1−h0. Work over R[T]/(T^(m+1)). Prescribe a head change U(u,T)≡u mod T. A tail substitution Z(u,z,T)≡z mod T carrying each named graph into itself exists if and only if

    g(U) ≡ 0 mod g(u).

Here the congruence is coefficientwise in T. For necessity, any integral polynomial (or convergent formal substitution at the marked point) in z takes h0 and h1 to outputs whose difference is divisible by h1−h0. If it respects the graphs that difference must be g(U). This excludes nonlinear substitutions too. For sufficiency use

    Z = h0(U) + [g(U)/g(u)]·(z−h0(u)).

The multiplier has constant term 1 in T, so is a unit in the truncated ring. This is an automorphism because it reduces to the identity modulo nilpotent T. The same proof works over a base with marked donor variables that move by a common substitution; in particular adjoining donors does not remove the congruence when g depends only on u. If the difference between graphs depends on donors, use the actual common substitution on g rather than specializing them silently.

## Exact price of an unattenuated jet

Take char(k)=p, assume g=u^e v(u) with v(0)≠0 and 1≤e<p, and write x=a+u, a≠0. The diagonal head motion is U=u+(a+u)T. For every 1≤j≤e,

    ord_u([T^j] g(U)) = e−j,
    ord_u([T^j] (g(U)/g(u))) = −j.

Indeed the unique lowest term of the numerator is binom(e,j) a^j v(0) u^(e−j), nonzero in k. Thus even an arbitrary nonlinear integral tail change cannot carry both named branches for any m≥1. Over the fraction field the affine interpolation above exists, and the exact common clearing power for its *multiplier coefficients* through order m≤e is u^m. This is not a clearing power in either original axis; at a unit slope both original axes are units.

For an arbitrary U reducing to u, with the same tame contact, compatibility is equivalent to U being divisible by u in the truncated ring. For necessity, if the first nonzero coefficient of U modulo u is in degree l>0, the degree-l contribution to g(U) modulo u^e has a term of order e−1 from e v(0) times that coefficient, with the lower T coefficients contributing only at order e or higher. Conversely if U is divisible by u then so is the required e-th power. Thus rescaling the motion by u repairs branch preservation, but cannot lower u-order: every Hasse coefficient of h(U)−h(0) remains in (u^e) when h−h(0) has order e. This rules out obtaining a linear slope read by that attenuated substitution.

## Concrete first carry

For F=X²+Y² at p=5 and unit slope a=1, f=t²+1 and

    H = (f(t^5)−f(t)^5)/5 mod 5
      = −t²−2t⁴−2t⁶−t⁸,
    H(1+u) = 4 + 4u² + O(u³).

The first diagonal jet of H has a nonzero linear term 3u. It repairs the single chart but no integral tail substitution above this same head motion can carry both z=H(t) and its horizontal contact level z=4. The interpolating tail multiplier needs a simple pole at first order. The order formula was also tested on 107,880 jets of polynomials over the primes 3 through 19.

## Source scope

[Raw head vs. Witt translation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/27552a01b1a5386fdbd3e7f52f0afe6e9ccd93ee/sources/project11-roth-first-carry-critical-at-prime-field-inputs.md) and the [fixed-axis repair](https://github.com/eliottcassidy2000/math/blob/9154c7f5dd1122a11b26b643724d46a2f5bd8938/research/absolute_shtuka_roth_one_axis_preserving_jet_repairs_all_unit_slopes_20261215.md) specify the local head motion. The [full-fiber compensated derivative](https://github.com/eliottcassidy2000/math/blob/40d6f39b85cbbfa7464b50313a4ae4c0375a58b1/research/absolute_shtuka_roth_compensated_axis_derivation_exact_weight_toll_20261215.md) is a preservation result for one graph and the two axis ideals. It is not contradicted by this obstruction, which imposes a second, colliding graph. The [released recursion](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L86) intersects branch-wise bounded product spaces; it does not identify them with the two principal graph ideals in this example. The concrete next test is whether a necessary pair of its actual branch restrictions has nontrivial contact and whether the compensated motion preserves its difference in the correct quotient. No terminal nonvanishing or global descent follows.
