# Seventh-order lag phase selects the winner at the effective tie

Use the [effective phase scale](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad2360a4660715448d6206fcc36cfc28181ac9ae/sources/project03-lag-merger-effective-phase-length-and-tie-breaking.md): (L=N+1+1/\sqrt2), (Lambda=L^2(\sinh u_*-1)), and (t\in 2\pi\mathbf Z-(N+1)\pi). For each bounded lattice phase put (a=t^2/2), (A=Lambda+a), and (B=\max(Lambda,0)). The corresponding root has log modulus
```
u_t = u_* + (A²−B²)/(8L⁵)
          − [A a²/3 + Λ(A²−B²)]/(8L⁷) + O(L⁻⁸).
```
The error is uniform for bounded phases and Λ. At an adjacent-phase tie with a<b, the crossing is
```
Λ_cross = −(a+b)/2 + (a²+b²)/(12L²) + O(L⁻³).
```
In particular at the exact leading tie in the **effective** coordinate, the larger squared phase still wins, now by ((b-a)(a^2+b^2)/(48L^7)) to first order. This is separate from the order (N^{-6}) effect of using (N) instead of (L).

## Expansion

At angle π+η the exact angular identity from the moving-angle proof gives the logarithmic deficit
```
log M(u*) − log |F(e^(u*+i(π+η)))|
 = [(s−cos η)² − (s−1)_+²]/[4(1+s²)] + O(L⁻⁸),
```
for (s=\sinh u_*=1+Lambda/L^2), (eta=O(L^{-1})). The error here comes from the second power in the logarithm of the squared modulus. For the root labeled t, the effective phase argument gives (eta=t/L+O(L^{-4})); using (t/L) changes the logarithmic angular deficit by (O(L^{-7})), because its angular derivative is (O(L^{-3})). Now
```
s−cos(t/L) = A/L² − a²/(6L⁴) + O(L⁻⁶),
1/[4(1+s²)] = (1−Λ/L²)/(8) + O(L⁻⁴).
```
Substitution gives the displayed expression after radial division by (L+O(L^{-2})). The relative error from this division is (O(L^{-3})), contributing only (O(L^{-8})) to the log radius. The displacement of the radial variable in the division is (O(L^{-5})), so it also does not affect the seventh-order term.

At (Lambda_0=-(a+b)/2), the two squared penalties coincide and (A_b=-A_a=(b-a)/2). Subtract the two expansions:
```
u_b−u_a = (b−a)(Λ−Λ₀)/(4L⁵)
          − (b−a)(a²+b²)/(48L⁷)
          + O(L⁻⁸)
```
in an (O(L^{-2})) neighborhood of (Lambda_0). There is one crossing there for large N: the analytic modulus and phase equations on this split-side neighborhood have derivatives (L+O(L^{-2})) in their respective local variables; the same Taylor expansion differentiated in Λ gives (d(u_b-u_a)/d\Lambda=(b-a)/(4L^5)+O(L^{-7})>0). All other squared phases have a strictly larger leading penalty near an adjacent tie. Conjugate roots are understood to have the same modulus.

For the odd-N first crossing, (a=0,b=2\pi^2), this specializes to (-\pi^2+\pi^4/(3L^2)+O(L^{-3})). This is a real-parameter root estimate; it does not assert that an integral recurrence hits the exact crossing or bound its zero set.
