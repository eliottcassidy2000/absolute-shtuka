# Which rare Gaussian branch counts carry the variance?

The [exact moment law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dfd6dc57b1076ce9628a9d3efe1a65d1c3ccc89a/sources/gaussian-branch-cube-exact-all-moment-exponents.md) locates the rare events responsible for the variance-one normalization. Use the same standardized branch count Z_d and let X_d=d⁻¹ log |Z_d|, interpreted as −∞ when it vanishes. Put ψ(q)=log E|√2cos(2πY)|^q. Then:

* The probability measure tilted by Z_d² concentrates exponentially around **X_d=(1−log 2)/2**.
* In the original probability measure, the upper tail at that point has exact exponential rate **log 2−1**.
* More generally, for ψ′(1)<x<(log 2)/2, the exact upper-tail rate is ψ(q)−qx, where the unique q>1 satisfies ψ′(q)=x.

Thus events with |Z_d| approximately exp(0.1534264 d) carry the variance: they occur at exponential rate exp(−0.3068528 d), in the shrinking-log-window sense described below. This quantifies how variance stays one even as the standardized count tends to zero in probability.

## Exponential tilt directly from the moment proof

Write L_d(q)=E|Z_d|^q. For q>1 define the tilted probability by density |Z_d|^q/L_d(q). For any small positive or negative h with q+h>1, its exponential test at h has expectation L_d(q+h)/L_d(q). The moment theorem gives the logarithmic rate ψ(q+h)−ψ(q). Differentiability at q and Chernoff's inequality therefore give exponential concentration under the tilt around x=ψ′(q). This step uses no distributional hypothesis about Fourier modes being independent.

For an original-measure upper tail at x=ψ′(q), Markov gives limsup d⁻¹log Pr(X_d≥x)≤ψ(q)−qx. For the reverse inequality tilt at q′>q, choose a small neighborhood of ψ′(q′) wholly above x, and undo the density on that neighborhood. The lower logarithmic rate is at least ψ(q′)−q′(ψ′(q′)+δ) for neighborhood radius δ. Let δ→0 and then q′↓q. This also gives the rate for two-sided windows about x when their radii tend to zero after taking the logarithmic asymptotic; the upper bound for such a window follows from Markov at x−δ.

The cosine moment ψ is strictly convex, since log|cos| is nonconstant under every finite tilt. It satisfies ψ′(1)=(3 log 2−2)/2 and ψ′(q)→(log 2)/2 as q→∞. At q=2, ψ(2)=0 and ψ′(2)=(1−log 2)/2, either by differentiating the beta integral or the gamma expression in the moment note. The tilt then has density exactly Z_d² because the variance is one. The tail theorem does not cover x=0: its optimizer would lie below q=1, for which the prior moment proof did not supply a matching rate.

As before this is a Haar-angle limit for each fixed dimension followed by d→∞, not a quantitative shrinking-target statement in the original synchronized precision index.
