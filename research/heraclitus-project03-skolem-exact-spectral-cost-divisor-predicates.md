# Exact spectral cost of a Skolem divisor predicate

The prior [divisor-predicate realization and joint-count ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/365e3a466f1a2510113e575303e584734944d179/research/heraclitus-project03-skolem-divisor-tests-realize-gluing-obstructions.md) constructs a sequence with the desired local zero strata but does not price the exact order of that sequence. The [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md) is unchanged. This pass uses the genuine [M10217 grouping proof, w481071](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L98): it groups equal L-th powers of bases, forms the coefficient polynomial at address r, and discards groups whose polynomial is identically zero. [M28172](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L49-L59) separately tests whether all retained coefficients vanish at a particular index. We price the input/order of explicit specimens before this grouping, not the nondegenerate bound.

## Double divisor transform

Let f be any rational function of gcd(n,L), with f(n)=Σ_(d|L) a_d 1_[d|n]. For every q|L put
```
c_q = Σ_(q|d|L) a_d/d .
```
In the Fourier expansion of f on Z/LZ, the coefficient at **each individual** character of exact order q equals c_q. The reason is that the expansion of 1_[d|n] contains each character of order dividing d exactly once, with weight 1/d. Thus for a nonzero rational β the exact minimal characteristic polynomial of n↦β^n f(n) is
```
Π_(q|L : c_q ≠ 0) β^φ(q) Φ_q(X/β),
```
and its exact order is Σ_(q|L : c_q≠0) φ(q). A rational annihilator must vanish at every retained scaled root: apply it to the exponential sum and use Vandermonde independence of distinct nonzero bases. Conversely their product annihilates, and that product is rational. This proof works for the specified sequence; it makes no minimality claim among *different* sequences with the same zeros. Inverting the upper divisor sum recovers a_d/d from the c_q, so no Fourier array of length L is needed. The true period of f is the least common multiple of the retained q, which need not equal the recurrence order.

## A sharp two-rail example

Let N be an odd squarefree number and f(n) the indicator that an odd number of primes in {2}∪{p:p|N} divide n. Then
```
f(n) = [1 − (−1)^(n+1) Π_(p|N)(1−2·1_[p|n])] / 2 .
```
Each odd-prime local factor has coefficient 1−2/p at the trivial character and −2/p at each nontrivial character; none vanish. CRT yields all N characters on the odd rail. The p=2 factor has vanishing trivial coefficient and shifts all of these to the odd frequencies modulo 2N. Adding the constant leaves exactly N+1 frequencies: the constant and the roots of X^N+1. For integer β≥2 the exact monic integral characteristic polynomial is
```
(X−β)(X^N+β^N).
```
The zero set nevertheless has period exactly 2N. This is a genuine two-rail arithmetic cancellation: the period stays maximal while all but the constant disappear from the even frequency rail. It is not deducible from a bare period label or a pairing of roots into inverse pairs.

For the source grouping check take L=2N. All contributing bases share L-th power β^(2N). On a progression n=2Nm+r the grouped coefficient is just β^r f(r), independent of m. For an allowed zero phase, the group disappears in M10217; for a nonzero phase it survives as a nonzero constant and cannot trigger the individual polynomial-root test in M28172. This validates the distinction between deleting an identically-zero grouped polynomial and finding an isolated evaluation zero. It is an exact algebraic audit, not a standalone Lean rebuild or a reconstructed absolute shtuka.
