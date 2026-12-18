# Both tails of the split-Witt moving-mark limit

The [singular continuous moving-mark law](https://github.com/eliottcassidy2000/abstract-structures/blob/c5076fd44de2eee96d697d3ec7c02faa53fbda1d/abstract-concepts/split-witt-moving-correction-singular-dimension-zero.md) has explicit extreme scales. Discard a fixed initial prime bank so the remaining nonzero log-increments are positive. Write S=Σ X_p for this independent good-prime log sum, B_p=1_(X_p>0), and m for g−2 (integer ray) or g−1 (rational box). Then r_p=Pr(B_p=1)=m/p+O_g(p^-2), X_p=1/p+O_g(p^-2) on collisions uniformly in depth, and the depth-one atom has probability comparable to 1/p.

## Sharp lower-tail equivalent

Put M_p=ess sup X_p and let P0 be the discarded prime set. There is an explicit positive constant
```
C = exp(−m γ) · product_(p in P0) (1−1/p)^(−m)
    · product_(p not in P0) [(1−r_p)/(1−1/p)^m],
```
where γ is Euler's constant. As ε tends to zero,
```
Pr(S≤ε) ~ C / (log(1/ε))^m .
```
Indeed on S≤ε there is no collision among sufficiently large good primes p≤1/(2ε); the finitely many earlier positive minima also exclude collisions once ε is small. This gives the upper equivalent by Mertens's product formula. Conversely demand no collision at p≤1/ε. Beyond that threshold the expected tail is O(ε/log(1/ε)), from the bound Σ_(p>y) p^-2 ≪1/(y log y) (dyadic summation and the prime-counting upper bound). By independence and Markov, conditional probability 1−o(1) of staying below ε remains. Mertens's product gives the matching equivalent, since log(1/(2ε))∼log(1/ε). The displayed correction product converges absolutely in logs.

## Right tail with its leading double-log constant

Define
```
A = lim_(y→∞) [ Σ_(good p≤y) M_p − log log y ],
```
which exists because M_p=1/p+O(p^-2) and the reciprocal-prime Mertens constant exists. Then
```
lim_(x→∞) exp(−x) log(−log Pr(S>x)) = exp(−A).
```
Equivalently the multiplicative correction exp(S) has a doubly exponential upper tail, with the leading constant exp(−A) multiplying its argument in the inner exponent. The constant uses *maximum local values*, not mean increments or average collision rates.

For the upper probability bound choose y=exp(exp(x−A−η)) for fixed η>0. The sum through y is at most x−η/2 eventually, regardless of outcomes. At p>y, yX_p is bounded by an absolute constant, so log E exp(yX_p)≪ y/p². Hence the residual moment through infinity is exp(O(1)) and Chernoff bounds the probability by exp(−η y/2+O(1)).

For the lower probability bound take y=exp(exp(x−A+η)). Choose high enough fixed cutoff z so the sum beyond z of the gaps between M_p and the depth-one value is below η/4. At the finitely many good primes up to z choose a positive-probability outcome within η/4 in total of their essential maxima. Require exactly depth one for every good prime in (z,y]. The sum then exceeds x for large x. The probability cost is at most O(y log y) in negative logarithm (even bounding the number of those primes by y suffices). Thus log(−log tail) is bounded above by log y+O(log log y). Let η go to zero after taking the limit. The tail needs no arithmetic independence at growing moduli; it is a theorem for the limiting independent measure. A bounded independent finite-prime log correction shifts the right-tail constant by replacing A with A plus its own essential supremum; the same cutoff proof works using a fixed positive-probability near-maximum event.

The right-tail scale is analogous to [random Euler-product tails in Granville–Soundararajan](https://arxiv.org/abs/math/0206031), but the law here has sparse collision atoms and comes from the split-Witt test. Neither statement controls tails for finitely many moving rational marks uniformly in the cutoff, or the full arithmetic shtuka.
