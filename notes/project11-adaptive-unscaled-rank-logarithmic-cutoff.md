# Adaptive unscaled rank reads with a positive cutoff

The [original common-cell identity](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M39365.lean#L110-L115) identifies the rank of a difference with disagreement mass. In the [shifted-grid model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/224d946a21e8aad8e56c3152f58f4ef748165731), averaging origins reads \(G(h)=\mathbb E[\min(1,d/h)]\), \(d\in[0,1]\). Here the target is G, **not** the rescaled \(F(h)=hG(h)\) in the [earlier adaptive theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1835a893a518b5d62279697d951d4031ec9f1bbc). This supplies the positive-cutoff adaptive counterpart to the [fixed-width and zero-cutoff limits](https://github.com/eliottcassidy2000/math/commit/c781f36a7a4105d423d08b8654f8b0e34091f489).

Put \(L=\log(1/\alpha)>0\), \(S=\lceil L/\log 2\rceil\), supply endpoints on \([\alpha,1]\), and permit \(m\) adaptive interior exact reads. For worst-case uniform absolute error \(e_m\), set \(t=L/(m+1)\), \(A(t)=t/(e^t-1)\). Then
\[
 e_m\ge\frac{(1-A(t))(t+A(t)-1)}{2L}.
\]
For \(m>2S-1\),
\[
 e_m\le\frac{18L}{(\log 2)(m-2S+1)^2}.
\]
Thus the unscaled rank has adaptive error of order \(L/m^2\) once the read budget is large compared to the number of octaves. The lower bound is asymptotic to \(L/[8(m+1)^2]\) when \(t\to0\). This is a dependence on **logarithmic** width range, not the inverse cutoff. No optimal adaptive constant for that regime, or sharp upper bound for \(m\ll L\), is claimed.

## Lower bound using a log-uniform input

Run the algorithm on the law of \(d\) with density \(1/(Ld)\) on \([\alpha,1]\). A gap \([a,b]\) of log-width \(u\) has mass \(u/L\) and conditional mean \(d_*=(b-a)/u\). Replace that piece by a point mass at \(d_*\), or by a mixture at its endpoints, preserving mass and mean. Every sampled clipped moment is unchanged, so both alternatives give the same adaptive transcript. If finite support is required replace all other pieces by their common barycenters too. At \(h=d_*\) the two \(G\) values differ by \((1-A(u))(u+A(u)-1)/L\), from the clipping tent at its knot. The factors are nonnegative and increasing (differentiate \(u/(e^u-1)\) and \(u/(1-e^{-u})\)). A gap of \(u\ge t\) and half the indistinguishable separation yield the bound.

## Upper bound by local curvature in inverse width

In the coordinate \(x=1/h\) the target is \(H(x)=\mathbb E\min(1,dx)\), concave. Divide \([1,1/\alpha]\) into \(S\) octave shells \([a_j,b_j]\), with \(b_j/a_j\le2\), and write \(\rho_j=(b_j-a_j)/a_j\). Only the distance mass \(M_j=\mathbb P(1/b_j<d<1/a_j)\) bends the interior of this shell; these masses sum to at most one. Each such kink has slope drop \(d\le1/a_j\).

Bisect locally in \(x\), testing the midpoint sag. Stop if the sag is at most \(\epsilon/2\); a nonnegative concave chord defect vanishing at its endpoints is at most twice its midpoint value, so stopping yields error at most \(\epsilon\). At internal level \(l\) a split requires more than \(2\epsilon\,2^l/\rho_j\) of interior mass by the tent bound. Disjoint interiors bound the split count on that level by \(\min(2^l,\rho_j M_j/(2\epsilon\,2^l))\). Summing bounds the splits by \(3\sqrt{\rho_j M_j/(2\epsilon)}\) (if the argument of the square root is below one the root cannot split). Including all midpoint tests and shell boundaries costs at most
\[
 2S-1+3\sqrt{2/\epsilon}\sum_j\sqrt{\rho_j M_j}
 \ \le\ 2S-1+3\sqrt{2L/(\epsilon\log2)} .
\]
The inequality uses Cauchy–Schwarz and \(\rho_j\le\log(b_j/a_j)/\log 2\) for ratios at most two. Solve for the error to get the stated upper bound.

The shells are marked real widths, not discrete prime indices, and a recovered rank curve still forgets the named cells needed in the original proof.
