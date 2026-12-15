# A mixed Roth jet can preserve deep form divisibility past its nominal discount cost

**Scope.** This refines the [mixed fixed-degree Lucas bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e6eb46dc64ade653c2c870a7a8bf0879a41d605f/notes/roth-fixed-degree-mixed-head-jets-exact-lucas-discount.md) by also fixing the incoming power F^k. It concerns head values and, at good squarefree reduction, their discounted graph weight; it is not a claim about donor-dependent terminal multipliers.

Let F be a homogeneous binary form of degree d, and consider the mixed divided dilation read of orders a,b on degree N. In slope t=x/y separate the radial and transverse variables by W=(1+U)/(1+V)−1. Write `L(W^j)=(-1)^(j−a) binom(j,a) binom(N−j,a+b−j)` for the scalar functional from the source comparison, and K for the largest j with nonzero L(W^j). If the functional is identically zero, there is nothing to read. Fix 0≤k with R=N−dk≥0. At a nonzero finite root r of multiplicity m of f(t)=F(t,1), define
```
h_r = max{ ordd : 0 ≤ ordd ≤ K, binom(k m,ordd) ≠ 0 mod p }.
```
The set always contains zero. At this root **every** output from F^k times an arbitrary homogeneous degree-R multiplier has vanishing order at least km−h_r. Moreover this is the minimum, attained by one of the ordinary monomial multipliers x^i y^(R−i), whenever R≥K−h_r. No coordinate change of the marked roots is needed.

## Proof

Pass to the split field without changing a divisibility question. Near r put v=t−r and write f(t)=v^m u(t), u(r)≠0. Under transverse dilation t↦t(1+W), the factor raised to power k is
```
(v+tW)^(km) u(t(1+W))^k.
```
The term indexed by h in the expansion of the first factor carries W^h, a factor v^(km−h), and binomial coefficient binom(km,h). Since L kills all W powers above K, only terms h≤h_r can contribute, giving the bound. The coefficient at v^(km−h_r) for the monomial multiplier is a nonzero fixed scalar times
```
L[W^h_r u(r(1+W))^k (1+W)^i].
```
The span of (1+W)^i for 0≤i≤R contains W^(K−h_r) under the stated slack condition. Pairing with that choice keeps exactly L(W^K)u(r)^k, nonzero. Therefore some monomial i already attains the order. This argument witnesses an ordinary degree-R multiplier; it does not divide a row by F. If F has either named axis as a factor, its axis order cannot fall under a diagonal dilation read, so those factors cost no loss here.

For squarefree F with at least one nonaxis root the resulting possible loss in whole divisibility factors is exactly h=max{h≤K: h is Lucas-below k} as soon as R≥K−h. In general the upper bound is the maximum ceil(h_r/m_r) over the nonaxis roots, attained if the slack test holds at a maximizing root. The exact discounted interpretation including arbitrary higher-coordinate presentations applies in the [squarefree head sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e6eb46dc64ade653c2c870a7a8bf0879a41d605f/notes/roth-fixed-degree-mixed-head-jets-exact-lucas-discount.md); the multiplicity statement itself is about polynomial divisibility.

## One multiplier for the whole split root packet

Assume every nonaxis root passes its slack test and the coefficient field is F_p with fewer than p distinct nonaxis roots (in particular p>d). Then one single degree-R multiplier over F_p attains all the local minima at once, including for nonsplit roots. Each tested leading coefficient is a linear functional over the splitting field in the multiplier coefficients, and a monomial with nonzero image proves its kernel is a proper F_p-linear subspace. That subspace contains at most p^R of the p^(R+1) choices. The union of fewer than p such kernels cannot cover the multiplier space. This guarantees a simultaneous **linear combination**, not one simultaneous monomial or a multiplier with a smaller marked rectangle. In particular locally sharp bounds are not being glued by simply choosing a different numerator at each root.

Direct expansion checked 86,150 local order bounds and 71,076 equalities in the slack range for small primes and split forms, including repeated-root cases.

## Example and boundary

At p=5, orders (4,4), and F=x²−y², the nominal transverse cap is K=4 for N≡3 mod 5 in the relevant range. If k=5,N=13, the incoming fifth power cannot lose **any** F-factor, regardless of multiplier. If k=6,N=18, h=1 and the available R=6 is enough: one factor is the exact worst loss, not four. For the repeated-root model F=(x−y)² at k=6,N=18, the root order can fall by exactly two, again only one whole F-factor; no squarefree source claim is made for that model.

This is a second Lucas filter, driven by the *incoming divisor exponent*, independent of the filter that first converts two simultaneous jet orders into K. It is not a guarantee that the released branch multiplier actually has a given k or R. In particular the [original outer-multiplier window](https://github.com/eliottcassidy2000/math/blob/deb074f83b79a0b0c8addc7af737a3dab3bd13b6/research/absolute_shtuka_roth_original_terminal_full_multiplier_window_20261215.md) tracks two caps separately; a preservation bound on heads cannot silently be applied to mixed higher-donor factors.

Related archive distinctions: the [pooled Lucas extraction](https://github.com/eliottcassidy2000/abstract-structures/blob/53e337bd87117530edff1ae4b4522003938e8ab6/abstract-concepts/pooled-lucas-head-extraction-and-ideal-consumer.md) also filters actual digits, but for producing a pure powered-head output; the [fixed-axis slope packet](https://github.com/eliottcassidy2000/math/blob/528619084008c822f3c49ca50a37e175c7883da3/research/roth_fixed_axis_discounted_slope_jet_interpolation_20261215.md) consumes a specified F-power and keeps only surviving named jets; the [two-axis multiplier frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/2a95a0f2d26ac69e86e69a0124d42176b763b1b7/abstract-concepts/axis-clearance-two-axis-multiplier-frontier.md) concerns marked rectangle budgets, not vanishing multiplicity at a root.
