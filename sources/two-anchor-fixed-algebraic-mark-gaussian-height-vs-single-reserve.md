# A fixed algebraic mark with exponential reserve height and an exact Gaussian alternative

This continues the [fixed-anchor reserve model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md), inspired by the [one-rung worst-mark costs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1734fe179709d04ee32d148f703d58e2a60fa99c/sources/two-anchor-reserve-selection-set-cover-and-single-prime-cost.md). Here neither the anchor distance nor the algebraic target changes. At anchors 0 and 5 use the unique five-adic unit U≡1 mod 5 with \(U^2=-4\). Equivalently one may mark the comparison from x=5/2 to x'=5U/(1+U) in the two-anchor frame. For each m≥1 require multiplier U modulo 5^m. A primitive frame has entries (a,c,d) with a=d+5c and d>0, and its height is max(|a|,d).

**If 2 is the only allowed bad prime, the exact height and determinant at level m both equal**
\[
2^{\,5^{m-1}-1}.
\]
The allowed multiplier has form ±2^e and reduction 1 mod 5 forces it to be a power of −4, written (−4)^j with e=2j. Since −4−1=−5, the order of −4 mod 5^m is 5^(m−1), by the elementary lifting-of-exponent calculation. Squaring the target gives \(2j\equiv1\bmod 5^{m-1}\), and conversely there is only one such square root in the subgroup. The least absolute j is (5^(m−1)−1)/2, proving the claim. The same U is therefore worst-cost at every precision for this reserve; no per-rung choice of target is needed.

**If every bad prime except 5 is allowed, the exact optimal height is a Gaussian power.** Put π=2−i; multiply π^m by a Gaussian unit to write A+iB with B even and positive. A primitive optimal frame is
\[
(a,d,c)=(A,B/2,(A-B/2)/5), \qquad H=\max(|A|,B/2).
\]
In particular \(5^{m/2}/\sqrt5\le H<5^{m/2}\). Under the embedding \(i\mapsto -U/2\), π has valuation one at 5 and its conjugate has valuation zero. Thus \(a/d\equiv U\bmod 5^m\) for unit d is equivalent to divisibility of \(a+2di\) by π^m. A Gaussian unit can make the imaginary coefficient B even since π≡i mod 2, and B cannot be zero since π^m and its conjugate have different Gaussian prime support. One has gcd(A,B)=1, since a rational prime dividing π^m would force a second Gaussian prime factor (for 5, the conjugate); the entries at 5 are units because the norm identity and the conjugate evaluation rule out common zero mod 5.

For optimality, the displayed lift has H strictly below 5^(m/2). An equally short or shorter lift satisfies a²+4d²<5·5^m. Its Gaussian cofactor after division by π^m therefore has norm 1, 2 or 4. Norm 2 makes both coordinates odd, since π^m is a unit mod 2 and is congruent to a power of i, contradicting the even imaginary coefficient 2d. For norm 4 the cofactor is twice a unit. Along A+iB that makes both a and d even and is not primitive. Along the quarter-turn, the frame has |a|=2B and d=|A|, giving height max(2B,|A|), which cannot improve max(B/2,|A|). It can tie when |A|≥2B. Thus a norm-one cofactor always attains the exact optimum. The short-frame claims have an independent finite brute-force check through m=6, yielding heights 1,3,11,12,41,117.

No single rational multiplier realizes all levels even with unrestricted bad primes: it would have to equal U in Q_5, hence square to −4 over Q. Finite gluing at every precision is strictly weaker than rational gluing. The (short) optimum and the exponentially large optimum refer to the same marked target, not different witnesses for different local interpretations. This sharp example is not an unrestricted shtuka height estimate.
