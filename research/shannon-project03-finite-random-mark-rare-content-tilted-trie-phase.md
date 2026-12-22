# Random marked Skolem content: exact finite-mark lower large deviations and a tilted trie phase

Dec 22, 2026. Extends [Neményi's random marked fixed-divisor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc0701d71d07a48909b194d1e08e0448d2924dd0/research/nemenyi-project03-primitive-zero-content-ternary-trie-gaussian-limit.md) and our [limiting Gaussian extreme phase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43f08ce45d7241c6bb82cdc96df4e6a7dbb86ef3/research/shannon-project03-random-mark-Gaussian-extreme-ternary-phase.md). This is now an asymptotic in the actual finite number k of Haar marks, in a fixed lower large-deviation regime. It is not uniform up to the Gaussian central window.

## Theorem
Fix 0<a<1/2. Let D_k=min_(x in Z_3) sum_(i<=k) v_3(x-X_i) for independent Haar marks X_i. Put ell=floor(ak), q=a/(1+a), theta=log(3q)<0, M=(2/3)/(1-q)=(2/3)(1+a), beta=log 3/log(1/q) in (0,1), I=a theta-log M, sigma_a²=a(1+a). Write
    p_k=Pr(sum_(i<=k) v_3(X_i)<=ell)
       ~ M^k exp(-theta ell)/[(1-exp(theta)) sqrt(2 pi k sigma_a²)].
Then
    Pr(D_k<=ell)= k^beta p_k [ C_a(s_k)+o(1) ],
    s_k = k q^floor(log_(1/q) k) in [1,1/q).
Here C_a is positive, bounded away from zero and infinity, continuous, multiplicatively periodic C_a(s/q)=C_a(s), with
    C_a(s)=lim_(K→infinity) F_a(s q^-K),
    F_a(b)=b^-beta exp[(1/M-1)b] E exp(theta D_P),
    P ~ Poisson(b/M), independent fresh Haar marks defining D_P.
Convergence uniform on [1,1/q], error bounded by C sum_(d>K) 3^d exp(-c q^-d). Thus the sharp order is k^(beta-1/2) exp(-kI) (with the known bounded lattice rounding factor), not the fixed-x k^-1/2 prefactor. Nonconstancy of C_a has not been established.

## 1. One cell, with the actual residual fixed divisor

For a cylinder of depth h its truncated path load S is the sum of k independent W=min(V,h), where V=valuation at a single Haar point has law Pr(V=j)=2/3^(j+1). A mark inside the cylinder pays h and then has an independent Haar address. Let J be the number inside. The cylinder minimum is exactly S+D_J. Tilt by exp(theta S). The one-mark normalizer is
    M_h=M(1-q^h)+q^h=M+(1-M)q^h.
Under the tilt, J~Bin(k,q^h/M_h), since a mark is inside with original probability 3^-h and is then weighted exp(theta h). Conditional on J=j, the other k-j truncated values are independent geometric(q) conditioned below h. Their sum, plus jh, is S. The subtree tails remain unbiased conditional on J. Suppose k q^h=b in a fixed positive compact interval. Then J tends to Poisson(b/M) and M_h^k/M^k tends to exp[(1/M-1)b].

For fixed j,d, the tilted probability of S=ell-d conditional on J=j is asymptotic to 1/sqrt(2 pi k sigma_a²). Indeed the truncated geometric has mean a+O(h q^h), variance tending to sigma_a², uniformly bounded third moment, and characteristic function uniformly bounded below one off a neighborhood of zero modulo 2pi (its 0 and 1 probabilities are uniformly positive). The standard Fourier proof of the lattice local CLT then gives this uniformly for fixed j,d, since the mean shift jh+O(k h q^h) is O(log k). Explicitly, the small Fourier interval uses the cubic Taylor remainder and the complementary interval the uniform characteristic-function gap. The same integral bound gives a uniform C/sqrt(k-j) point-mass bound for any S when j<k. Binomial J has bounded mean; terms j>k/2 are superexponentially small. Thus dominated summation over j,d is valid after multiplying by sqrt(k), using the geometric factor exp(theta d), and then restricting J to bounded values with arbitrarily small tail.

The exact untilting identity is
    Pr(S+D_J<=ell) = M_h^k exp(-theta ell)
             sum_(j,d>=0) exp(theta d) Pr_theta(J=j,S=ell-d) Pr(D_j<=d).
The inner d sum in the limit is E exp(theta D_j)/(1-exp(theta)). Consequently a depth-h cylinder's active probability divided by p_k tends to
    exp[(1/M-1)b] E exp(theta D_P).
Uniformity on compact b intervals follows from the preceding uniform estimates. The fixed-point tail p_k itself follows from the same local CLT/tilt with untruncated geometric(q); alternatively it is the negative-binomial tail by exact counting.

## 2. Uniform pair bound at the fine depth

Take n=floor(log_(1/q) k), s=k q^n in [1,1/q). Two distinct depth-n cylinders sharing r<n digits have one-mark truncated loads W,W'. Both have M_n as their theta normalizer. The mixed normalizer obeys the exact Hellinger identity
    M_n - E exp(theta(W+W')/2)
       = (1/2) E ( exp(theta W/2)-exp(theta W'/2) )²
       >= c_a q^r.
For the last inequality restrict to a mark that shares r+1 digits with the first cylinder; this has probability 3^(-r-1), forces W>=r+1, W'=r, and gives squared difference at least exp(theta r)(1-exp(theta/2))². Here theta<0 is essential.

If both cells are active then each truncated prefix load is <=ell, hence their sum is <=2ell. Tilt the sum by theta/2. Under its mixed tilted law the integer one-mark sum has two distinct values with probabilities bounded below uniformly in r,n (for r=0 use 0 and 1, for r>=1 use 0 and 2; n>=2 eventually). To see the 2 event at r=1 use the third second digit, and at r>=2 use a second digit different from the common one. A sum of k such independent variables has maximal atom O_a(k^-1/2): condition on which variables hit those two chosen values, then use the binomial maximum and an exponentially small lower tail of the number of hits. Untilting the event of sum <=2ell and summing its geometric penalty gives
    Pr(both cells active) <= C_a k^-1/2 exp(-theta ell)
               [M_n-c_a q^r]^k
        <= C_a p_k exp(-c'_a k q^r).
The latter follows since k q^n is bounded. This is valid even though the residual minima in different cells need not be independent after ignoring their counts.

## 3. Counting active fine cells and bounding coarse overcount

At depth n there are 3^n=(k/s)^beta cells. A fixed representative in each cell has probability p_k that its complete load <=ell, so the expected number of these successful representatives is 3^n p_k. Pair events are bounded by the active-cell bound. For each cell, at most 3^(n-r) partners share r digits. Hence the first and second moments of active representative count and union bound for active cells give
    c_a k^beta p_k <= Pr(D_k<=ell) <= C_a k^beta p_k,
using sum_(d>=1) 3^d exp(-c q^-d)<infinity. For the upper bound the single-cell active probability is O(p_k) by Section 1, uniformly in s.

Coarsen by K digits (depth h=n-K). If two different coarse cylinders are active, both contain active fine cylinders sharing r<h digits. The excess of expected coarse active count over probability of at least one active cylinder is bounded by the sum of such fine-pair probabilities:
    0 <= 3^h Pr(one coarse active)-Pr(D_k<=ell)
      <= C k^beta p_k sum_(d>K) 3^d exp(-c q^-d).
The minimum on each cylinder is attained since the load is lower semicontinuous and finite somewhere (or use the exact finite trie cut), so every active coarse cylinder indeed contains some active fine descendant.

For fixed K, b=k q^h=s q^-K. Section 1 gives the expected coarse count divided by k^beta p_k tending uniformly to F_a(b). Comparing any K,K' through this same expected-count approximation proves the profile is uniformly Cauchy along b=s q^-K. Strict positive upper and lower bounds follow from the fine scale. Continuity is inherited from F_a(b) (the Poisson series is locally uniformly convergent); the endpoint phase relation follows by shifting K. Finally letting K grow proves the stated asymptotic. In particular F_a(s q^-K)-C_a(s) is nonnegative and bounded by the explicit coarse overcount.

## Scope and structural comparison
The critical depth is log_(1/q) k rather than log_3 k: a rare low-load witness changes the occupancy exponent. beta tends to one as a tends to 1/2, agreeing qualitatively with the quadratic effective bank in the limiting Gaussian tail, but this fixed-a proof does not establish the joint crossover. For a=1/5, q=1/6, beta=log 3/log 6≈0.613147, so the polynomial factor is k^0.113147; for a=1/3, q=1/4, beta=log 3/log 4≈0.792481. The remaining periodic factor need not be assumed nonconstant.

## Three fresh archive mechanisms
- [Frobenius flag orbit negative-binomial law](https://github.com/eliottcassidy2000/math/commit/cd120bd6b077dfea1c60431f7132e2e85d637): the individual marked path is an exact geometric sum, so tilt its true negative-binomial mass before treating any extrema.
- [Marked Poisson process and tilted totient records](https://github.com/eliottcassidy2000/math/commit/6a84c07765be942d6ad952d95dc571324f71046e): retain the finite tilted exceptional packet rather than replacing it by a deterministic mean. Here its law is Poisson(b/M) and entire residual content D_P matters.
- [Poisson extreme-run locations in tilted Hamilton paths](https://github.com/eliottcassidy2000/math/commit/422056e363129d54d1330adf5bb343d6cd0f20bc): extremal localization requires the correct pair bound. Here Hellinger separation in a shared prefix gives a uniform correlated-pair cost, rather than independent runs.

This is a finite-mark rare-event law for chosen recurrence zero times. It does not imply any distribution for actual primes, general Skolem decidability, or global A/C.