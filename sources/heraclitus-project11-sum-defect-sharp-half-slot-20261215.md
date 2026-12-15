# A sharper radial loss in Project 11's sum-defect estimate

I checked the MIT original [Arithmetic part 10 archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/Arithmetic_part10of14.tar.gz), SHA-256 2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc. This is an inequality derived from the original cone distance law, not a modified Lean proof or arithmetic construction. The [reading edition's new SumDefect guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/5c4929fb54fdeb48d64f6c53989de0032bf6aa16/RationalAbc/Lifts/SumDefect.md) maps the relevant declarations correctly.

- [M54950:21–27](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M54950.lean#L21-L27) fixes k=ceil(t^7), two full slots, k half slots, and the numerical defect.
- [M40305:31–44](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M40305.lean#L31-L44) obtains μ≥ν−3/t and uses the supplied test pairing to lower-bound the combination norm.
- [M40305:45–68](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M40305.lean#L45-L68) charges each half slot e²/ν and each full slot 2e, before the same perturbation r₀ is charged twice at each slot.

## Exact single-slot envelope

Let γ have norm μ>0, let y have norm r, and assume d(y,γ)≤E≤μ. For weight w in [0,1], the unperturbed defect is `D_w=wr−μ+d(wy,γ)`. With z=r−μ the cone cosine law gives
```
D_w = sqrt(((1−w)μ−wz)^2 + w(d(y,γ)^2−z²)) − ((1−w)μ−wz).
```
This expression already yields a bound retaining the actual common radial mark r. Maximizing over all |z|≤E and all d(y,γ)≤E instead gives the sharp uniform envelope
```
sqrt(μ² + w E²/(1−w)) − μ       if 0≤w≤(2μ+E)/(2μ+2E);
2(w(μ+E)−μ)                    if (2μ+E)/(2μ+2E)≤w≤1.
```
Use the usual zero-error convention E=0 (the defect is zero). To prove it, replace d(y,γ) by E and call the resulting scalar D(z). On the interior, differentiation gives D'(z)=w(D(z)−z)/d(wy,γ). An interior critical point must have z=D(z), hence (1−w)(D²+2μD)=wE². There is at most one such point. At −E the difference D(z)−z is positive; at E it is nonpositive precisely below the displayed transition, as follows from the collinear formula there. Thus the unique critical point is the maximum if it lies in the interval; otherwise the maximum is at E. The endpoint cases w=0,1 follow directly. Euclidean-plane points with norm r=μ+z and distance E realize the maximizer: the radial triangle inequalities are satisfied because |z|≤E≤μ. This is sharp for the single-slot information, not an assertion that the arithmetic pairing reaches equality.

At w=1/2 the exact envelope is `sqrt(μ²+E²)−μ≤E²/(2μ)`; the leading coefficient 1/2 is sharp as E/μ→0. At w=1 the sharp envelope is 2E. Radial overshoot is exactly what changes quadratic loss back into linear loss near the full-weight boundary.

### An exact near-equality read

In the interior branch write M for the sharp envelope, b=(1−w)μ−wz, and δ=d(y,γ). The same identity factors:
```
(M−D_w) · (2b+M+D_w) = w · ((z−M)² + E²−δ²).
```
In particular at half weight, the denominator is positive and of order μ under the released E/μ bound. A near-worst slot therefore must exhibit *both* the corresponding radial displacement and almost the full error distance, not merely lie somewhere on the permitted error ball. This also lets a recorded per-slot radial value sharpen a sum without changing any slot weights. The formula was checked on 311,484 scalar grid comparisons as a sanity check; the identity and envelope proof are exact.

## Feed it into the same source proof

Set `E=e−1+3/t` and `mu0=ν−3/t`. Original hypotheses give 0≤E≤mu0 whenever the input family exists. Use the same test family, same slot weights, and same lower bound on the combination from M40305. The map z↦norm(z)+dist(z,γ) is 2-Lipschitz, so the perturbation cost stays 2r₀ per slot. The sharper final bound is
```
pairingPenalty + 4E + k·(sqrt(mu0²+E²)−mu0) + 2r₀(k+2).
```
Nothing is charged to the scale or arithmetic pairing allowance. In particular the quadratic term is at most `k E²/[2(ν−3/t)]`, almost half the former coefficient at the released scales. If actual radial norms are available, the unmaximized formula instead retains their individual radial mismatch, subtracting z² from the angular error. This refinement does not construct the test family, modify the geometric-model transport, change the original lift iteration's conclusion, or identify a global absolute shtuka.
