# Fixed-reserve cost packing works even when every principal digit is attainable

Following the [exact one-prime distribution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1734fe179709d04ee32d148f703d58e2a60fa99c/sources/two-anchor-reserve-selection-set-cover-and-single-prime-cost.md), let D≥3, N divide a power of D, and let Q be r distinct reserve primes coprime to DN. Form the exponent map e ↦ ∏q_i^(e_i) modulo D up to common sign, and call its kernel Λ. Set λ=min of ∑|e_i|log q_i over nonzero e in Λ. Let L be the number of attainable principal marks (τ≡1 mod D) at precision DN. The number with determinant ≤ exp(B) is at most
```
min(L,(1+2B/λ)^r),       λ ≥ log(D−1).
```
In particular the lower median determinant over the attainable marks is at least
```
(D−1)^(((L/2)^(1/r)−1)/2).
```
The effect is not due to physically unavailable primes or failing a tame test. For a fixed reserve containing a primitive root modulo the relevant ladder, all marks are reachable and L=N, whereas unrestricted determinants never exceed DN/2 (use a signed least representative of τ and denominator 1). For r fixed and N=D growing, the lower median log-cost is Ω(D^(1/r) log D), versus O(log D) without a reserve.

**Proof.** Choose one least-cost exponent vector per attainable mark. Its weighted ℓ1 norm is exactly log determinant by the fixed-anchor reconstruction. Each chosen vector lies in Λ, since the mark is principal modulo D. Distinct choices therefore have pairwise norm distance at least λ. The disjoint open radius-λ/2 balls about all selected vectors of norm ≤B fit in the ball of radius B+λ/2; compare r-dimensional volumes. To bound λ, a nontrivial vector gives coprime positive numerator and denominator u,v with u≠v and u≡±v mod D. Therefore u+v≥D and uv≥u+v−1≥D−1. This additional base-level separation would be lost by merely counting all exponent vectors in the norm ball.

**Concrete consequence.** Take D=N=3125 and Q={2,3}. The reserve 2 alone reaches all 3125 marks, by the linked one-prime calculation. Nevertheless the lower median determinant with both reserves is greater than 10^67. The unrestricted determinant of every mark is less than 4,882,813. This bound uses no scan and does not assert that the two-prime median is attained at the packing bound.

Scope: fixed rational anchors and a fixed predetermined reserve, not a global shtuka construction. With r=1 the exact Λ-separation count is 1+2 floor(B/λ), capped by the cyclic period, recovering the one-prime counting mechanism.
