# Project 04: the signed degree staircase and its limiting distribution

This is a calculation only on the real-valued premises of [original Project 04, M72190.lean, w405827](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M72190.lean#L10-L15), compared with the [fixed-degree normalization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/21e938a2c410f8a0edc3a02560aea0257e9676f3/sources/project04-serre-wb-fixed-degree-uniform-two-scale-cutoff.md) and [first-order degree sawtooth](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0929dfa1f359486d3b8fef8f17174aaf87794ea/sources/project04-integer-degree-frontier-sawtooth.md). It does not model counts of elliptic curves, prime realizations, or arithmetic degrees in the source.

Let \(t=\log A,\ D=(A/10^{30})^{1/7},\ n=\lfloor D\rfloor,\ \theta=D-n\). Write \(x_D,x_n\) for exact real log-cutoffs at degrees \(D,n\). Write \(y_D\) for the no-feedback, leading-height cutoff defined by \(F(y_D)=G(t,D)\) in the fixed-degree normalization, where \(F(x)=x-240\log x\) and \(G\) retains \(w_0(D)=1+1/(2D^2)\). Let \(\gamma=1200/7\).

## The two corrections mostly oppose one another

Uniformly in the position \(\theta\) in a degree rung,
\[
 D(1-240/y_D)(x_n-y_D)
    = \frac1{20}-360\theta+O\!\left(\frac{\log t}{t}+\frac1D\right).
\]
Thus \(x_n>y_D\) once \(\theta\) is separated below \(1/7200\), and \(x_n<y_D\) once it is separated above that value. Over integers \(A\le X\) (or over real \(A\) with ordinary length measure) the fraction above \(y_D\) tends to **1/7200**. The rescaled signed correction converges to the uniform law on \([1/20-360,1/20]\). This is a distribution in the external parameter \(A\), not a prime probability.

Proof: the finite-height correction at \(D\) gives
\[
 D(1-240/y_D)(x_D-y_D)
 =120D\log(1+r(D)/y_D)+o(1)
 = 60/(7\gamma)+O(\log t/t)=1/20+O(\log t/t).
\]
The published degree sawtooth supplies \(360\theta\) for the opposing correction to this precision. The fractional parts of \(D\) are uniform: each complete rung has \(dA=7\cdot 10^{30}(n+\theta)^6d\theta\), which tends after normalization to uniform density in \(\theta\). The final partial rung has relative mass \(O(1/D)\). Passing to integer \(A\) costs \(O(D/X)\) in counts normalized by \(X\), since each rung contributes at most a bounded endpoint rounding error. A moving threshold can be sandwiched between two constant thresholds, proving the stated limit.

## Next order of the degree-loss law

Keep the exact inverse derivative rather than expanding all the powers of \(1/t\). Then
\[
 (1-240/x_D)(x_D-x_n)
 =\frac{360\theta}{D}+\frac{180\theta^2-\theta/20}{D^2}
   +O\!\left(\frac{\log t}{tD^2}+\frac1{D^3}\right)
\]
uniformly. Indeed, subtract the two exact root equations \(F(x_d)=120t+360\log d+\text{constant}+120\log W(t,d,x_d)\). The log-degree difference contributes the \(360\theta\) and \(180\theta^2\) terms. In the normalized height \(W=w_0+w_1/x+O(e^{-t}/x)\), the \(w_0\) difference is \(O(D^{-3})\); the dependence on the \(x\) change is \(O(1/(D^2t))\). At the shared value \(x_D\), the degree dependence in \(w_1/x_D\) is
\[
 \frac{\theta(1-\log D-80)}{2D^2x_D}+O(D^{-3}),
\]
so multiplying the log difference by 120 contributes \(-\theta/(20D^2)\) to leading order. Taylor for \(F\) costs \(O(1/(D^2t^2))\).

For a quantitative distribution, put \(Y=D(1-240/x_D)(x_D-x_n)/360\), \(g(u)=u^2/2-u/7200\), \(D_X=(X/10^{30})^{1/7}\), and \(\Theta=\{D_X\}\). For a fixed interior threshold \(0<u<1\), uniformly on compact subintervals,
\[
 \Pr_{A\le X}(Y\le u)
 =u+\frac7{D_X}\left(\min(u,\Theta)-u\Theta
       +\frac{u^2-u}{2}-\frac{g(u)}6\right)+o(D_X^{-1}).
\]
Only \(A\ge10^{30}\) are sampled; either real length or integer counting gives the same expansion. In a complete rung, invert \(Y=\theta+g(\theta)/D+o(D^{-1})\), so the threshold in \(\theta\) is \(u-g(u)/n+o(1/n)\). The uncorrected rung numerator is \((n+u)^7-n^7\), and the correction is \(-7g(u)n^5+o(n^5)\). Sum and use \(\sum_{j<N}j^6=N^7/7-N^6/2+O(N^5)\), \(\sum_{j<N}j^5=N^6/6+O(N^5)\). The final partial rung supplies the \(\min(u,\Theta)-u\Theta\) term. This is an endpoint effect that survives even after removing all the logarithmic inverse corrections.
