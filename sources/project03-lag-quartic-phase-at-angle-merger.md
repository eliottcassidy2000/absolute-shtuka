# The lag phase correction becomes quartic at the angle merger

At the edge of the [moving-angle phase law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29ac7a4e733118ad03f7ec7bbaa804b68116e45f/sources/project03-moving-scale-lag-phase-rounding.md), the two maximizing angles merge at π and the positive quadratic curvature disappears. In the transition window the correction to the log of the least root modulus is of order N⁻⁵, not N⁻³.

Let F(z)=(1+2z−z²)/4 and let R_N>0 be the right-hand side of z^N F(z)=R_N. Write M(u)=max_θ |F(exp(u+iθ))|. Define u_* by exp(Nu_*)M(u_*)=R_N, with the actual envelope on either side of the merger. Put λ=N²(sinh u_*−1), and suppose |λ|≤A for a fixed A. Uniformly in that window,

```
log min|z| = u_* + (1/(8N^5)) min over t∈2πZ−(N+1)π
                    [(λ+t²/2)² − max(λ,0)²] + O_A(N^−6).
```

This uses a real positive right-hand side. It also applies to integer q with R_N=2^q if that q happens to lie in the transition window; it makes no assertion that such integers occur at any prescribed N.

## Proof

For r=e^u the exact angular identity is
```
|F(r e^(iθ))|² = (1+r²)²/8 − (r²/4)(cos θ + sinh u)².
```
In a compact neighborhood of the critical u, the smallest achievable absolute value of cos θ+sinh u is max(sinh u−1,0). Let θ=π+t/N with bounded t. The exact identity and uniform Taylor expansion give
```
log M(u_*) − log|F(exp(u_*+iθ))|
 = [(λ+t²/2)² − max(λ,0)²]/(8N^4) + O_A(N^−6).
```
Indeed the prefactor in logarithmic modulus is 1/(4 cosh² u_*), equal to 1/8 up to O_A(N⁻²). The maximum modulus principle and strict increase of r^N make u_* a global lower bound on every root radius.

At θ=π the value F(−r) is real negative near the merger. Uniformly for bounded t, choose the analytic argument centered at π, so the argument of the left side at (u_*,π+t/N) is (N+1)π+t+O_A(N⁻¹). First solve the modulus equation locally for u as a function of θ. Its radial derivative is N+O_A(1), hence the necessary u increment is the above logarithmic angular deficit divided by N, up to O_A(N⁻⁶). On this modulus locus the argument is strictly increasing in θ with derivative N+O_A(1), by analyticity near the nonzero value F(−r) and implicit differentiation. Therefore for each bounded lattice t there is an actual root at angular coordinate t+O_A(N⁻¹), which changes the N⁻⁵ correction by only O_A(N⁻⁶).

One bounded t gives a root at radius u_*+O_A(N⁻⁵); any minimizing root then has angular deficit O_A(N⁻⁴) on its own circle. The same exact square identity forces |cos θ+sinh u|=O_A(N⁻²), hence θ=π+O_A(N⁻¹). Thus its scaled angle is also within O_A(N⁻¹) of a bounded t on the same lattice, and comparing those branches proves the claimed minimum.

At λ=0, odd N has an exact negative real root at the envelope. For even N the lattice misses zero and the first correction is π⁴/(32N⁵). On the split side λ<0 the optimization chooses the allowed t²/2 closest to −λ. This is an angular phase law, not a zero-set bound for the recurrence.
