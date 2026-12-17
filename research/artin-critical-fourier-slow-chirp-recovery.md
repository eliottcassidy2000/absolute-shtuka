# A slow chirp survives the critical Fourier read at an intermediate order

Use the notation of the [fixed-frequency second-order read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fa39e9698f47ff37d3584d4e3ed97ba3c00b47f/research/artin-wall-critical-fourier-second-order-periodic-read.md): T=log t, v=4/45, W(T)=e^(−2T)D(e^T), and the exponentially localized kernel k. Fix β>1, 0<α<1, ω>0 and a sufficiently small complex η. Let the count at large T be

    N(T)=floor(C e^(2T) T^(−β) [1+Re(η e^(iω T^α))]).

The smooth function inside the floor is eventually increasing, since the derivative of its relative oscillation tends to zero and the oscillation stays bounded away from −1. It defines the same kind of square-summable weights as in the fixed-frequency example. Then

    W(T)=2Cv/(β−1)·T^(1−β)
       + 2Cv/(ωα)·T^(1−β−α) Re(iη e^(iω T^α))
       + O(T^(−β)+T^(1−β−2α)).

The chirp is strictly below the leading term but strictly above the ordinary T^(−β) second term. No condition about real zeros of the fixed-frequency multiplier is needed. This is a population statement for the scalar model only.

## Derivation

The truncated squared mass is
`H(T)=−e^(−2T)N(T)+2∫_T^∞ e^(−2s)N(s)ds`, with endpoint/floor error O(e^(−2T)). In the oscillatory integral substitute y=s^α. The power in the new integrand is a constant times y^((1−β)/α−1), whose exponent is strictly less than −1. Two integrations by parts give

    ∫_T^∞ s^(−β) e^(iωs^α) ds
      = i/(ωα)·T^(1−β−α) e^(iωT^α) + O(T^(1−β−2α)).

The negative endpoint term in H costs only O(T^(−β)). As in the source, W=vH+k*μ. For the smooth count, the weighted density e^(−2s)N'(s) is O(s^(−β)); hence exponential localization bounds its k-convolution by O(T^(−β)), splitting at |s−T|=T/2. Replacing the smooth measure with the actual step count costs exponentially little: the weighted tail of their difference is O(e^(−2s)), and the same bounded-derivative and single-jump integration by parts for k applies. This leaves the stated coefficient entirely in the long tail.

## Reading the parameters

If η≠0 define the residual R(T) by subtracting the leading term. Then
`limsup log|R(T)| / log T = 1−β−α` (with log 0=−∞). The upper bound follows from the expansion; the envelope is attained along a sequence of chirp phases, proving the lower bound. Once α is known, rewrite the normalized residual in u=T^α. It is a real sinusoid plus o(1). Its long-time Fourier average at λ>0 is nonzero only at λ=ω, where it equals Cv iη/(ωα). Thus the exponent, frequency, phase and amplitude of this single chirp can be read from the exact scalar tail; no finite sample recovery is asserted.

This retains the first long-range phase before the localized read. In contrast with one fixed log frequency, the ratio of the tail term to the localized term now grows as T^(1−α), so the two mechanisms cannot cancel.
