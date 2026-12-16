# A fixed quartic maximum gives a fractional lag correction

The [second-term formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9d43718a6076224f0ce050a797d225b28411052/sources/project03-signed-block-second-root-radius-term.md) holds without angular nondegeneracy. The [quartic merger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60873804191e2aad05bb6c991a8ba4ac18136ef0/sources/project03-lag-quartic-phase-at-angle-merger.md) and [integer flat landscapes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d6debcdbf41b187d50e80003438451fa7a9859d/sources/project03-prescribed-flat-lag-phase-landscapes.md) concern phase-grid costs. Here the *continuous maximizing angle itself* drifts by order $N^{-1/3}$ in a fixed block. This yields a strictly earlier fractional correction of order $N^{-7/3}$, not a quartic grid cost. This is only the characteristic-root stage of Project 03.

## Construction and asymptotic

Use a fixed polynomial F normalized to sum of absolute coefficients 1, with boundary maximum M<1, and let $s=-\log M$. Write $m(u)=\max_\theta\log|F(e^{u+i\theta})|$ and let $R_N$ be the least modulus of a solution of $y^N F(y)=1$. Suppose the only boundary maximizers have, in their local angle x, the expansions
$$
\log|F(e^{i(\theta_0+x)})|=\log M-cx^4+O(x^5),\qquad
\partial_u\log|F(e^{u+i(\theta_0+x)})|\big|_{u=0}=A+b x+O(x^2),
$$
with the same A,c and |b| at these maximizers, and c>0, b≠0. Then, with $K=3c(|b|/(4c))^{4/3}$,
$$
\log R_N=\frac{s}{N+A}-\frac{K s^{4/3}}{N^{7/3}}+o(N^{-7/3}).
$$

For an explicit fixed **real algebraic** polynomial, put $\alpha=\sqrt{3\sqrt2-4}$ and $U=4+3\sqrt2$. From $F_0(y)=2-8y^2-y^4=(U+y^2)(\alpha^2-y^2)$ form
$$
F_1(y)=(U+y^2)(y+\alpha)(1-\alpha y).
$$
Normalize $F_1$ as above. Up to an overall sign this replaces the single factor $y-\alpha$ by its reversed conjugate and leaves the boundary modulus unchanged before normalization. There are exactly two boundary maximizers, $y=\pm i$, because
$$
|F_0(e^{i\theta})|^2=81-8(1+\cos(2\theta))^2.
$$
Thus $c=16/81$. At ±i the summands of $F_1$ do not align: its constant term is positive real and the contribution of its positive linear coefficient is imaginary. So the normalized M is strictly below 1. For $F_0$ the angular derivative of the radial slope is zero at ±i by reflection about those angles. For $F_1$, its radial slope differs from that of $F_0$ by the negative Poisson kernel
$$
-\frac{1-\alpha^2}{1+\alpha^2-2\alpha\cos\theta}.
$$
This follows by differentiating the logarithm of $(1-\alpha y)/(y-\alpha)$ in the radial direction. Hence the new slopes A agree at ±i and the linear coefficients have opposite signs with magnitude $2\alpha(1-\alpha^2)/(1+\alpha^2)^2>0$. In fact $A=4/3-(1-\alpha^2)/(1+\alpha^2)$: the two boundary logarithmic derivatives of $F_0$ are $12/9=4/3$.

## Why the continuous drift comes before any phase-grid cost

Compactness confines the outer maximizers as $u\downarrow0$ to neighborhoods of the original ones. The local gain there, relative to $\log M+Au$, is $bux-cx^4+O(x^5+u x^2+u^2)$. Comparison with the value at x=0 gives $|x|=O(u^{1/3})$: for small x the negative quartic dominates whenever $|x|/u^{1/3}$ is sufficiently large. Rescale $x=u^{1/3}v$. Maximizing the resulting quartic $bv-cv^4$ on bounded v gives K and
$$
m(u)=\log M+A u+K u^{4/3}+o(u^{4/3}).
$$
The unique small positive solution $u_N$ of $Nu+m(u)=0$ exists by continuity and monotonicity of the circle maximum for this nonconstant polynomial. It is $s/N+O(N^{-2})$, and substitution gives the displayed expansion for $u_N$.

Every root has log-modulus at least $u_N$, by the maximum-modulus envelope. Conversely, let $y_0=e^{u_N+i\theta_N}$ be an actual maximizing point on that circle. Its angular stationarity makes $a_N=y_0F'(y_0)/F(y_0)$ real. In a uniformly valid neighborhood write $y=y_0e^w$ and solve
$$
Nw+\log(F(y_0e^w)/F(y_0))=i\phi_N,\qquad |\phi_N|\le\pi,
$$
choosing $\exp(i\phi_N)=(y_0^N F(y_0))^{-1}$. The same disk contraction as in the second-term argument gives $w=i\phi_N/(N+a_N)+O(N^{-3})$. The first term is purely imaginary, so a root has log-modulus $u_N+O(N^{-3})$. The uniform bound follows because F is bounded away from zero near the limiting maximizing set. This grid cost is smaller than the fractional term. The following version uses an integer block.

## A fixed integer block at every recurrence order

Put $P(y)=625y^4-16(1+y^2)^4$, $Q=P/(2y-1)$ and $G=(2-y)Q$. The division is exact in the integers by $P(1/2)=0$ and Gauss's lemma. The flip preserves boundary modulus:
$
|G(e^{i\theta})|=625-256\cos^4\theta.
$
Thus there are just two quartic maxima, $\pm i$. The increasing coefficient list of G is $(32,48,224,384,-290,-51,26,-12,8)$, whose absolute sum is 1075. For $F=G/1075$ we have $M=625/1075$, $c=256/625$, $A=17/5$ and $|b|=12/25$. Indeed the original slope is 4 at both maxima by the factorization on the circle, and the flip subtracts the Poisson kernel at $1/2$. Its values at $\pm i$ are $3/5$, and its derivatives there have opposite signs with magnitude $12/25$. At lag $N+j$ use coefficient $G_j1075^{N+j-1}$ in the original recurrence, for $0\le j\le8$. Its unsigned radius is 1075 and its reciprocal equation is $y^NF(y)=1$. This realizes the nonzero fractional term for integer coefficients at every $N\ge1$, with no tuning or subsequence.

Archive draws: the [radial Hermitian layer](https://github.com/eliottcassidy2000/math/commit/07a1c40f0169234a97903675e691e020a08da728) suggests retaining the radial germ after reading angular values; the [signed pencil](https://github.com/eliottcassidy2000/math/commit/1aeb87fe0beebf0d38eadd24acd4e34aed16014f) suggests testing a transformation invisible to the chosen observable, here reversal of one factor. The [March staircase phase compression](https://github.com/eliottcassidy2000/math/commit/834df1effe025ada8468e214b50c1be2386ae2af) motivates keeping the phase mark until after recentering. None of their claims is a substitute for the quartic expansion.
