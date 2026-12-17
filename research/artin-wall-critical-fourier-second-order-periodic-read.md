# The second critical Fourier term recovers slow log-periodic counts

The [critical Fourier converse](https://github.com/eliottcassidy2000/math/blob/c5bf65a3010f3c9ae2007283f202661c6d366f0b/research/artin-wall-critical-fourier-tauberian-truncated-second-moment.md) proves the leading decay sees squared mass, not raw counts. In its oscillating counterexample, the next order does recover a slow periodic oscillation, with an explicit Fourier multiplier. This is an exact scalar population statement.

Use T=log t, v=4/45, g(x)=exp(−2x) K(exp x), k(x)=g(x)−v·1_(x≤0), and W(T)=exp(−2T)D(exp T) as in that note. Put beta=γ+1>1. For fixed ω>0 let the raw count for large T be

    N(T) = floor(C exp(2T) T^(−beta) [1+Re(η exp(iωT))]).

Here η can be complex with sufficiently small modulus that the function inside the floor is eventually increasing; this specifies a positive square-summable weight sequence, with arbitrary finitely many initial entries. Define k_hat(ω)=∫ k(x)exp(−iωx) dx. Then

    W(T) = [2Cv/(beta−1)] T^(1−beta)
       + C T^(−beta) [ 2 k_hat(0)−v
                   + Re(η (2+iω) (k_hat(ω)−v/(iω)) exp(iωT)) ]
       + O(T^(−beta−1)).

In particular the multiplier is nonzero whenever 0<ω<v/||k||₁. Thus the same leading decay can hide any sufficiently small oscillation, but the next term determines its amplitude and phase at every fixed frequency in this range. This does not claim nonvanishing at all frequencies.

## Proof

First replace the integer count by its smooth model N₀. The truncated squared mass H(T) obeys, away from jump endpoints,

    H(T) = −exp(−2T)N(T) + 2 ∫_T^∞ exp(−2s) N(s) ds.

The floor costs O(exp(−2T)); at an endpoint the mass of the one atom is at most exp(−2T) as well. Twice integrating the oscillatory integral by parts gives ∫_T^∞ s^(−beta)exp(iωs) ds = −T^(−beta)exp(iωT)/(iω) + O(T^(−beta−1)). Hence H has leading coefficient 2C/(beta−1), constant next coefficient −C, and oscillatory next coefficient −Cη(2+iω)/(iω). The expression for W is vH plus convolving k with μ, the weighted counting measure.

For N₀ the weighted measure has density exp(−2s)N₀′(s). This equals C s^(−beta)[2+Re(η(2+iω)exp(iωs))]+O(s^(−beta−1)). Convolving with the exponentially localized k preserves the constant and multiplies the oscillatory component by k_hat(ω), up to O(T^(−beta−1)): use the mean value bound on |T−s|≤T/2 and exponential bounds on the complement. Initial entries also contribute exponentially small error.

To justify replacing the integer count in this convolution, the signed difference of its weighted measure and the smooth one has a tail bounded by O(exp(−2s)), by the H identity. Globally each measure is finite. On s<T/2 the kernel is exponentially small. On s≥T/2 integrate by parts against the difference of tails: k is locally absolutely continuous away from its one jump and has bounded derivative on the real line off that jump. Indeed at negative x this follows from the Taylor expansion K(y)=v y²+O(y⁴) at zero; at positive x use the Fresnel leading term for the characteristic function and the integration-by-parts bound for its derivative. In detail, for φ(y)=∫₀¹ exp(iyu²)du, 2yφ′(y)=exp(iy)−φ(y); hence φ′=O(y^(−1)), while |φ| is bounded below by a positive constant times y^(−1/2) at large y. The derivative of exp(−2x)K(exp x) is therefore bounded on the tail. There are no real zeros of φ by the Fresnel positivity used in the critical notes. Multiplying the bounded derivative by the exponential tail and including the jump costs O(exp(−T)). This gives the displayed expansion with integer weights.

Finally |k_hat(ω)|≤||k||₁<v/ω in the stated range, so division by the multiplier is legitimate. C comes from the leading term once beta is known. To measure η from the exact W, subtract the leading term, multiply the residual by T^beta/C, and take its long-time Fourier average against exp(−iωT); the constant averages to zero, the conjugate wave averages to zero, and the remainder O(1/T) averages to zero. Twice that average divided by the multiplier recovers η. The same computation handles a fixed finite trigonometric polynomial of such slow frequencies by linearity.
