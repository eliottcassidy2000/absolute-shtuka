# Two height repairs: exact CRT digit depth and fixed-spacing evaluations

This extends [the common affine lattice's two-point fixed-divisor argument](https://github.com/eliottcassidy2000/math/blob/af46a3e40277f656a70aba45c15b8966e9cac686/research/absolute_shtuka_common_integral_witness_two_point_fixed_divisor_20261215.md). It still requires a genuinely shared integral chart and does not infer one from the [Roth prime-field descent](../sources/project11-roth-three-carriers-and-prime-field-descent.md).

## 1. The precise local period is governed by Newton support, not coefficient divisibility

Let \(f\in\mathbb Z[t_1,\ldots,t_r]\) be nonzero on the integral chart and \(g>0\) its fixed divisor. The rational polynomial \(F=f/g\) is integer-valued and has integer coefficients \(c_\alpha\) in the Newton basis \(\prod_i\binom{t_i}{\alpha_i}\). Fix a prime \(p\). Let \(j_{p,i}\) be the largest i-th exponent among coefficients \(c_\alpha\) nonzero mod p, with zero used if all such exponents are zero. Then the exact period of \(F\bmod p\) in coordinate i is
\[
 1\quad(j_{p,i}=0),\qquad p^{1+\lfloor\log_p j_{p,i}\rfloor}\quad(j_{p,i}>0).
\]

To prove it, use Vandermonde's binomial identity for shifting \(t_i\) by \(p^m\). Modulo p the only surviving term besides the old one is the shift of the Newton index by \(p^m\), since \(\binom{p^m}{a}\equiv0\) for \(0<a<p^m\). The Newton monomials are independent as functions on the whole integer lattice mod p: their restriction to a sufficiently large lower box has triangular evaluation matrix with diagonal 1. Hence the difference is exactly zero as a function iff \(p^m>j_{p,i}\). The least positive period divides every period, so this proves its value, including the constant-coordinate case.

In the two-point CRT, for each prime where the first normalized evaluation is zero, choose a good local point and glue only these coordinate periods. This safely replaces \(p^{v_p(g)+1}\) and can remove the entire contribution of that prime from particular coordinates. When \(p>\deg f\), a nonconstant coordinate needs only one digit regardless of \(v_p(g)\). You can always use the smaller of the polynomial-degree bound and the original congruence modulus; indeed congruence invariance of f at depth \(v_p(g)+1\) gives a period for F mod p. The formula above is exact for recovering the complete value mod p, not a universal claim about the least period of the zero/nonzero indicator (which can be smaller).

For example \(f(t)=2^{100}(t^2+t+2)\) has \(g=2^{101}\), and \(F(t)=1+t+\binom t2\) has period 4 mod 2. Two bits suffice to transfer the complete normalized value, rather than 102.

## 2. A bounded spacing for the two witnesses on a full integral line

For a nonconstant \(f\in\mathbb Z[t]\) of degree \(d\), one can prescribe a positive spacing
\[
 1\le h\le \binom d2+1
\]
once, and then find infinitely many \(u\) with \(\gcd(|f(u)|,|f(u+h)|)=g\). Pick h so that f and \(f(\,\cdot+h)\) have no common root: each unordered pair of distinct complex roots excludes at most one positive integer h. Their resultant R is a nonzero integer and a polynomial Bézout identity shows every common divisor of the two evaluations divides R. In particular \(g\mid R\). Only primes for which \(v_p(R)>v_p(g)\) need attention. At each choose a residue on which \(F\) is nonzero and use its exact Newton period from part 1; one CRT class of u then enforces all these choices. For the other primes the resultant already rules out excess. This is an entire arithmetic progression of witnesses with the same fixed spacing, not a separately chosen second evaluation for each prime. It gives a centered bound on the parameter u of half the product of the retained periods, but multiplying by the actual lattice basis can still be costly.

The quadratic order of the safe-spacing argument is real: roots \(\{0,\ldots,m-1\}\cup\{m,2m,\ldots,m^2\}\) have every positive difference through \(m^2\), so for their degree-\(2m\) product no smaller spacing makes the two polynomials coprime. That is a lower bound on the **resultant-safe strategy**, not on all good evaluation spacings. An arbitrary full affine chart can be restricted to the integral line through the two witnesses of the fixed-divisor theorem (the line inherits exactly the same fixed divisor), but the inherited direction need not be short or remain inside a bounded slice.

The local periods quantify precisely what a normalized read needs, without converting that into a global height claim. Relative to the original \(\mathbb F_p\)-linear witness and the [unnormalized rank-two lift](marked-integral-lift-rank-two-high-prime-cutoff.md), the remaining source obligations are the common integral chart and its basis size, not the size of the splitting field.
