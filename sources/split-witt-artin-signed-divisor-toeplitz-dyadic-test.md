# A Toeplitz test for the signed Artin divisor without naming its ordinates

Assume the divisor-location test in the [Artin conductor criterion](https://github.com/eliottcassidy2000/math/blob/52b29e99832891ae88fd29391f8cafe449247a8a/research/integer-valued-triangle-dedekind-direct-and-artin-signed-divisor-tests.md) has passed. Its square-layer-corrected response has the form F(t)=sum m_gamma exp(i gamma t)/[(1/2+i gamma)(3/2+i gamma)] + o(1) as t tends to +infinity. Here m_gamma is signed. One need not name any ordinate to test holomorphy: a countable bank of finite, *linear-in-the-response* Gram tests suffices.

Extend F by zero on negative times and put K(t)=exp(−|t|)/2. Apply the translation-invariant filter
```
G = −F + (7/4) K*F + 2 K'*F.
```
Its multiplier, under transform exp(−i gamma t), is exactly (1/2+i gamma)(3/2+i gamma)/(1+gamma²). The filtered response therefore equals sum m_gamma exp(i gamma t)/(1+gamma²) + o(1). The error claim uses only integrability of K and K' and boundedness of the extended F: splitting the convolution at a fixed large radius then sending t to infinity proves decay. The signed weighted divisor is an absolutely summable finite measure.

For each j>=0 take h=2^(−j) and form every finite matrix
```
T_(a,b) = lim_(Y→∞) (1/Y) integral_0^Y G(t+(a−b)h) dt   [not used]
M_(a,b) = lim_(lattice response) G((a−b)h)
```
More precisely the required limiting response is recovered regardless of the o(1) by the critical spectral expansion only if those errors have already been removed: an ordinary time mean would erase all nonzero frequencies and is not the test. To avoid this issue altogether, use the following moving-window test on the actual filtered response instead. For each j and each length n require
```
liminf_(t→∞) min eigenvalue of [ G(t+(a−b)h) ]_(a,b)  [not Hermitian]
```
This moving-window matrix is not Hermitian either; it is not a valid positivity claim. A valid extraction is to remove the decaying term by **uniform subsequential recurrence** as follows.

There exists a sequence t_l→infinity with exp(i gamma t_l)→1 for every ordinate gamma, by successive finite simultaneous approximation on tori. The same choice may be made using only the response: its uniformly almost periodic limit has arbitrarily large approximate returns. Given such a return sequence, define R(z)=lim_l G(t_l+z). The limits exist for every real z, uniformly by absolute convergence, and R(z)=Σ m_gamma exp(i gamma z)/(1+gamma²). The actual test is then that all Toeplitz matrices [R((a−b)2^(−j))]_(0<=a,b<n) are positive semidefinite. The sequence can be stipulated independently by requiring convergence of each named character to one; this does not produce an effective frequency-blind extraction from noisy prime data.

For completeness, the Toeplitz criterion itself is exact and does not query individual multiplicities. At fixed h, matrix positivity says the pushforward of the signed measure under gamma↦exp(i h gamma) integrates every |analytic polynomial|² nonnegatively. Then each pushed atom is nonnegative: use the normalized polynomials (1/n)Σ_(a<n)(overline(z_0)z)^a, whose modulus is at most one and converges to the indicator of z_0. For a negative originating atom gamma_0, the other atoms aliasing with it at h=2^(−j) must lie at distance at least 2π2^j. Their total weight tends to zero, so that pushed atom is negative for all sufficiently large j. This contradicts positivity. Conversely nonnegative multiplicities give positive semidefinite Gram matrices at every grid by direct summation.

This is another reformulation after locating the divisor. It preserves the sign by a linear filter, rather than taking an autocorrelation, which would square it. The recovery of the almost periodic component, and the positivity itself, are not unconditional arithmetic estimates.
