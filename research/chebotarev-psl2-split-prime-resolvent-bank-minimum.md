# The smallest PSL₂ resolvent bank splits at the prime-power factors

The [minimal degree 24/360 comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dc71eb8dd8e6c6a2b5ba4ff4fa4981744ba90987/research/chebotarev-23-89-minimal-resolvent-order-eleven-local-pairs.md) is the case where the remaining split-torus order is one or a prime power. When it has several prime factors, a bank can cost strictly less in *total degree* than the least single resolvent. The criterion and both minima are exact.

Let p be a prime, G=PSL₂(F_p), T=(p−1)/2, and let ℓ≥7 be a prime divisor of T. Put M=T/ℓ. Consider the abstract contributing slice of cyclic and Borel local pairs: D=C_d, I=C_k or D=U⋊C_d, I=U⋊C_k, where U=C_p, ℓ|d|T, and k|d with ℓ∤k. These conditions preserve the order-ℓ subgroup through inertia. They are conditions on the possible chart, not simultaneous realizations in a fixed number field.

For h|T write B_h=U⋊C_h. The transitive action G/B_h has degree (p+1)m, where m=T/h. For any nonempty bank of those actions, the following are equivalent:

    all pairs in the slice are distinguished;
    gcd(h₁,…,h_r) divides ℓ;
    M divides lcm(m₁,…,m_r).

Consequently, among all transitive banks (not merely Borel lifts), the least single degree is (p+1)M. If M>1, the minimum total degree is (p+1) times the sum of the full prime powers dividing M, and the minimum largest degree in the bank is (p+1) times the largest such prime power. If M=1 both bank minima are p+1. For example, p=331 and ℓ=11 give M=15: a degree-996 action and a degree-1660 action have total degree 2656, versus 4980 for one resolving field.

## Proof of the bank criterion

Use the fiber torsor C_T/C_h over the projective line, as in the 23/89 calculation. Put d'=d/gcd(d,h) and k'=k/gcd(k,h). In a Borel row one reads d',k' from the two types (k',d'/k') and (p k',d'/k'), each with multiplicity m/d'. In a cyclic row all non-eigenline points give type (k,d/k); this has largest orbit size d, and if an eigenline orbit ties it then its stabilizer in C_d is trivial and it has the same pair. Thus every Borel lift already reads the cyclic row and distinguishes the two sorts by ramification divisible by p.

For Borel rows the maximum observed r-adic valuation of d' is max(0,v_r(d)−min_i v_r(h_i)); the same formula holds for k'. If the gcd divides ℓ this determines both d and k. At ℓ, v_ℓ(d) starts at one, while v_ℓ(k)=0 is known. Conversely if r≠ℓ divides the gcd, the two Borel rows d=ℓ,ℓr with k=1 coincide in the entire bank. If ℓ² divides the gcd use d=ℓ,ℓ². This proves necessity without appealing to genericity of the pairs.

## Proof of optimal degrees

For M>1, each full prime power Q∥M must divide some m_i. Assign each Q to one witnessing i. Each m_i is at least the product of its assigned coprime prime powers, which is at least their sum if the assignment is nonempty. This proves the minimum total and largest-degree lower bounds, attained by the list m_i=Q. For one action the necessary size is m≥M, achieved at h=ℓ.

No action outside these lifts can improve any of the bounds: the [Dickson list, Guralnick–Zieve Theorem A.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n2-p11-p.pdf) bounds non-Borel proper subgroup order by max(p+1,60), which is strictly less than pℓ here. There is no proper subfield group over a prime field. Any subgroup of a Borel with order at least pℓ must contain U (otherwise it injects into C_T); it is then some B_h. Hence any nontrivial transitive action of degree at most (p+1)M lies in the stated bank grammar. Trivial actions supply no information. When M=1 a nontrivial action is necessary to distinguish cyclic from Borel even though the gcd condition is automatic. Integer replay of the lcm–minimum-sum calculation covered all M from 1 to 750 (with the nonempty convention handled separately at 1).

The [ramified Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) distinguishes the common local mark from independent projected reads. Three historical prompts for the proof were [March pair-stabilizer orbit accounting](https://github.com/eliottcassidy2000/math/commit/f14122f48d3b7e22576f96968c07fc5b00ce2549) for retaining orbit multiplicities, [July CRT small-bank failures](https://github.com/eliottcassidy2000/math/commit/cf5ef3585197b776448528754c46b61c98fb600e) for minimizing the right objective rather than assuming one clock suffices, and [December transversal tiles](https://github.com/eliottcassidy2000/math/commit/772a94c17befc68976c9760e70d3dd0a9cc96c00) for charging each required factor to a named observation. This recovers local subgroup pairs, not the Frobenius generator and not an analytic estimate.
