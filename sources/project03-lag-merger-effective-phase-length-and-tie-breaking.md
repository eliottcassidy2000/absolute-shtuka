# Effective phase length resolves nominal quartic ties at the angle merger

The [moving-angle expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29ac7a4e733118ad03f7ec7bbaa804b68116e45f/sources/project03-moving-scale-lag-phase-rounding.md) and the [quartic merger law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60873804191e2aad05bb6c991a8ba4ac18136ef0/sources/project03-lag-quartic-phase-at-angle-merger.md) leave a first-order ambiguity when two distinct squared lattice phases have the same quartic penalty. Recenter the phase scale as well as the angle.

Use F(z)=(1+2z−z²)/4, z^N F(z)=R_N>0, and the actual continuous log-radius u_* defined by e^(Nu_*)max_θ |F(e^(u_*+iθ))|=R_N. Let
```
u_c = arsinh(1),     d_c = (-exp(u_c)) F'(-exp(u_c))/F(-exp(u_c)) = 1+1/sqrt(2),
L = N+d_c,           Λ = L²(sinh u_*−1),
Λ-lattice = 2π Z − (N+1)π.
```
For |Λ| bounded independently of N, the complete merger law with the improved error is
```
log min |z| = u_* + min_t [ (Λ+t²/2)² − max(Λ,0)² ]/(8 L^5) + O(L^−7).
```
The minimum is over the displayed lattice. The same expansion holds for each bounded t's root before minimizing, uniformly on compact Λ intervals.

**Proof.** In the exact angular square formula at θ=π+η, the loss is governed by (sinh u_*−1+η²/2+O(η⁴))² minus max(sinh u_*−1,0)². On substituting η=t/L its logarithmic deficit is the displayed numerator divided by 8L⁴, with error O(L⁻⁶). Here u_*−u_c=O(L⁻²), so the prefactor differs from 1/8 by O(L⁻²). Solve the modulus equation on this angular slice. Its u-derivative is L+O(L⁻²) for η=O(L⁻¹): the radial logarithmic derivative of F is even in η and changes by O(L⁻²) from its value at (u_c,π). Therefore the radial increment is the displayed leading term plus O(L⁻⁷). At the resulting radius, the argument is (N+1)π+Lη+O(L⁻³), since the analytic phase about the negative real value is odd in η, its linear correction differs from d_c by O(L⁻²), and the cubic term is O(L⁻³). The implicit argument derivative is L+O(L⁻²). The root on phase t thus has η=t/L+O(L⁻⁴), changing the radial formula by at most O(L⁻⁸). The original global localization from the angular square identity still bounds every minimizing t; no other root can win.

**Tie rule.** Suppose two adjacent distinct squared phases have a=t_1²/2<b=t_2²/2. Their leading penalties tie at λ₀=−(a+b)/2 in the variable λ=N²(sinh u_*−1). Holding λ at precisely λ₀ does **not** leave the roots tied: Λ−λ₀=2d_cλ₀/N+O(N⁻²)<0, so the root with the larger squared phase b wins by order N⁻⁶. Indeed its log-radius minus the other is (b−a)(Λ−λ₀)/(4L⁵)+O(L⁻⁷). The crossing is at λ=λ₀(N/L)²+O(N⁻²), with the sign decided outside that smaller window. For odd N the first distinct pair is t=0 and |t|=2π, so the leading tie λ₀=−π² selects the nonreal pair at that exact nominal value. This requires a parameter sequence giving that real R_N; it makes no claim that integral coefficient exponents hit the tie or that this gives a Skolem cutoff.
