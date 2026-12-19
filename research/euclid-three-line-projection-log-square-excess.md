# Near the next-prime floor, integral projection height has a log-square scale

For the fixed inputs e₁,e₂,(1,4), let h(B) be the minimum max-entry height of a rank-one integral idempotent preserving the factors at all primes ≤B, and let q(B) be the next prime. The [exact axis band](https://github.com/eliottcassidy2000/absolute-shtuka/blob/617eecc36d34805968ce56d22f4ba2a8157bb55f/research/euclid-three-line-second-height-band-prime-triples.md) shows that a projection below 4q−2 can be taken on a coordinate axis. The [fixed-wheel argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c2d18a36270c45e84809f15e6ceff9b338d9e9e/research/gauss-three-line-projection-row-versus-idempotent-height.md) concerns attainment at the next prime itself. The following bound extends from the single point to a growing window.

**Theorem.** For 1≤D≤X/10, the number of primes q∈[X,2X] for which **some** cutoff B with q(B)=q admits h(B)≤q+D is

    O( X / log²X  +  D X / log³X ).

In particular, for any D(X)=o(log²X), all but o(X/log X) next-prime anchors in [X,2X] have h(B)>q+D simultaneously for every cutoff with next prime q. Also some absolute c>0 gives a positive proportion of prime anchors with excess at least c log²X. This counts prime anchors, not the measure of cutoffs B weighted by the preceding prime gap.

## Why three prime tests, not two

In this range the axis row has a nonunit coordinate t=q+d, 0≤d≤D. The axis criterion forces t and one of t±4,4t±1 to be primes: these values are greater than 1 and less than q², so no composite with all factors ≥q can qualify. Counting the anchor q as well gives three prime linear forms in q:

    q,  q+d,  A(q+d)+b,       (A,b)=(1,±4) or (4,±1).

Only d=0 and the coincidence (d,A,b)=(4,1,−4) leave just two forms. Their total upper bound is O(X/log²X). Dropping the restriction that every companion prime exceed B only enlarges the set being counted.

For the others, the three-form upper-bound sieve (e.g. [Ford, Sieve Methods, applications to prime k-tuples](https://ford126.web.illinois.edu/sieve2023.pdf#page=19)) gives O(X/log³X) times the local density product. Uniformity here only uses fixed three forms, leading coefficients 1 or 4 and constant terms O(X). For p≥5 outside the divisors of d(Ad+b), the excluded residues are three distinct singletons, and the local factor is 1+O(p⁻²). At the exceptional primes ≥5 its ratio to the generic local factor is at most 1+C/p for an absolute constant C. The primes 2 and 3 contribute a bounded factor, or prevent all large solutions. Thus the total local factor is ≪ w(d)w(|Ad+b|), where w(n)=∏_(p|n)(1+C/p).

The mean-square bound Σ_(1≤n≤Y)w(n)²≪Y follows by multiplying out w² as a sum over squarefree divisors: the coefficient at prime p is 2C/p+C²/p², whose product expansion after averaging is bounded by ∏_p(1+2C/p²+C²/p³). On each rail the nonzero values |Ad+b| are O(D+1), with multiplicity at most two. Cauchy–Schwarz therefore bounds the sum of the local factors over d by O(D). This gives the asserted uniform bound; the prime number theorem supplies the two density conclusions.

The lower scale is unconditional. There is no matching assertion that a typical projection is found within a multiple of log² q, and the result pertains to the fixed integral projection model, not a general absolute-shtuka existence question.
