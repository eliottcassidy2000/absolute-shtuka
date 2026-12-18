# Sharp primitive-lift tail with growing radius and finite dyadic modulus

[The limiting height law](https://github.com/eliottcassidy2000/abstract-structures/blob/d687c540c32686d0b497d9eeebaf51da15edf271/abstract-concepts/marked-dyadic-primitive-lift-height-exact-tail.md) first sends the dyadic modulus to infinity and then grows the radius. The same leading exponent holds in a simultaneous range. Fix dimension m>=2 and let M run through powers of two, with a chart chosen uniformly among vectors modulo M that are nonzero modulo two. Let H_M be the shortest primitive lift's infinity height. Take integer R→infinity, set L=2R and K=L^m. If
```
K log K = o(log M),
```
then
```
-log P(H_M>RM) = ((m-1) delta_m + o(1)) K log K,
delta_m = product_(odd p)(1-p^(-m)).
```
For pairs the exponent is (64/pi²+o(1)) R² log R. This is still a random-chart law. It does not settle a worst-chart upper bound or construct genuine shtuka sections.

## Offset model and small primes

Except on probability O_m(1/M) where a chart coordinate is zero, the box is the K offsets in {-R,...,R-1}^m. A prime veto marks exactly one residue vector of offsets. For any specified odd modulus D<M, the odds of a specified chart residue vector modulo D, conditional on a specified binary pattern, equal D^(-m)(1+O_m(D/M)). The estimate is relative and uniform; it follows by counting one arithmetic progression modulo 2D in each coordinate. It also holds conditional on nonzero parity by averaging. The CRT product D_0 of odd primes up to L has log D_0=O(L log L)=o(log M). Uniformly over those small marks the surviving count N=(delta_m+o(1))K, by the [fixed-small-prime counting and tail union bound](https://github.com/eliottcassidy2000/abstract-structures/blob/d687c540c32686d0b497d9eeebaf51da15edf271/abstract-concepts/marked-dyadic-primitive-lift-height-exact-tail.md#small-primes-leave-a-deterministic-fraction).

## Split the matching by total CRT modulus

A cover of these remaining cells needs distinct primes >L, one per cell. Extremely large primes (p>M^(1/4)) hitting any tested cell have total probability
```
O_m(K (M^(-(m-1)/4) + R M^(1-m))).
```
Indeed a veto prime is at most RM when at least one coordinate of the lift is nonzero (one coordinate is odd), and the residue probability is O_m((1/p+1/M)^m). Sum over integers beyond M^(1/4), using (x+y)^m≤2^(m-1)(x^m+y^m), and union over the cells. This error is exponentially negligible on the scale K log K.

For an assignment of the remaining, smaller primes whose total product D≤M^(1/2), its joint modulus with D_0 is M^(1/2+o(1)). Thus, *conditional on any small mark vector*, CRT gives the required injection probability as (1+o(1)) times the independent model probability, uniformly over all such injections. Summing probabilities recovers the same elementary symmetric bound as in the limiting argument:
```
N! e_N({p^-m : p>L}) ≤ exp(-(m-1)N log N+O_m(N)).
```

A possible assignment with product above M^(1/2) has a subassignment whose product is between M^(1/2) and M^(3/4): add one prime at a time, each at most M^(1/4). Do not condition on the small marks for this error estimate. Within this subassignment CRT is accurate, and there are at most K choices of the cell attached to each prime, even if we drop the requirement that these cells be distinct. Fix 0<theta<m-1. The sum of the probabilities of all such subassignments is bounded by
```
(1+o(1)) M^(-theta/2) product_(p>L) (1+K/p^(m-theta)).
```
This is a direct product expansion with each qualifying prime product paying the factor D^theta≥M^(theta/2). The log of the product is O_(m,theta)(K^(1/(m-theta))), by splitting the sum over all positive integers at K^(1/(m-theta)). It is o(log M); the resulting error is again exponentially negligible compared with the claimed tail. The key is truncation by *product of assigned primes*, not by a common bound small enough to control the product of all primes in the sieve.

## Matching lower bound

Given any small mark vector, choose N primes of order N log N and assign them bijectively to the N survivors. Their specified CRT modulus, together with D_0, has log O_m(K log K)=o(log M). Relative CRT accuracy is therefore uniform even after conditioning on the small marks. Since a prime >L hits at most one cell, these N! assignments using the same chosen primes are disjoint. The probability is at least exp(-(m-1)N log N-O_m(N log log N)), again as in the limiting calculation. Omitting charts with a zero coordinate loses at most O_m(1/M), harmless here. The bounds match in the claimed regime.

Equivalently, for R=o((log M/log log M)^(1/m)) tending to infinity, the iterated-limit exponent is valid at the actual finite modulus. The regime strictly below the worst obstruction scale is deliberate: controlling the tail at that scale needs more than negligible CRT errors in the exponent.

## The second logarithm also holds uniformly

[Euler's second-term calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f498d1361e50aa6ecb2013175b721d0eeb53924/sources/random-primitive-offset-tail-second-logarithm.md) sharpens the independent model. The product truncations above transfer it in the same simultaneous range, giving
```
-log P(H_M>RM)
  = (m-1) delta_m K log K + m delta_m K log log K + O_m(K).
```
In detail, the small-prime survivor count can be made N=delta_m K+O_m(K/log K), uniformly in the marks through L. Count first by CRT through a sufficiently small constant times log L (the resulting period is at most L^(1/2), by the Chebyshev bound for the sum of log primes), then bound all further losses through L by the cell union bound. Its tail sum over integers is O(1/log L) for every m>=2. For the upper matching bound extract the elementary symmetric coefficient at (N log N)^m, rather than N^m. The log product over primes of 1+(N log N/p)^m is O_m(N), by the usual prime-counting bound and partial summation split at N log N. Thus the logarithm of the upper probability is at most -(m-1)N log N-mN log log N+O_m(N). On the lower side the primes chosen in an interval of size and scale N log N already give the matching expression by the disjoint assignment count. The finite-M errors from large primes and large subassignment products remain exp(-c log M+o(log M)); they are negligible also at this precision.

For pairs this is (64/pi²) R² (log R+log log R)+O(R²) in the simultaneous range, not just an iterated limit.

## Transfer of the third term

The same range transfers the [three-term saddlepoint expansion](https://github.com/eliottcassidy2000/math/blob/bb5e32f0b008daa8d613a94b4b8f19db8afcb542/research/marked-dyadic-primitive-lift-three-term-random-tail.md):
```
-log P(H_M>RM)
= delta_m K [(m-1)log K + m log log K
     +(m-1)log delta_m - (m-1) - m log(c_m)] + o(K),
c_m = pi/[m sin(pi/m)].
```
The upper bound is the untruncated elementary symmetric estimate from that calculation, with our negligible large-product and large-prime errors. For the sharp lower bound take a cutoff Y with K log K=o(Y) and Y=o(log M), possible in the range under consideration. CRT gives relative accuracy 1+o(1) over *all* odd primes up to Y jointly, since their product has logarithm O(Y). In the independent model demand a bijection from N assigned primes in (L,Y] to the N surviving cells, with every other prime in (L,Y] missing the survivors. This makes the events disjoint and costs a factor exp(-o(K)) in addition to the truncated coefficient, by the same avoidance product bound. The truncated coefficient has the same saddle asymptotic through error o(K): the saddle W is still asymptotic to N log N/c_m, since the interval p>Y contributes o(W/log W) to both saddle sums at each fixed multiple of N log N. This follows from the polynomial decay of the kernels and Y/(N log N)→infinity. The local central limit step is unchanged, with variance comparable to N from primes in [W,2W], all below Y. Hence the same coefficient expansion applies. Finally the uniform survivor estimate is N=delta_m K+o(K/log K) by using the prime, rather than integer, tail in counting p above the small logarithmic cutoff. This is the required precision for the linear term.
