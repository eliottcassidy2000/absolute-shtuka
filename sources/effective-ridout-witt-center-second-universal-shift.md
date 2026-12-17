# Second continuous-center correction for the balanced Witt gate

The [universal constant shift](effective-ridout-near-midpoint-escaping-prime-all-depths.md) extends by one order when the highest weight is p^r with r≥4. For m slots per shore, fixed excess j=e−2ν≥1, and α=1/(r−1), write P=(re/(mj))^α. Then the continuous minimizing center satisfies
     
    t_e = P − 2/(r−1) − (r+1)/[(r−1)^2 P] + o(P^(-1)).
     
For instance at top weight p^4 the first two shifts are −2/3 and −5/(9P). This correction precedes rounding to a prime; it is distinct from the [cubic skew across the enclosing prime gap](effective-ridout-balanced-two-prime-skew.md).

## Derivation

Use s=1/e, J=mj, u=s^α, z=1/(pu), z₀=(J/r)^α. The analytic midpoint reflection factorization proved in the constant-shift note gives, after dividing by a positive factor independent of z, the scaled objective on a fixed compact neighborhood of z₀:
     
    z^r − J(z + u z² + u² z³) + O(u³+s).
     
The error also holds for two z derivatives: its source is the bounded analytic residual terms after midpoint reflection, not an undifferentiated fixed-prime estimate. Since r≥4, s=O(u³) and hence this error is o(u²). The leading derivative has nonzero slope at z₀. Equating the first and second coefficients of the vanishing derivative gives
     
    z_e = z₀ + [2z₀²/(r−1)]u + [(r+5)z₀³/(r−1)^2]u² + o(u²).
     
For example the second equation is (r−1) B/z₀ + (r−1)(r−2) A²/(2z₀²) = 2A+3z₀² for A and B the first and second displacement coefficients. Finally t_e=1/(u z_e) and P=1/(u z₀), yielding the displayed formula. At r=3 the analytic order-s correction can contribute to 1/P and must be retained; at r=2 it can already affect the constant. The formula refines the local dimension gate, not the global comparison.
