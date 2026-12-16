# Project 04: optimize the cutoff before forming the lcm, and remove the dimension-zero charge

The [local lcm replacement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2489a107f46aaa7df9b65aeec7dac776067a7549/sources/heraclitus_project04_uniform_point_factorial_exact_lcm_envelope.md) and [top gcd-quotient assembly](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c069ab742134ac58e7054c5339e01bd965af872/sources/project04-point-assembly-gcd-quotient-preserves-ack9.md) leave two additional scalar savings. Neither requires that B, C, or the selected witness be monotone.

## Exact finite cutoff window

In [M20565:w861019](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M20565.lean#L13-L18), write c=C(n,m), t=2(c+1)(n+3), and u=(n+1)(t(n+1))^n. The source picks s_old=n+t+u. The actual three hypotheses on s are exactly s≥s_min=max(n,t,u). For n≥1, u dominates both t and n, so s_min=u.

Instead of simply plugging s_min into B (which need not lower B), select s_* minimizing B on the finite interval [s_min,s_old], breaking ties by the smallest s. The divisibility conclusion can then use
```
f_*(n,m) = lcm(1,…,max(2C(n,m), B(s_*))).
```
This is simultaneously minimal for all positive divisors required by the two branches at some cutoff in that interval: for each admissible s its complete scalar requirement is the lcm of an initial segment, and those lcms form a divisibility chain. It even divides the previous lcm at s_old, because B(s_*)≤B(s_old); hence it fits the original factorial-based growth certificate pointwise without deriving a new growth rule for B(s_*). The geometric inputs continue to use the *same* s_* in the large-level branch. This optimizes the finite certified interval, not all geometric witnesses or all possible larger cutoffs.

## Base dimension is special in the caller

The auxiliary lemma w861019 does demand divisibility also at n=0, but that demand is unused by its caller. In [M20565:w411932](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M20565.lean#L19-L55), the n=0 branch uses the local positive geometric level to build the point with w761499, then normalizes the empty determinant with Matrix.det_isEmpty and one_pow. It never uses s, the scalar divisor, or conversion by w584089. Only n>0 uses the divisor conclusion and those three lower bounds on s. Thus set f_*(0,m)=1 directly at **w411932's interface**, and retain the minimizing lcm only at positive dimension. Positivity is immediate, and 1 is below the original pointwise growth bound because the old witness was positive. This changes which helper is needed in the caller; it does not assert that the stronger unused n=0 conclusion of w861019 holds for 1.

Under the top lcm assembly this starts at T₀=T₁=1. The existing Ackermann envelope still applies via the gcd-quotient multiplier, since the altered function obeys exactly the same pointwise growth and certification interface. The *pointwise* divisibility gains do not imply pointwise comparison between two complete adaptive histories: later C(n,m) may change with the incoming level m, and the source does not grant monotonicity.

These are source-level proof changes, not a claim of a fresh Lean build or of a recovered absolute-shtuka comparison.
