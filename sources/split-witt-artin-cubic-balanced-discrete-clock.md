# A balanced discrete cubic clock with no sampling aliases

The [single-window cubic comparison](https://github.com/eliottcassidy2000/math/blob/c6ea55d0ac726c8160347e76dacf74f417115bf5/research/integer-valued-triangle-artin-cubic-one-clock-split-window.md) uses distinct sublinear powers to suppress exact integer-time aliases. Taking them close to one-half improves the finite-frequency discrepancy to O(N^(-1/2+epsilon)), without enlarging the leading log-time window.

Take any fixed 0<epsilon<1/2 and set a=1/2+epsilon, b=1/2−epsilon. For n>=2 set t_n=n+n^a and v_n=n^b. For a fixed lag s use the cubic comparison G(t_n+s) conjugate(G(t_n−v_n)) conjugate(G(v_n)). Its latest input is N+N^a+|s|. A fixed nondiagonal triple has phase
```
A n + A n^a + B n^b,   A=γ−η, B=η−κ.
```
If A is not an integer multiple of 2π, geometric sums of exp(iAn) are bounded, and partial summation applied to the remaining factor costs O_(A,B)(N^a). If A is a nonzero integer alias, compare the sublinear exponential sum to its integral with O_(A,B)(N^a) error by total variation. Its first derivative is eventually monotone, asymptotic to aA t^(a−1), so integration by parts costs O_(A,B)(N^(1−a)). If A=0 and B!=0 the same two estimates are O_B(N^b+N^(1−b)). In every nontrivial case the normalized error is O_(A,B)(N^(-1/2+epsilon)). The diagonal has the precise same signed cube as before.

Using a=b=1/2 would fail for an integer alias A and B=−A. Keeping these two powers distinct is not a numerical convenience; it is exactly what prevents cancellation of the sublinear drift. The square-root exponent here is a limit of this simple two-power estimate, not a lower bound on all clocks. The constants depend on the actual fixed frequency differences. For an absolutely summable response take a finite frequency cutoff, apply the estimate, then let the cutoff increase; this yields the exact limiting signed comparison but no uniform rate for unknown dense frequency clusters.

This improves the quantitative discrete readout after divisor location. It does not prove Artin positivity.
