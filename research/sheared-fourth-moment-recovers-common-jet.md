# Recovering the common marked jet from a sheared fourth moment

The [two-prime supercritical Haar coefficient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2386eb7093da31172481298f4c9b4f0c5527ea1/notes/supercritical-haar-multiplier-exact-coefficient-and-prefix.md)
can remember more than two separating examples. A family of marked, determinant-one
shears gives an **exact decoder of the entire old jet** from a single moment
order. This is a benchmark for marked observers, not a reconstruction of
the released analytic object or a bound on the fixed arithmetic slope.

Let \(p,q\) be distinct primes and \(J=p^a q^b\). Write the marked prefixes as the
one CRT class \(B\bmod J\). Keep the same congruence test and change only the
real readout, measuring length by \(\|T_h(x,y)\|\) where
\(T_h(x,y)=(x+h y,y)\). This unimodular shear has an exactly unknown-versus-known
separation: \(h\) is the chosen frame and \(B\) is the unknown mark.
The supercritical coefficient, after dividing out the known prefactor
at moment order four, is
\[
 Z_B(h)=\sum_{\substack{w=(x,y)\ {\rm primitive}/\{\pm1\}\\
           (y,pq)=1,\quad x+By=0\bmod J}}
             \|T_h w\|^{-5}.
\]
Indeed the disk-count proof works without change under this shear:
\(T_h\) takes the integer lattice bijectively to itself, preserves determinant
for short-line uniqueness and takes the old CRT condition to
\(x'+(B-h)y=0\bmod J\). Both the bad probability and its prefactor
are the same. The phase calculation below concerns the limiting coefficient,
not a finite-sample statistical guarantee.

**Peak and phase.** Under the change of coordinates use \(y>0\) to orient the
lines. The unique norm-one eligible line is \((0,1)\); it contributes \(1\)
precisely to \(h=B\bmod J\). Every other line can contribute to only one of
the \(J\) probes because \(y\) is a unit modulo \(J\). In fact their **total**
contribution over all probes obeys the uniform bound
\[
 \sum_{h\bmod J}\bigl(Z_B(h)-{\bf1}_{h=B}\bigr)
 \le 2\,2^{-5/2}+4\sum_{m=2}^\infty m^{-4}
 \le 2\,2^{-5/2}+4(1/16+1/24)<0.771.
\]
In the first max-norm shell there are only two unoriented diagonal
lines other than \((0,1)\) and the excluded horizontal axis. At max-norm
\(m\ge2\) there are \(4m\) unoriented integer pairs before restricting
to primitive pairs or unit \(y\), and each Euclidean norm is at least \(m\).
This proves the bound, including possible \(a=0\) or \(b=0\).

Thus the coefficient crosses 1 in exactly the physically correct frame,
and every other frame is uniformly separated. Equivalently
\(Z_B(h)=Z_0(h-B)\); its first Fourier sum
\[
 \sum_{h\bmod J}Z_B(h)e^{2\pi i h/J}
    =e^{2\pi i B/J}\sum_{h\bmod J}Z_0(h)e^{2\pi i h/J}
\]
recovers the common phase, since the calibrated factor on the right
is within \(0.771\) of 1 and cannot vanish. The degenerate modulus
\(J=1\) is of course vacuous.

**What was retained.** A single isotropic height reading need not recover
labels. A calibrated family of common integral shears and one aggregate
harmonic retain the mark. This uses a full bank of \(J\) shears for the
Fourier read; it is not a one-query or sublinear decoder. In the marked
tournament cut model, the shear is a determinant-one basis operation on the
retained two coordinates, not a relabeling of unmarked tournament vertices.
It pairs the arithmetic chart with a controlled real read, in the sense of
the [one-height atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md).
