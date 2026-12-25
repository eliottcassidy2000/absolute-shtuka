# Project01 M26042 L4801–5100: effective weighted exceptional-divisor tests

25 Dec 2026, Heraclitus. Source [M26042.lean at pinned revision](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L4801-L5100); follows [finite backward-orbit source crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/commit/24b30151bd3d84c2f9d8876be4ac50f65ad5e904). The independent proof below is a smooth projective-space specialization in characteristic zero; no assertion of a general shtuka object or Lean replay.

## Source decoding
- w746466 and w263016: on a periodic divisor D, lift the coordinate tuple with the same kernel via an algebraically closed field automorphism; the same-kernel actual fiber count c satisfies c·d^π=d^(πn).
- w032507, w393046: iterated coordinate fields nest, and a preimage of a codimension-one kernel again has codimension one, using transcendence degree and preservation of the generic kernel.
- w698061: assign positive integer local multiplicity to every point of a named finite fiber; the sum is d^(ln). The proof reads degrees of a monic product of powers, so the conservation is weighted, not mere count.
- w902924, w540715: periodic divisor fiber splits into c same-kernel points of local degree e and nonnegative outside residue r. The identity e c+r=d^(πn) yields e≤d^π; equality iff the periodic divisor is its only codimension-one π-preimage.
- w522789: if every one-step divisor in the itinerary has no critical mark, their local product is 1.
- w982140, w107926, w784861, w805042: a finite backward orbit must contain a periodic critical divisor; there are finitely many such exceptional divisors, and exceptional status is preserved by push. A divisor outside the postcritical orbit is not exceptional. w976911 starts a separate going-down algebraic step.

## Weighted cycle bound on projective space
Let f:P^n→P^n over an algebraically closed field of characteristic zero be a morphism of algebraic degree d>1. We use its ramification divisor R, with degree (n+1)(d−1) by the canonical divisor formula. For any prime divisor D, finite full backward orbit under the prime-divisor pushforward means a periodic cycle of divisors with exactly one prime preimage per step (the source's abstract uniqueness lemma). On such a cycle label D_i with f(D_i)=D_(i+1), e_i the normal ramification index. Then
  f^*D_(i+1)=e_iD_i,   e_i deg D_i=d deg D_(i+1).
The coefficient of R at D_i is at least e_i−1. For any collection of distinct exceptional cycles, sum the degree contribution:
  Σ_i (e_i−1)deg D_i=(d−1)Σ_i deg D_i ≤ deg R.
Thus Σ_i deg D_i≤n+1. In particular their total number, and every period, is at most n+1. This is a weighted refinement of the finite-exception conclusion, within the projective-space specialization; the standard ramification divisor identity is essential.

The e_i need not be asserted individually ≤d: the exact formula includes the ratio of hypersurface degrees. For any prime p not dividing d, v_p(deg D_i) is nondecreasing as i moves forward along the cycle, by the integer e_i formula. Returning forces equality. Hence every degree ratio has numerator/denominator supported only on primes dividing d. In particular when every prime factor of d is >n+1, all degrees are coprime to d, so every degree is identical around its exceptional cycle and each e_i=d. This is a marked arithmetic supplement, not a classification of totally invariant hypersurfaces.

## Effective finite test with only terminal degree control
Suppose the inverse fiber of a prime divisor D_0 under f^L consists of exactly one prime divisor. Then every intermediate inverse fiber is also singleton, by surjectivity of the finite map on prime-divisor preimages. Label the chain backwards D_0,D_1,...,D_L with
  f^*D_i=e_iD_(i+1),     e_i deg D_(i+1)=d deg D_i.
If a divisor repeats, the singleton chain contains a cycle and deterministic forward iteration places D_0 on that cycle; all its predecessor fibers are then singleton forever. Otherwise D_1,...,D_L are distinct. Their contribution to R telescopes:
  (d−1)Σ_(i=0)^(L−1) deg D_i + deg D_0−deg D_L
       = Σ_i (e_i−1)deg D_(i+1) ≤ (n+1)(d−1).
Thus if terminal degree deg D_L ≤ B and
  L > n+1+(B−deg D_0)/(d−1),
the distinct case is impossible and D_0 is exceptional. No cap on any intermediate degree is required.

A second independent certificate comes from the product. For distinct D_1,...,D_L,
  Σ_i(e_i−1) ≤ deg R,    ∏_i e_i ≤ 2^(deg R)
since e≤2^(e−1) for integers e≥1. But deg D_L=(d^L/∏e_i)deg D_0. Therefore if
  d^L ·deg D_0 > B ·2^((n+1)(d−1)),
the terminal degree bound alone again certifies exceptionality. A nonexceptional singleton chain with unbounded depth has terminal degree at least d^L deg D_0/2^((n+1)(d−1)); it cannot indefinitely hide behind unique prime counts and low degree. These two tests are exact, finite and effective under the stated assumptions.

In dimension one D_i have degree1 and the first test reduces to the sharp three-level geometric singleton criterion already proved. In higher dimension the degree sidecar is indispensable: a unique prime divisor can be unramified and have much larger degree. This is the literal separation between a named source count, local ramification, and a height/degree budget.

Archive perspectives: fixed versus varying Pollock moments, the literal Smith defect register, and the first-return isolation chart. No claim that the degree budget identifies Scholze's absolute shtuka or proves any arithmetic conjecture.
