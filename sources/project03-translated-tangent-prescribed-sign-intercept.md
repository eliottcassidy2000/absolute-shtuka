# The signed intercept classifies a prescribed tangent orientation

The [unsigned translated criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/18180a2a5879096f694b276f6fd2645d77fef9c6/sources/heraclitus-project03-translated-tangent-exact-progression-criterion.md) says when at least one of the two signs has unbounded run length. A prescribed sign has an extra one-sided condition when the step points back toward the tangent minimum.

Fix irrational alpha, beta modulo one, and h(n) with n h(n)→tau>0. Write S_sigma, sigma in {+1,−1}, for the integers with signed principal phase in the corresponding open half-window. For a reduced convergent P/q put
```
epsilon = sign(q alpha−P),
c = q |q alpha−P|,
eta = nearest integer to q beta − q beta.
```
Ties in eta do not matter as the condition always asks eta→0. Then S_sigma has arbitrarily long arithmetic progressions, arbitrarily far out, **if and only if** there is a convergent subsequence with c→0 and eta→0 on which either

* epsilon=sigma (the oriented phase grows); or
* epsilon=−sigma, sigma eta>0 eventually, and |eta|/c→infinity (the oriented phase shrinks).

In particular, a fixed rational beta never supplies the shrinking alternative: along an eligible subsequence eta is exactly zero. An irrational intercept can supply it. The criterion retains a signed integer digit, not just the unsigned distance to the nearest point. It does not classify the project03 Lean angle.

## Necessity with a nonprimitive original stride

Consider a length L run of stride d and write the nearest integer p to d alpha as p/d=P/q in lowest terms. On a sufficiently late tail all phases are in the same quarter arc, so their successive real difference is d alpha−p. For midpoint m=n+j d, j=floor((L−1)/2), and a=L−1−j, the midpoint and the last term both have absolute phase less than K/m for any fixed K>tau on the tail. Hence a|d alpha−p|<K/m, and m≥jd. This proves c≤d|d alpha−p|<K/(aj) and forces q→infinity. Legendre's criterion makes P/q a convergent eventually.

Let phi_m be the actual signed midpoint phase. The rational-clock intercept is exactly
```
q phi_m − epsilon (m/q)c = mP − q beta − q z
```
for an integer z. The first term on the left has magnitude at most K/j, and the second at most K/a because q≤d. Therefore the right side is the nearest-integer intercept eta for large L. If epsilon=−sigma, then
```
sigma eta = sigma q phi_m + (m/q)c > (m/q)c ≥ j c.
```
This forces the one-sided ratio in the shrinking case. Pass to a subsequence on which epsilon is fixed. This reduction does not assume the original stride was primitive.

## Sufficiency and the two launch rules

Choose r in {1,...,q} with rP congruent modulo q to the nearest integer to q beta. Then at n=r+kq the oriented phase, before wrap, is exactly
```
q sigma phi_n = sigma eta + sigma epsilon (k+r/q)c.
```
The lower window condition in these coordinates is (k+r/q) times this oriented phase less than a fixed K_0<tau, with the phase positive. All proposed starts take k≥1, so lie in the required tail.

If sigma epsilon=+1, take the first k≥1 making the oriented phase positive. It is at most 2+|eta|/c, and the initial oriented phase is at most |eta|+2c. If sigma eta≥0 we can instead take k=1; if sigma eta<0 the initial phase at first crossing is at most 2c. In both cases taking L proportional to min(1/|eta|,1/sqrt(c)), with a sufficiently small positive proportionality constant, keeps the products below K_0 and the phases above zero, for all L positions. When eta=0 omit the reciprocal term. For the adverse intercept, the relevant bound is O((|eta|/c+L)(L+2)c); for the favorable one it is O(L(|eta|+Lc)).

If sigma epsilon=−1, take k=1. Put z=sigma eta>0. Taking L proportional to min(z/c,1/z) makes the oriented phase at least z/2 and at most z, while the start-window product is less than K_0. Both scales tend to infinity under the claimed condition. No modular wrap can occur in either construction because we verify the real lift lies inside the tail window.

This refines the [two-sided moving-offset frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/34396dde25aaf308d01906266b8b3c05e0ddada9/sources/project03-tangent-unequal-orientations-and-joint-launch-count.md): existence at a fixed beta depends on the shrinking signed intercept, whereas a moving beta can select it. It also recovers the [rational denominator gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5b800bb22bb9f88aa9b22c0197d2cf59680b284/sources/project03-tangent-rational-mark-rigidity-and-sharp-run-constant.md): rational beta imposes denominator divisibility and only the phase-growing orientation on that convergent. The clock and height must be retained in the same observation, as in the [coherent-time atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/coherent-time-tensor-and-ranked-recursion.md).
