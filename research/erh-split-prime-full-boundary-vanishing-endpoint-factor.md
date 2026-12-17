# Split-prime hard windows: the entire boundary line removes the fixed endpoint factor

This refines [the local-germ hard-window proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a087f2b9c9761d1f28473172b98922d4a2c3ca0/research/erh-split-prime-window-logarithmic-error-from-local-analyticity.md) for a fixed Galois number field L/ℚ of degree n. It is a source-level analytic reduction, not a new prime number theorem, a uniform discriminant estimate, or a Lean verification.

Let μ put mass 1/p at log p for each unramified completely split prime, and ν=1_[1,∞)(t) dt/(nt). Then

    sup_{b≥a} | μ([a,b]) − (1/n) log(b/a) | = o_L(1/a).

Consequently if b_*(a) is the first upper logarithmic endpoint at which the mass reaches at least one, then b_*(a)=e^n a+o_L(1). In prime coordinates the first crossing is x^(A e^n)(1+o_L(1)) when a=A log x, A>0 fixed. For every fixed h>0 the mass between log endpoints a and a+h is h/(na)+o_L(1/a).

## 1. Which extra information is used

The logarithmic Euler product gives nΦ(z)=log ζ_L(1+z)−H(z), where Φ is the Laplace transform of μ. At unramified primes all residue degrees coincide (the extension is Galois); only completely split primes contribute a first-power term. All other prime-power terms give an absolutely convergent holomorphic correction on Re z>−1/2; the finitely many ramified prime factors have holomorphic logarithms locally along Re z=0. The pole at 1 is exactly canceled by the logarithm of the transform of ν, as in the linked note.

Away from 0 the entire imaginary-axis continuation follows from ζ_L(1+iτ)≠0 for τ≠0. For completeness, its Euler product for σ>1 has nonnegative logarithmic coefficients, so 3+4 cos θ+cos 2θ≥0 gives ζ_L(σ)^3 |ζ_L(σ+iτ)|^4 |ζ_L(σ+2iτ)|≥1. If the first shifted factor vanished at 1+iτ, the simple pole in the unshifted factor and regularity at 1+2iτ would make the product O(σ−1), a contradiction. No quantitative strip is needed. Thus the Laplace transform of μ−ν is holomorphic locally at every point of the imaginary axis, with the logarithm continued from the right.

## 2. The bandwidth calculation

Fix an even nonnegative Schwartz function K, positive near zero, integral one and compact Fourier support. For R≥1 put K_R(t)=R K(Rt). For every fixed R, K_R*(μ−ν) is Schwartz by the compact-support Fourier argument in the linked note. Also (K_R*ν)(T)∼1/(nT) as T→∞ by localization. For each fixed R, positivity therefore bounds the μ- and ν-mass of every interval of length 1/R near T by C/(nRT) once T≥T_0(L,R). Here C is independent of R: cover the interval by a fixed number of scaled neighborhoods where K_R≥cR.

Smoothing an interval indicator adds endpoint errors bounded by the two rapidly decreasing tails of K at scaled distances from its endpoints. Near an endpoint e, use intervals of length 1/R and the uniform coefficient in the previous paragraph; their total bound is C_K/(nRe). On t<e/2 use rapid decay and the cumulative O_L(log(e+2)) bound. The smoothed signed error integrated from a to b is O_{L,R,M}(a^(-M)) for each M≥1, uniformly for b≥a. Thus
     
    limsup_{a→∞} a sup_{b≥a} |μ([a,b])−ν([a,b])| ≤ C_K/(nR).

Send R→∞ only *after* taking the limsup. This order of limits is what avoids a zero-free region and explains why the proof does not supply a specified shrinking rate. Taking b=e^n a±ε for any fixed ε>0 proves the first-crossing claim by monotonicity.

## 3. Entire correction, still no endpoint sign

Boundary analyticity, even an entire signed correction and any prescribed finite Taylor agreement at zero, cannot force a sign at b=e^n a. Add a sufficiently small signed density η e^(−t²) cos(t) to ν for t≥2, using a smooth cutoff that equals one for t≥3. Positivity remains for small |η|, and the added Laplace transform is entire by Gaussian decay. Along a=2πj or a=(2j+1)π, the integral over [a,e^n a] has opposite signs: after t=a+u/(2a), divide by e^(−a²)/(2a); dominated convergence gives respectively +1 and −1. For any M, cancel the added Taylor derivatives of orders 0 through M by adding M+1 compact smooth bumps inside (1,2). Choose disjoint sufficiently narrow bumps around distinct sites; their moment matrix tends to a Vandermonde and is invertible. Scale η down further for positivity. Those bumps never change the endpoint calculation for a>3. The actual split-prime endpoint sign is not inferred from this model.
