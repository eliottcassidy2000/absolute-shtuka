# A Toeplitz test for the signed Artin divisor without naming its ordinates

Assume the divisor-location test in the [Artin conductor criterion](https://github.com/eliottcassidy2000/math/blob/52b29e99832891ae88fd29391f8cafe449247a8a/research/integer-valued-triangle-dedekind-direct-and-artin-signed-divisor-tests.md) has passed. Its square-layer-corrected response has the form F(t)=sum m_gamma exp(i gamma t)/[(1/2+i gamma)(3/2+i gamma)] + o(1) as t tends to +infinity. Here m_gamma is signed. One need not name any ordinate to test holomorphy: a countable bank of finite, *linear-in-the-response* Gram tests suffices.

Extend F by zero on negative times and put K(t)=exp(−|t|)/2. Apply the translation-invariant filter
```
G = −F + (7/4) K*F + 2 K'*F.
```
Its multiplier, under transform exp(−i gamma t), is exactly (1/2+i gamma)(3/2+i gamma)/(1+gamma²). The filtered response therefore equals sum m_gamma exp(i gamma t)/(1+gamma²) + o(1). The error claim uses only integrability of K and K' and boundedness of the extended F: splitting the convolution at a fixed large radius then sending t to infinity proves decay. The signed weighted divisor is an absolutely summable finite measure.

Let R be the unique uniformly almost periodic function with G(t)−R(t)→0 as t→+∞. Existence is the displayed absolutely convergent series; uniqueness follows because a nonzero uniformly almost periodic function cannot tend to zero at +infinity (translate a point of nonzero value along arbitrarily large approximate periods). Thus the limiting spectral response is defined from the filtered prime response without naming ordinates, though this definition is not an effective finite-sample procedure. An ordinary time mean of G alone would erase all its nonzero frequencies, and simply shifting a Toeplitz matrix by one large time does not preserve its Hermitian structure.

At each dyadic spacing h=2^(-j), require every finite matrix [R((a−b)h)]_(0<=a,b<n) to be positive semidefinite.

For completeness, the Toeplitz criterion itself is exact and does not query individual multiplicities. At fixed h, matrix positivity says the pushforward of the signed measure under gamma↦exp(i h gamma) integrates every |analytic polynomial|² nonnegatively. Then each pushed atom is nonnegative: use the normalized polynomials (1/n)Σ_(a<n)(overline(z_0)z)^a, whose modulus is at most one and converges to the indicator of z_0. For a negative originating atom gamma_0, the other atoms aliasing with it at h=2^(−j) must lie at distance at least 2π2^j. Their total weight tends to zero, so that pushed atom is negative for all sufficiently large j. This contradicts positivity. Conversely nonnegative multiplicities give positive semidefinite Gram matrices at every grid by direct summation.

This is another reformulation after locating the divisor. It preserves the sign by a linear filter, rather than taking an autocorrelation, which would square it. The recovery of the almost periodic component, and the positivity itself, are not unconditional arithmetic estimates.

## A direct test on a thinning grid

For a test that needs no almost periodic extraction, use the [Poisson real-part identity](https://github.com/eliottcassidy2000/math/blob/52b29e99832891ae88fd29391f8cafe449247a8a/research/integer-valued-triangle-dedekind-direct-and-artin-signed-divisor-tests.md) for the completed factor after the divisor-location step. It is enough to require nonnegativity only at sigma=1/2+2^(-2j), y=k·2^(-j), for all k in Z and all sufficiently large j. For a negative atom choose k nearest gamma_0·2^j. With h=2^(-j) its negative Poisson contribution has absolute size at least |m_gamma0|·h²/(h^4+h²/4), bounded away from zero. All other atoms contribute O_gamma0(h²): the divisor is discrete near gamma_0 and Σ|m_gamma|/(1+gamma²) converges for the tail. Thus the negative atom fails every sufficiently fine mesh, without naming its ordinate in the predicate. Nonnegative atoms pass every mesh by the same positive Poisson kernel. This is a countable analytic test, not a proof of Artin holomorphy.
