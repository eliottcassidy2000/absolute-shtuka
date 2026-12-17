# The real part of the uniform Artin phase has quadratic decay at grid resonance

Use the [group-average assembly](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce746c955219699c4d58f5ddfd3dfb1f17be19dd/research/artin-uniform-bin-group-average-and-global-phase-gain.md), with the same pinned arithmetic hypotheses and common normalizer. Write h=Δ, X=Rh, u=2εT, b(x)=u/(u+x), and F(x)=c_r b(x) on bin r, where c_r=f(rh)/b(rh) is nonnegative and decreasing. Let barψ denote the group mean, and let γ≠0 obey γh∈2πZ. If barψ is real, the coefficient of hH(|G|+1)(c₁⁻²+c₁⁻¹) can be taken to be

    7/2 + (27/32) B |barψ|/(γ² u²),

where B is the same local normalization constant (4 exp(1/16) cosh²(3/64)). In fact the real Fourier component at resonance is nonnegative, and bounded by F(0)/(γ²u); the previously available absolute bound was 2F(0)/|γ|. For a complex barψ, this improvement applies to its real part; the imaginary part in general still has order 1/|γ|. This is a paper estimate on the pinned grid, not a Lean replay.

## Use the fact that every bin has the same boundary phase

The claim is trivial for no bins. On a single bin [a,a+h], sine vanishes at both ends and cosine equals one. Two integrations by parts give
```
∫ b(x) cos(γx) dx = γ⁻² ∫ b''(x)(1−cos(γx)) dx.
∫ b(x) sin(γx) dx = γ⁻¹ ∫ (−b'(x))(1−cos(γx)) dx.
```
Here and below the integrals in each line are over that bin. In particular the cosine is nonnegative. Multiplying by c_r and summing gives the rough upper bound 2F(0)/(γ²u); to get the stated factor one, note that also ∫ b'' cos(γx)≥0 on each bin, by the identical integration-by-parts identity with b replaced by b'' and b''''>0. Thus ∫ c_r b''(1−cos)≤∫ c_r b''≤c₀∫₀^∞ b''=F(0)/u. The exact group assembly multiplies this by B/2; with uF(0)≤(27/16)H this gives the displayed extra coefficient.

For contrast the sine component is genuinely first order. Along |γ|→∞ on the same fixed grid, its exact coefficient after multiplication by γ tends to Σ_r c_r(b(a_r)−b(a_r+h)), which is positive whenever any c_r is positive. The omitted cosine integral of −b' tends to zero on the finite interval (or apply the same endpoint identity to −b'). The real-versus-imaginary distinction is therefore necessary, not an artifact of the upper bound.

## An exact sign consequence

If the group mean is real and nonpositive, the oscillatory contribution cannot increase the tolerance at these frequencies, because the cosine transform is nonnegative. The coefficient 7/2 is then valid with **no** correction even when the mean is nonzero. The pinned arithmetic grid already provides the necessary phase alignment; changing bin widths can destroy it. No sign or resonance assumption is made about the actual Lean caller here.
