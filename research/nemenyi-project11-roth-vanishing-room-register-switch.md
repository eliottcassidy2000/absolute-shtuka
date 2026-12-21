# Project 11 Roth: a switch at exponentially small old-register room

This treats the vanishing-room regime left separate in [the positive-room clipping theorem](./riemann-project11-roth-near-jump-clipped-optimal-step.md), using the [growing-degree objective and source dimensions](./heraclitus-project11-roth-growing-degree-height-and-step-crossover.md). The result optimizes the cited unrounded Roth multiplier. It does not identify an absolute shtuka, revise Roth's theorem, or modify Lean.

Use the exact source quantities α=12/11, N=ln(d)/g(1/(αT)), L=log₂N, U=L²/728+2 log₂d, and B=log₂(32Nd²T), where g(δ)=2ln(1+δ/2)−ln(1+δ). Let J be the first integer in the next register interval, and W=J−1−N. Suppose W>0 and UW/N→0. The zero or negative room case has no admissible dimension on the old side when N is just below the jump. Freeze the old and new registers in F(n) from the cited source calculation, and put
```
j = [F_new(N)−F_old(N)]/[4 N Γ(N)],
v* = 6 α ln 2,
c* = log₂ v* + 1/ln 2,
W* = N / [3 e ln 2 · U · 2^j].
```

If W/W* stays above 1 by a fixed positive margin, the minimizing step stays below J and satisfies m*/T ∼ 2αN/W. If W/W* stays below 1 by a fixed positive margin, it crosses and satisfies m*/(TU)→v*. When W/W*→1, either branch is possible at the accuracy of this calculation; their best normalized heights agree to o(1). This is a statement conditional on the approach to a jump, not an assertion that a specific degree sequence realizes every phase. In particular the robust positive-room law and the extremely-close switch coexist.

## First isolate the new register interval

The two continuous jump locations are the powers of two and 2^(k²−1)/1260 (followed by taking the ceiling for an integer dimension). They are separated from each other by a fixed relative distance: a radius jump is 1024/1260 times the immediately following power of two. It is 2048/1260 times the immediately preceding one. Distinct radius jumps are farther apart. Therefore when N approaches one jump, after crossing it the next register stays unchanged in a relative interval of fixed positive length. On the O(N/U) displacement scale the lower boundary of the new interval approaches N.

In the source expression, the large discontinuous term is F. The remaining term S has no dyadic jump; its radius dependence comes from the product part of D, where log₂ρ has coefficient O(n²) in the final log multiplier; see [the exact height ledger](./heraclitus-project11-roth-concrete-height-constant-leading-term.md). Consequently the new/old S baseline difference divided by 4NΓ(N) is o(1). Keeping j *exact*, the leading magnitudes of its two types are
```
dyadic jump: j ∼ L/728;
radius jump: j ∼ L^(3/2)/364.
```
These follow respectively from incrementing floor(log₂ n)+2 by one and adding 2 to ρ in the formula for F. Replacing j by these asymptotic equivalents inside 2^j need not give the correct switch.

## Compare the two optimizers at additive o(1) accuracy

Subtract the old F(N), old S(N), 4NΓ(N)B, and C(d) from the log multiplier, and normalize by 4NΓ(N). On the new side subtract j as well. Evaluate the smooth factors with the new registers frozen at N. Their continuation gives the exact local expansion and a monotone lower bound farther up (later register changes only increase the multiplier). Testing m/T∼Uv* lands in the new interval: its normalized displacement tends to 2α/v*>0 while the boundary is at o(N/U). The same localization and coercivity estimates as in the clipping theorem, now relative to this new baseline, give the crossed minimum
```
Q_cross = j + log₂ U + c* + o(1)
```
and its optimizer has m/(TU)→v*. All the estimates are uniform in the cited growing-degree regime: j=O(L^(3/2))=o(U) and U/N→0.

On the old side the least feasible real step y0=m/T comes from
```
g(1/(αT)−1/(Ty0)) = ln(d)/(J−1).
```
Indeed the ceiling defining the least integer dimension is ≤J−1 exactly under that inequality, and g is strictly increasing for positive argument. Expanding at 1/(αT), with its logarithmic derivative δg'(δ)/g(δ)=2+O(δ), gives
```
y0 = (2αN/W) [1+O(T^(-1)+W/N)].
```
Rounding Ty0 up has negligible relative effect. At every old feasible point, 0≤n/N−1≤W/N=o(1/U). Therefore all smooth baseline changes are o(1) after normalization. Among competitive steps, log₂y=O(j+log U), since an available crossed test costs O(j+log U) and the selector's positive log₂y coefficient is at least 1−O(1/N). On that restricted range the variation in this coefficient times log₂y is o(1) as well. Thus the normalized old-side objective is log₂y+o(1), uniformly on competitive steps. If y0 is itself competitive in scale, testing the rounded y0 and comparing gives
```
Q_old = log₂(2αN/W)+o(1),     m_old/(Ty0)→1.
```
If log₂y0 grows beyond that range, every old step is worse than the crossed test already by the same selector lower bound; it is unnecessary to expand such a large step additively. The sign of the competitive difference is therefore the sign of log₂(W*/W), up to o(1), using 2α/2^c* = 1/(3e ln 2). This proves the switch, including a tie band rather than an unproved tie-break rule.

Keeping the two competing register states is the arithmetic analogue of separating two continuation branches at a cut: a tiny remaining dimension interval need not be cheaper if occupying it forces an exponentially longer selector step.
