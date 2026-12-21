# Radius crossings are residual but dimension zero in the real-degree height model

This concerns the real-parameter continuation of the explicit Project 11 height formulas, not the original integer degree condition in Roth or the definition of an absolute shtuka. For a fixed integral step parameter T keep it integral, but let u=ln d vary over reals u≥ln 3. Say a *competitive radius crossing* occurs when the old register is feasible and T lies in the near-jump window of the [integer crossing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md). Then the u that see infinitely many radius crossings form a residual set of **Hausdorff dimension zero**. In particular almost every real u sees only finitely many, whereas every open degree interval contains continuum many seeing infinitely many. This does not place any specific integer degree in or out of the exceptional set.

## Centers and asymmetric bands

Let J_k=ceil(2^(k²−1)/1260) be the radius threshold, s=J_k−1, L=log₂ s, and j the exact normalized jump at s, with j~L^(3/2)/364. Use α=12/11 and g(v)=2 ln(1+v/2)−ln(1+v). The exact transition for a given integer T is centered at
```
u_(k,T)=s g(1/(αT)).
```
The competing old-side degrees are **below** this center: N=u/g(1/(αT)), so W/N=(u_(k,T)−u)/u. On a fixed compact positive degree-log interval, U=L²/728+2u/ln 2 is uniformly equivalent to U₀=L²/728. The exact-jump variation across a competitive band is o(1). By the [exponentially-small-room law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/nemenyi-project11-roth-vanishing-room-register-switch.md), for every fixed ε>0 and all large k, the crossing set at this center contains the open one-sided band of width (1−ε)ℓ_(k,T) and is contained in the one of width (1+ε)ℓ_(k,T), where
```
ℓ_(k,T) = u_(k,T) / (3 e ln 2 · U₀ · 2^j).
```
Here the endpoint u_(k,T) is excluded: at equality there is no old-side competition. These inequalities follow directly by dividing W/N by its critical value, not by differentiating an already rounded count. Uniformity holds over the compact interval, since the room and smooth coefficient estimates in the switch law use bounds for u and fixed-degree logarithms on that compact interval; a failure of uniformity would produce a bounded-degree parameter sequence contradicting that law. The affine degree d=e^u need not be an integer for the real formulas and their sign comparison.

## Size, topology, and the normalization

The number of centers in a compact interval [a,b]⊂[ln 3,∞) is O_(a,b)(√s) and their spacing is of order s^−1/2, uniformly: expand g(v)=v²/4+O(v³), its derivative, and invert the decreasing center map. Since L~k² and j~k³/364, all band widths are 2^(−(1/364+o(1))k³), far smaller than their spacing. For every h>0 the sum over k and their local centers of the h-th powers of the widths converges, and its tails vanish. These bands cover the limsup set for every sufficiently late cutoff, proving Hausdorff dimension zero, first on a compact interval and then by countable union.

For residuality, at each level keep only its open half-width bands, each strictly inside the crossing region. For every K, their union over k≥K is dense (the centers' mesh tends to zero) and open. Their intersection over K is a dense Gδ by Baire and consists only of infinitely crossing degrees. Every nonempty open interval contains continuum many such points, for instance by successively splitting into disjoint compact subintervals inside later open unions. Compact restrictions are unnecessary for this density argument: every chosen open interval contains a compact subinterval. Thus the exceptional set itself is residual, though it has zero Hausdorff dimension.

In fact the Lebesgue length of all competitive crossing u at radius level k in [a,b] has the explicit first term
```
√s (√b−√a) / (6 α e ln 2 · U₀ · 2^j).
```
Indeed the counting density of centers is √s/(4α u^(3/2)) to relative 1+o(1), in the Riemann-sum sense, by T=√s/(2α√u)+O(1) uniformly. Multiplying by the band width integrates u^−1/2. A band clipped at either end costs at most O(max ℓ), which is negligible compared with √s max ℓ; distinct bands are disjoint, so there is no overlap correction. Let the fixed ε comparing inner and outer bands tend to zero. This is a measure in the continuous **log-degree** parameter, not a probability for any discrete distribution of integer degrees.

## Connections

- [Roth sampling crossover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75281a0855a9a61ee8d4cb139872ace79545969b/research/heraclitus-project11-roth-power-sampling-radius-crossover.md) varies the distribution of integer T at fixed degree; the present theorem instead varies the continuous degree and keeps the lattice of T.
- [Radial-band recovery index](https://github.com/eliottcassidy2000/abstract-structures/blob/afcbddf6a858d2bf158c843f6fc03ef3bdcda8fd/concepts/radial-band-filter/roth-exact-dyadic-width-recovery-index.md): the exact jump must be retained in the exponential for a sharp band prefactor; its leading equivalent suffices only to prove dimension zero.
- [Gilbreath staircase address survival](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md): width and count are separate. Here a whole thin band in the continuous parameter can coexist with an unresolved question about even one integer degree.
