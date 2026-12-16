# Project 07: the archimedean chooser among finite-optimal orders

This is an exact extension of the [two-direction finite minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6529721b5bbddf5ad3b6518596dadffd2d71e41e/sources/project07-rational-order-simultaneous-forward-inverse-minimum.md), in one specified degree-one coefficient gauge. Fix an integral quadratic slope a=a₀+Nω, N>0 (reverse ω if needed), and a named translation β=b₀+b₁ω. Do not change either a or β. Only the primitive generator θ=t+cω of the order Z+cZω is allowed to move, with t integral and c|N. Its negative gives the same optimization.

Let F be the least positive denominator of β in the maximal order. The **maximum conductor among orders simultaneously attaining both finite minima** is c_max=gcd(N,|F b₁|), with gcd(N,0)=N. Indeed the forward minimum requires c|F b₁, as the new coordinates are b₀−b₁t/c and b₁/c. The old local interval has an inverse lower cutoff no larger than its forward upper cutoff prime by prime, so the upper endpoint simultaneously works. Every tied conductor divides c_max.

Set A=N/c, B=b₁/c, α=a₀−At, β₀=b₀−Bt. Use the descended comparison (x,y,z)↦(x−αy+β₀z, Ay+Bz,z). Read the largest absolute entry across this matrix AND its inverse. Since A≥1, the inverse coefficient α/A never dominates α, and its translation term is, up to sign, the t-independent quantity a₀b₁/N−b₀. Thus the exact joint cost is
```
max(C_c, |a₀−At|, |b₀−Bt|),
C_c = max(1, A, |B|, |a₀b₁/N−b₀|).
```
Moving from c to a multiple c′ retains the rational shift t/c by taking t′=t c′/c. This keeps the two variable entries unchanged and weakly decreases C. Consequently c_max optimizes this joint real cost over the entire finite tie set. This refines the original use of the *smallest* tied conductor (largest order): for real norms keeping a mark means transporting the same rational shift, not reoptimizing independently at each prime.

For fixed c and B≠0, take the |A|,|B|-weighted average of the real roots a₀/A and b₀/B. Between them the two weighted absolute distances meet at that average. Away from it their maximum is monotone on either side; taking max with C_c only adds a flat segment. Hence checking the two neighboring integers is exact. At B=0 use nearest integers to a₀/A. In particular nearest rounding to a₀/A always gives ≤3C_c/2: the slope error is at most A/2 and the other error at most |a₀b₁/N−b₀|+|B|/2. No sharp constant is asserted.

A direct finite comparison checked 280,800 choices: a₀∈[−6,6], N∈[1,24], b₀ and b₁ independently in [−7,7]/d with d∈[1,4]; exhaustive t∈[−100,100] agreed with integer rounding whenever it contained the real minimizer. The c_max comparison holds by exact inclusion of rational shift grids; the numerical replay is supplementary.

This is not the spectral height of all symmetric powers, the norm of an actual marked auxiliary polynomial, or the global construction of a shtuka. It isolates one common chart choice where neither finite direction is sacrificed.