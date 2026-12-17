# Exact fixed-size carry matrices for the balanced Witt coalition gate

The [balanced-coalition moving-prime law](effective-ridout-balanced-coalition-escaping-prime.md) comes from uniform asymptotics. The same counts admit a fixed-size exact transfer and are eventually ordinary polynomials in p of bounded degree. This permits finite exact prime ranking even outside the asymptotic phases.

Take a slots per shore, weights p^j, 0≤j≤r, and set d=a(r+1)−1 and P=p^r. Split each variable at weight p^j into a quotient in units P and r−j lower digits. At column i=0,…,r−1 there are k=a(i+1) independent digits per shore. Keep carry state (u,v,h), the two shore carries and the carry for adding their output low digits. Start with (0,0,0).

The count B_k(s;p) of k digits adding to s is Σ_(j=0)^k (−1)^j binom(k,j) binom(s−jp+k−1,k−1)_+, with zero for top smaller than k−1. The transition (u,v,h)→(u',v',h') is
    Σ_(α,β) B_k(pu'+α−u;p) · B_k(pv'+β−v;p),
over 0≤α,β<p with α+β+h=ph'. This enforces zero low digits for the combined total. The carry h is binary and u,v are at most a(r+1), independent of p and e.

At the final state, the combined quotient-variable sum must be e−u−v−h. If z of it belongs to the marked shore the multiplicity is binom(z+d,d) times binom(e−u−v−h−z+d,d), summing over nonnegative arguments. Multiply by the carry-state count. For R, enforce z+u<ν as well: the normalized marked amount is z+u plus a fractional low word in [0,1), so the strict inequality has precisely this condition. For A use every quotient split.

For eventual polynomiality, substitute β=ph'−h−α. Each product of two inclusion-exclusion terms restricts α to an interval given by maxima and minima of integral affine functions of p. These comparisons stabilize beyond a bound depending only on a,r. On each such interval the summand is polynomial in α,p; sums of powers at affine integer endpoints are ordinary polynomials in p, not quasipolynomials. Its degree is at most 2k−1. Hence A,R have degree at most a r(r+1)−r for each fixed e,ν, with a common stabilization bound independent of e,ν. Exact interpolation can therefore use composite bases too.

For a finite sharp comparison check primes below the stabilization bound, then isolate the positive real roots of the derivative numerator of the resulting polynomial ratio. On each monotone interval only the prime adjoining the favorable endpoint can minimize; handle a constant ratio directly and include the limit at infinity when seeking an infimum. All tests are exact rational comparisons once candidate primes are found. This does not assert a unique continuous minimum at general depth, and it supplies no global shtuka descent.
