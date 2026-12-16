# A sharp logarithmic envelope for the Gaussian determinant aperture

Continue the [fixed Gaussian mark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md) \(U^2=-4\) and the [finite aperture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6770ad234e5fdfbd89f3764f834a0187e27cdcdd/sources/two-anchor-gaussian-third-aperture-and-height-two-density.md). There is a sharp **metric height-versus-determinant exponent** as the height cap grows. This is about the continuous angle model; it is not a rate in the precision index.

For a reference angle \(\theta\), rotate a legal Gaussian cofactor \(\gamma\) to \((X,Y)=e^{i\theta}\gamma\). Its normalized height and determinant are
\[
h_\gamma=\max(|X|,|Y|/2),\qquad j_\gamma=|XY|/2.
\]
Let \(J_C(\theta)\) be the least normalized determinant among legal cofactors below height C. For Lebesgue-almost every angle,
\[
\limsup_{C\to\infty}\frac{-\log J_C(\theta)}{\log\log C}=1,
\qquad \liminf_{C\to\infty}J_C(\theta)\log C=0.
\]
In particular replacing \(1/\log C\) by \(1/(\log C)^{1+\eta}\), for any \(\eta>0\), cannot work along arbitrarily large apertures for almost every angle.

**Lower price bound (all integer cofactors allowed).** For a Gaussian integer of length R, \(j_\gamma=R^2|\sin(2(\theta+\arg\gamma))|/4\). The angular measure where \(j_\gamma<(\log R)^{-1-\eta}\) is \(O(1/(R^2(\log R)^{1+\eta}))\). There are \(O(n)\) integer vectors with \(n\le R<n+1\), by placing disjoint unit squares in a fixed-width annulus. The sum of the measures converges. Borel–Cantelli excludes these improvements for all sufficiently long vectors at almost every angle. The finitely many short vectors have positive determinants away from a countable set of angles. Since \(h_\gamma\le C\) implies \(R\le\sqrt5 C\), this bounds \(J_C\) below by \((\log(\sqrt5 C))^{-1-\eta}\) eventually.

**Matching upper price bound with a primitive cofactor.** Use \(\gamma=a+qi\) with \(10\mid q\) and \(\gcd(a,q)=1\). It is primitive, has even imaginary and odd real coordinate, and is nonzero at both primes above 5 since it is a rational unit mod 5. Multiplying by the marked Gaussian power preserves the parity convention and primitivity of the integral frame; away from 5 the power is invertible modulo any odd prime, and at 5 the unmarked conjugate prime does not divide the product. A sign makes the frame denominator positive. For each \(\epsilon>0\), apply the [Koukoulopoulos–Maynard Duffin–Schaeffer theorem](https://annals.math.princeton.edu/2020/192-1/p05) with \(\psi(q)=\epsilon/(q\log q)\) on multiples of 10 (discard finitely many q if needed), zero elsewhere. The required series is \(\epsilon\sum_{10\mid q}\varphi(q)/(q^2\log q)\), which diverges: \(\varphi(10n)\ge4\varphi(n)\), and \(\sum_{n\le x}\varphi(n)=3x^2/\pi^2+O(x\log x)\) by summing \(\varphi(n)=n\sum_{d\mid n}\mu(d)/d\). Dyadic blocks then give a divergent harmonic sum in the block index.

Consequently for almost every \(\theta\) with \(\cos\theta\ne0\), the number \(\alpha=\tan\theta\) has infinitely many such reduced fractions with \(|\alpha-a/q|<\epsilon/(q^2\log q)\). Smooth angle charts preserve null sets. For fixed \(\theta\), the rotated coordinates have \(X=\cos\theta(a-q\alpha)\), \(Y=q/\cos\theta+O_\theta(\epsilon/(q\log q))\). Hence \(j_\gamma\le(1+o(1))\epsilon/(2\log q)\) and \(h_\gamma\sim q/(2|\cos\theta|)\). Take the intersection for countably many positive \(\epsilon\) tending to zero and countably many positive \(\eta\) tending to zero. This yields both claimed limits.

**Interpretation.** Expanding a fixed aperture can buy arbitrarily large improvements, but the best metric subsequence has precisely a logarithmic envelope in the stated exponent sense. Finite lists at fixed C can be transported to the actual angular rotation by equidistribution. The proof does not exchange the order of the limits C and precision, give a shrinking-target rate along that deterministic rotation, or prove absolute descent.
