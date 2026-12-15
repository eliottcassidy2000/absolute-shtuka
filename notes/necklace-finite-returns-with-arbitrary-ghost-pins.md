# MC3 signed returns: exact support criterion for integral gluing with ghost pins

The [MC3 archive](https://github.com/eliottcassidy2000/math/blob/04523985285c3dc5f4eadba05695633940a05fa3/research/mc3-all-anchors-signed-gluing-by-lcm-projectors.md) uses the cycle semiring from [Bridoux–Crespelle–Phan–Richard](https://arxiv.org/abs/2504.11943v2). We work in its **completed signed necklace carrier**, not the finite nonnegative division problem. Extend [Euler's square-return private ghost](https://github.com/eliottcassidy2000/math/blob/6b6d8e92fb5e5e546e5c8726e3ccb0bc76a98949/research/witt-all-prime-square-returns-hide-any-squarefree-ghost.md) to an exact criterion for an arbitrary bank.

## Criterion

For a set of anchor lengths A, visible ghost indices are U=⋃_(a∈A) a·ℕ_{>0}. Let S be a set of additional named indices with prescribed integer ghost values, and put F=U∪S. For an index n∉F define its **incident primes** B_F(n) as those q for which the chain {m : m/q^v_q(m)=n/q^v_q(n)} meets F. Then:

> Every profinitely compatible set of integral reports and pins glues integrally **iff** every n outside F has only finitely many incident primes. Equivalently, every finitely integrally compatible family glues integrally iff this finiteness condition holds.

In particular every finite return bank with **any finite set of compatible ghost pins** has an integral lift. The pins need exact specified integers, not just residues. For an infinite family of prime-power returns F_(q^k_q) indexed by distinct primes, every hidden index has infinitely many incident primes. Conversely an infinite bank whose anchors are products of disjoint pairs of distinct primes has finite incidence at each hidden index: the fixed index must already contain one member of any incident pair. The star bank {F_(2q): q odd prime} has no incident primes at hidden index 1 but infinitely many at hidden index 2.

## CRT construction with pins

The ghost constraints are G(n)≡G(n/q) mod q^v_q(n) for q|n. They characterize the signed integral (or profinite) necklace ghost image by Möbius inversion. Start with a compatible profinite list G and retain the exact integer value G(n) at all fixed sites n∈F. At nonfixed n choose the least nonnegative integer satisfying these finitely many conditions, in ascending order of n:

* At each q∈B_F(n), agree with the q-adic component of G(n) modulo q^(v_q(n)+1).
* At each q|n outside B_F(n), agree with the already chosen value at n/q modulo q^v_q(n).

There is only one condition per prime. On an edge n/q→n, the property of being on a chain meeting F is the same at its two ends. In that case both ends agree with the profinite list to sufficient precision; at a fixed end equality is exact. Otherwise the second rule enforces the edge. So the new integer list satisfies every ghost relation and retains all reports and pins.

For finitely many anchors and finite pins, any incident prime divides an anchor, n, or a positive pin index. Without such a divisor, changing a single prime exponent neither makes n a multiple of an anchor nor reaches another pinned index. Compactness gives the equivalence with finite compatibility: use the product of copies of the compact ring Z-hat, one per ghost coordinate, and impose the closed ghost congruences and fixed-value conditions. An integral lift on every finite subfamily meets the finite intersection test.

## One private counterexample for each infinite-incidence site

Fix a nonfixed s with infinitely many incident primes. Set G(n)=0 below s. At s choose the profinite value with q-component 0 for q|2s and −1/2 otherwise. Above s, choose integer G(n)<n by CRT on the incoming ghost conditions, just as for the square-return construction. This works for **any** s, not just squarefree ones: the incoming primes at s divide s and see zero. All observations and pins are integers. Their necklace coordinates are integers too: the Möbius formula gives rationals integral at every prime.

For each incident q outside 2s, its fixed index on that chain is necessarily s q^j for some j≥1. The prescribed integer there enforces 2G(s)+1≡0 mod q by going down the q-chain. No integral G(s) can satisfy this for infinitely many q. On the other hand any finite subfamily admits an integral lift while pinning **any finite set of other ghost values** of the constructed list, by the previous construction. This proves necessity also for finite-compatibility descent.

An exact finite replay checked 33,156 edge congruences with mixed anchors and additional exact pins through index 600. The criterion is about arbitrary report families in the completed signed carrier. It neither proves positive MC3 division nor identifies the Witt rows or the height budget in Project 11. It does specify what a source crosswalk would have to preserve: which ghost indices are actually fixed, and which one-prime directions link each missing index to them.
