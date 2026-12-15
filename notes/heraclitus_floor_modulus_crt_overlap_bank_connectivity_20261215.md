# A sharp overlap-bank test for the floor-modulus ladder

**FINITE-EXACT numerical reconstruction test.** The released formula in `M67883.w115894` and `M37013.w459440` in [MIT release part 12](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html) is N_j=G·floor(q/(GΓ^j)) at the positive stages, with G a power of Γ. The [source comparison trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e30875dd77ddb0aa2a98d23eba7d4f0e218e824/notes/hardy_one_address_comparison_and_nonlocal_floor_moduli_20261215.md) proves that a distant pair can be the only conflict. This note characterizes exactly which bank of pairs is sufficient for **every possible label assignment**, and shows the possible overlap patterns are unrestricted even in the full numerical ladder.

## Connectivity is the exact test

Write v_p(i)=v_p(N_i). For every prime power p^a occurring on at least two stages, let S_(p,a) be the stages of valuation at least a. A bank B of checked unordered pairs certifies compatibility with a single integer iff its induced graph on each S_(p,a) is connected. A pair test uses the full gcd of that pair (or its retained prime projection in the projected audit).

For sufficiency, walk the graph inside S_(p,a) to propagate equality mod p^a. This gives all pairwise gcd conditions, which give one integer by CRT prime by prime. For necessity, choose one component of a disconnected S_(p,a), assign p^(a−1) there and zero elsewhere in the p-primary coordinates, and assign zero at all other primes. CRT realizes these local assignments at every stage. Within S_(p,a) the checked edges do not cross the chosen component. Edges leaving S_(p,a) see at most p^(a−1), so they also pass. Yet two vertices in different components disagree at level a. This is an obstruction to a shared representative, not a probabilistic defect.

There is one different hierarchy per prime, not necessarily a common tree. A maximally sparse bank for one prime alone can use a star centered at a stage of highest p-valuation, restricted to the stages with p present. For several primes the chosen pair can pay for several such trees.

## Arbitrary named supports, without accidental overlaps

Let A be the stage count. For each specified odd prime ℓ prescribe an arbitrary support among the A stages. Take M to include ℓ² for each specified prime, and also all the unmarked primes ≤binom(A,2), including 2. Mod ℓ² prescribe residue ℓ on the chosen support and residue 1 elsewhere. At the additional unmarked primes prescribe residue 1 everywhere. These prescriptions give one class r_j mod M per stage. Choose a power of two Γ>M. Starting from u_(A−1)=t≡r_(A−1) mod M, fix a digit d_j∈{1,…,M} such that d_j ≡r_j−Γr_(j+1) mod M. Then u_j=Γu_(j+1)+d_j and q=G u_0 give exactly the required floor quotients.

This already constructs the named-prime projection. To avoid **all incidental overlaps** in the full numerical ladder, write u_j=Γ^(A−1−j)t+c_j. For j<k, every common divisor of u_j,u_k divides the positive constant c_j−Γ^(k−j)c_k, which is the nonempty string of digits between the two stages. There are only finitely many unmarked primes dividing these constants. Any such prime that was not handled in M exceeds binom(A,2). Since it doesn't divide Γ, each relevant pair forbids at most one residue for t, so there is an allowed residue even after considering every pair. Assign one such residue at each remaining prime and choose t by CRT, still arbitrarily large. Thus no unmarked odd prime divides two u's, every marked valuation is exactly 0 or 1 as prescribed, and all u's are odd. Scaling by G=Γ^b just places the same 2-primary support on every stage and adds the single connectivity condition for that support. This construction is an existence proof; it factors finite digit constants and is not claimed polynomial-time for the full unprojected moduli.

## Exact minimum and a computational boundary

Given a simple graph on the nonroot stages with no isolated vertices, put one distinct prime on {u,v} and a second prime on {root,u,v} for each graph edge uv. The pair support forces every uv into the bank. The triple support then forces at least one of root–u and root–v. Conversely the graph edges plus a set of root spokes work precisely when the spoke endpoints cover the graph. This bank is connected, so the common 2-power adds no constraint. The exact optimum is therefore
```
number of graph edges + minimum vertex-cover size.
```
For a concrete one-edge gadget take Γ=512 and normalized quotients (66947005,130755,255) in stage order, with q=G·66947005. The radix digits are 445 and 195. The two root-to-other gcds are 5, and the last two stages have gcd 15. Besides their forced pair one root spoke suffices; either one works.

For the version with **given named primes only** (and optionally the common power of two), the decision problem is NP-complete. The support construction up to the first CRT step uses polynomially many polynomial-size primes and produces binary integers of polynomial length, without factoring any digit constants. A candidate bank is verified by the induced connectivity tests. NP-hardness follows from the graph reduction above and [Karp's original Node Cover result](https://cgi.di.uoa.gr/~sgk/teaching/grad/handouts/karp.pdf). This does not assert the same complexity for the full moduli supplied in unfactored binary form.

## Reconstruction scope

The arithmetic comparison uses address changes and an inequality, not these overlap checks. The result says precisely what one would need to add **if** proposing a common representative on these auxiliary moduli. The one-dimensional floor recurrence does not force the support hypergraphs to be adjacent, nested across primes, or representable by one overlap tree. This neither supplants the source estimate nor constructs an absolute shtuka; it identifies another hypothesis a genuine transport law would have to enforce.
