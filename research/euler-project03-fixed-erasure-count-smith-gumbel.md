# Fixed-count erasures have the same full-Smith Gumbel window
Use [Shannon's stable complete-cluster theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ea75ec617976a5a1547f88e41c030c5ecb9932be/research/shannon-project03-stable-cluster-smith-random-erasure-transition.md). Fix p and 1<=m<=p−1, and put T=p^k, b=p−m+1, A=bB, N=pTB, where each of the p child blocks per bucket has B addresses. Erase exactly M addresses uniformly without replacement. For any sequence of positive B and fixed real u, if

    M = nearest integer to N exp(−(log T + log binom(p,b) + u)/A),

then the number of failed buckets converges to Poisson(exp(−u)). Entire Smith survival tends to exp(−exp(−u)), now under a fixed total erasure count. The stable local setup requires the same address depth as in Shannon's theorem.

Proof. Set C=binom(p,b), w=log T+log C+u and q=exp(−w/A). For any fixed j and 0<=t<=jpB, the probability that all of any t named locations are erased is (M)_t/(N)_t = q^t(1+o(1)), uniformly in B and t in this range. To see this, use the logarithm of the product of ratios. The error from replacing M/N by q is O(t/M); the finite-population error is O(t²(1/M−1/N)) since t/M=o(1). Up to constants these are at most e^(w/A)/T and (A/T)(e^(w/A)−1), plus a negligible rounding term. For A<=w, A>=b>=2 bounds both by O(w T^(−1/2)); for A>w use exp(w/A)−1=O(w/A). This works even if B tends to infinity much faster than T.

For each bucket, its failure is the union of C events indexed by b children, each requiring a specified A-erasure set. For j distinct buckets, expand the intersection of their failure unions by finite inclusion-exclusion. The leading terms choose exactly one b-set per bucket and contribute C^j q^(jA). Every other term requires at least one more entire child, hence is smaller by O(q^B)=O(T^(−1/b)); the number of terms is bounded in terms of p and j only. Accordingly the jth factorial moment of the failed bucket count tends to (exp(−u))^j. The Poisson moment criterion gives the claim, and no failure is exactly the full-Smith survival event by the stable balanced-set criterion.

This is a local one-root statement; no global descent or prime adjacency is assumed.
