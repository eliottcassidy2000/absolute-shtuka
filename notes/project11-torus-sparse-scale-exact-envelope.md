# Exact sparse-scale uncertainty of the shifted torus rank

Let R(h) be the shift-averaged rank on a common cell chart from the [source audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/224d946a21e8aad8e56c3152f58f4ef748165731/sources/heraclitus-project11-torus-shifted-grid-sharp-rank-read-20261215.md). Put F(h)=hR(h)=E min(h,D), where D is the distance under the common measure coupling. This note gives sharp uncertainty between sampled scales and a minimax rule for the next scale. It treats supplied exact averages, not finite-grid noise or an inference that the named Lean source contains those scales.

## All possible reads between two scales

Let a<b be adjacent observed widths. Write s=(F(b)−F(a))/(b−a), ℓ for the preceding secant slope, and r for the following one. At the outer endpoints, use ℓ=1 if there is no preceding observation, and r=0 if there is no following one. Include F(0)=0 when using the left boundary. Then at any h in [a,b] the sharp interval for the **integrated** rank is

```
lower = F(a)+s(h−a),
upper = min(F(a)+ℓ(h−a), F(b)−r(b−h)).
```

Divide by h to read off the interval for the rank itself when h>0. The maximum width of this uncertainty in F across the gap is

```
(b−a)(ℓ−s)(s−r)/(ℓ−r) ≤ (b−a)/4 ,
```

with value zero if ℓ=r. The least upper envelope on this one gap is itself attainable simultaneously at all widths of this gap. This assertion is local to one gap: attaining upper envelopes in adjacent gaps simultaneously can violate concavity across their common knot.

**Proof.** The exact characterization is that F is nondecreasing, concave, with slopes in [0,1] and F(0)=0. For the finite piecewise-linear curves here, assign probability equal to each slope drop at the corresponding knot, start with an atom at 0 of mass 1 minus the first slope, and extend with a constant tail (any final slope drops at the last knot). This yields F exactly as the clipped expectation. Concavity gives the chord lower bound and the two neighboring-slope upper bounds. For the lower bound use all chords. For the upper bound use the two-line minimum on the targeted gap and all chords elsewhere. The slope changes at the boundaries and at the new bend are nonincreasing. Both constructions are therefore probability measures; mixing them realizes every intermediary value. This is the concave dual of the shape constraints in [call-price interpolation](https://www.math.uni-sb.de/ag/bender/BT_interpolation.pdf), not a financial interpretation of the rank.

**Prime-power reciprocal example.** For D identically 3/4, all observed reciprocals q^(−m) at most 1/2 saturate, and the observed width 1 gives mean 3/4. One can also take half the mass at 1/2 and half at 1. These have the same values at every reciprocal integer prime power and at 1, yet at h=3/4 the ranks are **1 versus 5/6**, maximally far apart for these readings. Here a=1/2, b=1, ℓ=1, s=1/2, r=0. It strengthens the earlier 1 versus 11/12 example.

## One additional scale, chosen against the worst answer

Normalize the length of the gap to 1 and subtract its chord; for original units scale the resulting uncertainty widths by b−a. Let A=ℓ−s and B=s−r. At relative query position x, the observed excess z ranges from 0 to min(Ax,B(1−x)). Exact worst-case remaining widths in the left and right subgaps are respectively the maxima, over that z interval, of

```
W_L(z) = z(A−z/x)/(A(1−x)+z),
W_R(z) = z(B−z/(1−x))/(Bx+z).
```

Indeed the new two secants are s+z/x and s−z/(1−x); apply the first result to each subgap. Each objective is maximized at its stationary point clipped to the allowed interval: for the left this is A(sqrt(1−x)−(1−x)), and for the right it is B(sqrt(x)−x). If A,B>0, the optimized left width increases strictly in x and the optimized right width decreases strictly. For example the left width is A(1−sqrt(1−x))/(1+sqrt(1−x)) until the cap B(1−x) binds, then B(A−B(1−x)/x)/(A+B); both branches are strictly increasing. The right follows by reflection. The equality of these two optimized widths therefore gives the unique one-step minimax scale (it can be solved by bisection). With A=B the midpoint is optimal, and the maximum remaining uncertainty is A(3−2sqrt(2)) in normalized units, or a factor 6−4sqrt(2) of the old uncertainty. If A or B is zero the gap is already exactly resolved.

Here uncertainty means the length of the interval of compatible integrated ranks, not a norm estimate for the original operators. The lawful construction for each returned z and each new extremal rank supplies attainability rather than only a numerical upper estimate. Finite-origin errors could be incorporated by letting the nodal values vary in their error intervals, keeping concavity constraints, and optimizing the candidate value linearly; this note does not assume those finite reads are exact.

Archive parallels: [product-Ferrers Haar transfer](https://github.com/eliottcassidy2000/math/commit/ff57e800cc3a02d41d9b0bada44c8788c10455d2) retains the coupling before comparing integrated quantities; here one law must realize the whole sampled profile. [Polygonal diagonal formulas](https://github.com/eliottcassidy2000/math/commit/6b8cb49af0043b8274f0c69bde1970a074b63976) separate which slice is used from what that slice determines. The [Rényi-window inversion for masked reliability](https://github.com/eliottcassidy2000/math/commit/3d2e084db0471e2fc7ef810d069e48bd384a8851) similarly distinguishes a family of threshold transforms from a handful of sampled values.
