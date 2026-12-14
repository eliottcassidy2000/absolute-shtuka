# An Artin test for a stationary Frobenius-flow fiber

**Status: proved obstruction to one reconstruction shortcut. Not a proposed definition recovered from Alpöge's release.**

[Scholze, *Gestalten*, Lecture IX, pp. 85–86](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=85) distinguishes the local suspension of the Fargues–Fontaine construction from the proposed arithmetic object carrying a real Frobenius flow. The period on the p-stratum is log p in additive time. He also describes an actual norm-rescaling flow on a Berkovich-motive Gestalt, and explicitly separates that step from constructing the sought shtukas. [Sutherland's audit](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) verifies targets that include Artin holomorphy; it does not list an absolute-shtuka definition as a target. These are separate sources.

**Bad shortcut.** Discard the ambient base and put the local Frobenius maps at all primes into the endomorphisms of one fixed characteristic-zero vector space, asking for one continuous real-time action on that same space whose value at time log p is the local map. This fails already for a rank-one finite-image Artin object.

## Two clocks

Let V be a nonzero finite-dimensional real or complex vector space and let A(t), t≥0, be a continuous semigroup of linear maps with A(0)=1. Suppose distinct primes p and q have finite-order A(log p) and A(log q). Then A(t)=1 for every t.

First, one invertible positive-time value already makes every A(t) invertible. For 0≤t≤t₀, the product A(t)A(t₀−t)=A(t₀) is invertible, and both factors are square matrices. For larger t split t into small pieces. Hence we have a continuous group homomorphism on ℝ, and its kernel is closed. If m and n kill the two finite-order local maps, the kernel contains both m log p and n log q. Their ratio is irrational by unique prime factorization, so the subgroup they generate is dense. The kernel is therefore all of ℝ.

Take the quadratic Artin character of ℚ(i). It is unramified at 3 and 5, with Frobenius value −1 at 3 and +1 at 5: the polynomial x²+1 is irreducible over 𝔽₃ and split over 𝔽₅. Both local data are perfectly well-defined and separately suspendible. Yet they cannot be interpolated by the shortcut on the same fixed rank-one fiber. No analytic conjecture about the Artin L-function enters this counterexample. Inverting Frobenius by convention does not change either sign.

## What the candidate has to retain

A moving-base action can go around distinct closed orbits and return with different holonomies. A global object can also preserve specialization or overlap maps that are not identifications of the two return fibers. The obstruction above does not apply to either possibility. A second, weaker base-space test is that in a Hausdorff continuous flow two points with prescribed periods log p and log q cannot be identified equivariantly as the same nonfixed point: its closed stabilizer would again contain a dense subgroup. Do not infer from this test that a Gestalt or a stack is a Hausdorff point-set quotient.

The missing ingredient is therefore concrete: provide a category of bundles or local objects whose p and q returns remain different loops, specify how a rank-one Artin object specializes to them, and recover the two Frobenius signs as those returns. A mere identification of rational generic vector spaces is insufficient. This also separates this test from the companion [integral overlap obstruction](cyclotomic-overlap-obstruction.md), which challenges a different shortcut.
