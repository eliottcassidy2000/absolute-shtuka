# Exact upper-tail exponents and the Gaussian cube's variance carriers

Let \(Z_d\) be the variance-one centered Gaussian branch count in the [common Haar model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dfd6dc57b1076ce9628a9d3efe1a65d1c3ccc89a/sources/gaussian-branch-cube-exact-all-moment-exponents.md). Using the exact moment exponents, we can locate the rare events that carry its variance and price a whole range of exponential upper tails without assuming the branches are independent.

Write \(W_d=d^{-1}\log|Z_d|\) (set it to \(-\infty\) when \(Z_d=0\)), and
\[
\Lambda(q)=\log\mathbb E|\sqrt2\cos(2\pi Y)|^q,\qquad Y\sim{\rm Unif}[0,1].
\]
For each \(q>1\), let \(x_q=\Lambda'(q)\) and \(I_q=q x_q-\Lambda(q)\). Then
\[
\lim_{d\to\infty}d^{-1}\log\Pr(W_d\ge x_q)=-I_q.
\]
This parameterizes the upper tail for \(3\log 2/2-1<x<(\log2)/2\), since \(\Lambda'\) is strictly increasing (its derivative is the variance of the nonconstant log-amplitude under tilt) and has these endpoint limits. The left endpoint follows by integrating \(\cos t\log\cos t\) on \([0,\pi/2]\) with \(u=\sin t\), and the upper limit is the essential supremum of the log-amplitude.

**Tilt proof.** For each q let \(d\mathbb P_{d,q}=|Z_d|^q d\mathbb P/\mathbb E|Z_d|^q\). Under this tilt, \(W_d\) concentrates exponentially at \(x_q\). Indeed for an upper deviation \(x_q+\varepsilon\), Markov with a small positive \(s\) gives logarithmic rate at most \(\Lambda(q+s)-\Lambda(q)-s(x_q+\varepsilon)<0\). For the lower deviation use \(q-s>1\) and rate at most \(\Lambda(q-s)-\Lambda(q)+s(x_q-\varepsilon)<0\). The linked moment theorem supplies each limit without needing asymptotics for a moving q. The upper bound at \(x_q\) is the ordinary q-Markov bound. For the lower bound, take \(q'>q\) and a small interval around \(x_{q'}\) entirely above \(x_q\). Its \(\mathbb P_{d,q'}\)-mass tends to one, and untilting costs at most \(\exp(d q'(x_{q'}+\varepsilon))\) there. Send \(\varepsilon\downarrow0\), then \(q'\downarrow q\), to match the upper bound. This uses no assumptions on lower tails near zero.

**Variance scale.** At q=2 we have \(\Lambda(2)=0\) and
\[
x_2=(1-\log2)/2,\qquad I_2=1-\log2.
\]
For instance the derivative follows by differentiating the beta-integral moment formula, using \(\psi(3/2)-\psi(2)=1-2\log2\). Because variance is exactly one, the q=2 tilted mass is literally the fraction of the second moment carried by an event. For every fixed \(\varepsilon>0\), exponentially close to all the variance comes from
\[
e^{d((1-\log2)/2-\varepsilon)}
   \le |Z_d|\le
 e^{d((1-\log2)/2+\varepsilon)}.
\]
The probability of this band has logarithmic rate approaching \(-(1-\log2)\) as the band shrinks: untilting bounds it above and below by the exponent \(2x_2\) with error at most \(2\varepsilon\), using its tilted mass tending to one. At the central threshold itself the upper-tail formula gives decay base \(2/e\) per added branch. Thus the variance-one normalization does not merely retain variance while typical values collapse; it selects an explicit exponentially large amplitude on an explicitly rare scale.

These statements take the Haar law at each finite dimension first. They do not give arithmetic equidistribution estimates uniform in d or a fixed-rung tail bound.
