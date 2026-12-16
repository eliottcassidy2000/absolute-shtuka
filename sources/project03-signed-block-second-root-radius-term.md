# Project 03: the second root-radius term for an arbitrary fixed signed block

The [three-lag envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcff0c67b38c16b73a52927e878ba5e8c5cb889c/sources/project03-three-lag-root-interference.md) recovers the first term near a nonreal maximizing phase. The [Rudin–Shapiro note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/700b571de667e1377c3d574cd667dd29f4f30e51/sources/project03-rudin-shapiro-growing-lag-root-gap.md) separates the whole block from every pair. The next term is determined by a single radial derivative, but it must be taken at the right boundary maximizer. This is still the characteristic-root chart in [M65044](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L9-L61), not a Skolem cutoff.

Let F be a fixed nonzero complex polynomial with sum of coefficient magnitudes 1. Put M=max_|ζ|=1 |F(ζ)|, assume M<1, write s=−log M and set
$$
a_*=\max_{|\zeta|=1,\ |F(\zeta)|=M}\operatorname{Re}\frac{\zeta F'(\zeta)}{F(\zeta)}.
$$
Let R_N be the least modulus among solutions of $y^N F(y)=1$. Then
$$
\log R_N=\frac{s}{N}-\frac{s a_*}{N^2}+o(N^{-2}).
$$
If every boundary maximizer is nondegenerate as a local maximum in angle, the error is $O(N^{-3})$. No restriction on the congruence class of N is needed; the argument works at a nonreal phase. In the original recurrence coordinate $y=\rho/z$, the largest root modulus is $\rho/R_N$.

## Both inequalities

**A root at the selected phase.** At a maximizing ζ, the logarithmic derivative $a=\zeta F'(\zeta)/F(\zeta)$ is real, since the angular derivative of log modulus vanishes. Put $y=\zeta e^w$. Fix a local analytic log $L(w)=\log(F(\zeta e^w)/F(\zeta))$ with $L(0)=0$, and choose $C_N$ so that $\exp C_N=(\zeta^N F(\zeta))^{-1}$, with imaginary part in $[-\pi,\pi]$. We have $\operatorname{Re} C_N=s$ and uniform boundedness. For large N, the map $w\mapsto(C_N-L(w))/N$ maps a fixed-radius-over-N disk about zero to itself and contracts there, by the bounded derivative of L. Its fixed point solves the exact equation. Since $L(w)=a w+O(w^2)$, it satisfies $w=C_N/(N+a)+O(N^{-3})$. Taking ζ with $a=a_*$ gives the upper bound including the stated second coefficient.

**No smaller root beats it.** Every root has modulus at least 1 by the coefficient-magnitude normalization (and strictly larger than 1 because M<1). The first part implies $u=\log R_N=O(1/N)$. For small nonnegative u let $m(u)=\max_\theta\log|F(e^{u+i\theta})|$. Then $m(u)=\log M+a_*u+o(u)$. The lower bound comes from holding a maximizing angle with slope $a_*$ fixed. For the upper bound, compactness brings any maximizing angles for $u\to0$ arbitrarily near the boundary maximizing set. In neighborhoods of that set F is nonzero; the radial Taylor expansion has uniform quadratic remainder there, and the coefficient of u is at most $a_*+o(1)$ on the maximizing angles. At a least-modulus root,
$$
0=Nu+\log|F(y)|\le Nu+m(u),
$$
which yields the claimed lower bound. If the boundary maxima are nondegenerate, the implicit function theorem continues their finitely many critical angles smoothly into the outer circles, so $m(u)=\log M+a_*u+O(u^2)$; the same inequality then gives the cubic remainder.

## An explicit improvement to the three-lag asymptotic

For $F(y)=(1+2y-y^2)/4$, the boundary maximizing angles are precisely $y=\pm i$, with nondegenerate maxima. At both of them $yF'(y)/F(y)=1$. Thus the three-lag integer family has
$$
\log(2/r_N)=\frac{\log\sqrt2}{N+1}+O(N^{-3}),
$$
where $r_N$ is the characteristic-root house. The shift by one is genuine: it was hidden inside the earlier $O(N^{-2})$ error. A fixed bank of pair constraints still cannot see it in that scale. If different coherent blocks tie in boundary magnitude, comparing just their leading gap misses the radial derivative; choosing the correct maximizer only becomes visible one order later.

Archive draws: [four-tournament frequency compression](https://github.com/eliottcassidy2000/math/commit/834df1effe025ada8468e214b50c1be2386ae2af) motivates retaining phase after a leading norm read; [the signed tournament pencil](https://github.com/eliottcassidy2000/math/commit/1aeb87fe0beebf0d38eadd24acd4e34aed16014f) warns that a richer-looking label can still be an old invariant, so the radial derivative is identified explicitly; [the radial Hermitian layer](https://github.com/eliottcassidy2000/math/commit/07a1c40f0169234a97903675e691e020a08da728) suggests separating radial continuation from the angle constraint. No tournament spectral or Hermitian theorem is needed here.
