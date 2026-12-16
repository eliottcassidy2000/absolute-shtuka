# Where the Gaussian branch cube carries its variance

Use the [exact absolute moment rates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d85605812dcf658bd99359c124d363f4993e29dd/sources/gaussian-branch-cube-all-absolute-moment-exponential-rates.md) of the standardized branch count Z_d, in the Haar angular law. Write \(F(q)=\log \mathbb E|\sqrt2\cos(2\pi Y)|^q\) and \(L_d=d^{-1}\log|Z_d|\), with log zero interpreted as −∞. The previous result gives \(d^{-1}\log\mathbb E|Z_d|^q\to F(q)\) for all q≥1.

For \(a\in[(3/2)\log 2-1,\ (\log2)/2)\), the exact right-tail rate is
\[
 \lim_{d\to\infty}d^{-1}\log\Pr(L_d\ge a)
 =-\sup_{q\ge1}\{qa-F(q)\}.
\]
In particular, there are shrinking bands around
\[
a_* = F'(2)=\frac{1-\log2}{2}
\]
that carry asymptotically *all* the variance. Under the original probability law those same bands have probability
\[
\exp\big(-(1-\log2)d+o(d)\big).
\]
Thus unit variance is concentrated on \(|Z_d|=\exp(((1-\log2)/2+o(1))d)\), at a precise exponential rarity. These are not the all-pass outcomes: the [exact all-pass law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c602c8c384b82aa54e772e0a5a8ef047951d365/sources/gaussian-branch-hypercube-all-pass-and-fourth-moment.md) has probability \(1/[2(d+1)!]\), and even after multiplication by the maximum possible \(Z_d^2=2^d\) its variance contribution tends to zero superexponentially.

## Proof by tilting the same count, not changing the underlying frames

For q>1 define \(dP_q/dP=|Z_d|^q/\mathbb E|Z_d|^q\). Applying Markov's inequality under P_q with exponent ±δ gives exponential concentration of L_d at a_q=F'(q). For example its upper tail at a_q+ε has rate at most \(F(q+\delta)-F(q)-\delta(a_q+\epsilon)\), negative for sufficiently small δ>0; use q−δ>1 for the other side.

Returning to the original law, a band of radius ε about a_q has probability exponent between \(F(q)-q(a_q+\epsilon)\) and \(F(q)-q(a_q-\epsilon)\), by undoing the density on the band. Taking bands just to the right of a gives the right-tail lower bound; ordinary Markov gives the matching upper bound. The beta-integral formula for F gives \(F'(1)=(3/2)\log2-1\), \(F'(2)=(1-\log2)/2\), and \(F'(q)\uparrow (\log2)/2\) as q tends to infinity. Strict convexity follows because the Fourier factor has a nonconstant logarithm. These cover the stated open upper range, and taking q down to 1 handles its lower endpoint.

Finally F(2)=0 and \(\mathbb E Z_d^2=1\) exactly, so P_2 is simply the variance-weighted law. A slowly shrinking sequence of bands still has P_2 mass tending to one by the fixed-band concentration and a diagonal choice. The band bounds above then give the asserted probability exponent. This prices rare aligned branches in the Haar model of the common Gaussian frame, not a quantitative count of finite arithmetic rungs.
