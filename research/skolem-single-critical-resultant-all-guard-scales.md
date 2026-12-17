# A single derivative resultant recovers the whole guard-scale profile

The [determinant-pencil fallback](https://github.com/eliottcassidy2000/absolute-shtuka/blob/989fb30ddcb223b0f8f953e30639201de9eaabd7/research/skolem-capped-critical-values-determinant-pencil-versus-smith.md) evaluates one guard scale a without Puiseux expansions. If many scales are needed, form the *unshifted characteristic polynomial* of the same multiplication operator once:
```
C(Y)=det(YI-M)=Σ C_j Y^j ; d_j=v_t(C_j).
```
Then the capped critical-value charge at any scale a is exactly the lower envelope min_j(d_j+aj). This is the Gauss valuation after substituting t^aY and keeping the variable Y; unlike a Smith form it retains the spectral cancellations. The lower Newton polygon of C recovers every finite critical-value valuation (with multiplicities), and the power of Y dividing C counts zero critical values. In particular the full profile is concave and piecewise linear, with right derivative equal to the number of critical values of valuation strictly greater than a, including zero critical values of infinite valuation. A rational breakpoint, such as 9/2 for the cubic example, needs no extension of the coefficient ring in this computation.

For all integer scales through A at once, one can compute C modulo t^(nA+1), where n=deg C. Coefficients above that precision cannot win any of the minima because the monic term is at most nA. If memory matters, coefficient j only needs precision (n−j)A+1, since beyond that the same monic term dominates for every a≤A. These are finite precision bounds, not a new assumption about the polynomial recurrence. At a fixed algebraic base no critical points, number-field root extraction, or factorization are needed: find the breakpoints by the lower hull of the (j,d_j).

As a check, for H=z³+t³z, C(Y)=Y²+(4/27)t⁹. The profile is min(2a,9): it reproduces the values 8 and 9 at a=4,5, with the correct breakpoint and no correction rounds.