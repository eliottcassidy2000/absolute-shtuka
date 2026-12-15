# Sharp cut-simplex growth and a grid-specific error budget in Project 11

I checked MIT's original [Arithmetic part 10 archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/Arithmetic_part10of14.tar.gz), SHA-256 2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc, and the [reading edition at 2a0ccbf](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2a0ccbf1d33eadcaad9f6a798289636990a43ceb/RationalAbc/LocalEstimate/BoxGrowth.lean). The improvement is a mathematical consequence of the same source geometry, not a Lean rebuild or change to the arithmetic estimate.

## Exact source rows

- [M31764](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M31764.lean#L61-L83) defines the nonnegative simplex with radial cutoff sum x<N and weighted cutoff τ·x≤c.
- [M89446:57–92](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M89446.lean#L57-L92) translates along one selected coordinate and covers the part it misses by a rectangular strip. Lines 94–128 bound that strip using an inscribed cube and choose (2d)^d as the common growth constant.
- [M89446:188–228](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M89446.lean#L188-L228) uses half-open grid boxes. The source permits box widths 1/w_i, then bounds them each by one to get a common cutoff increment d.

## Replace the rectangle by an exact simplex cap

Write S(N)={x≥0: sum x<N}, V(N)=N_+^d/d! for d≥1, and P(c,N)=S(N)∩{τ·x≤c}. Under the source conventions, changing strict to weak on a nondegenerate hyperplane does not change its volume. Take any nonnegative translation h, with s=sum h. If N′≤N+s and c′≤c+τ·h, the part of P(c′,N′) with x≥h maps by x−h into P(c,N). The leftover points lie in S(N′) minus the translated S(N′−s), so the sharp comparison is
```
Vol P(c′,N′) − Vol P(c,N) ≤ V(N′) − V(N′−s).
```
For any fixed h, the loss from discarding x≥h in the full radial simplex has exactly that measure, regardless of how h is allocated to coordinates. In particular the single-coordinate source uses a strip of volume [N′^d−(N′−s)_+^d]/d!, not sN′^(d−1). Its small s leading coefficient is N′^(d−1)/(d−1)!. For prescribed radial and weighted cutoff increases with some positive τ_i, the optimal such translation uses a max-weight coordinate: a given total s cannot buy weighted displacement greater than s·max τ_i.

## The source continuity constant is exactly 2^d

In the original simultaneous perturbation use N′=N+ε and c′=c+ε, where 0≤ε≤N and some τ_i≥1/2. Translate by 2ε in that coordinate. For u=ε/N the maximum normalized excess over the old cut, measured in units of V(N), is
```
(1+u)^d − (1−u)^d.
```
**Equality for every u** is obtained with one weight equal to 1/2, all other weights zero, and c=0: the old cut has zero volume, and the new one is exactly that cap. The quotient by u is a polynomial in u² with nonnegative coefficients and maximum 2^d on [0,1]. So the best shared constant in the original existence theorem is **2^d** for d≥1, versus the proof's (2d)^d. For the unweighted radial clause alone the best constant is 2^d−1. Dimension zero has a constant volume for N>0 and the weighted clause is vacuous.

## Keep the actual width of each grid address

Let h_i=1/w_i, G=sum h_i and H=τ·h, with τ≥0 and w_i>0. If M is the source grid count, the same floor rounding gives P(c,N) inside the union of its boxes, and the other inclusion is into P(c+H,N+G). Each box still has volume 1/prod w_i. Use the exact translation h for the second comparison to obtain
```
0 ≤ M/prod w_i − Vol P(c,N) ≤ V(N+G)−V(N).
```
No τ_i≥1/2 assumption is needed for this grid bound; one retains both marked cutoff increments before comparing them. In particular the normalized count discrepancy, relative to V(N), is at most (1+G/N)^d−1 for N>0. This statement does not say the discrepancy is sharp for every grid. It puts anisotropic slot sizes into the allowance rather than replacing all of them by the largest permitted width. Neither the bounds on the selected Witt parameters nor the global height budget are replaced here.
