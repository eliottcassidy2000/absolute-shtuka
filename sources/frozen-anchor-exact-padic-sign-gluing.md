# Even exact p-adic signed units do not glue unless their signs agree

The [frozen-anchor obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94460768f040de17404c7ee0ff2886d74098890a/sources/frozen-anchors-local-global-height-and-unit-obstruction.md) distinguishes full rank at all primes from an integral unit determinant. Here even requiring the *actual determinant* to equal +1 or −1 in every Z_p does not suffice if those signs may depend on p. For one movable column there is an exact replacement.

## Minimal two-anchor obstruction

Freeze u=(1,0), v=(c,D), with gcd(c,D)=1 and D>0, in Z². A common partner x=(a,b) must satisfy
```
b=±1,     c b−D a=±1.
```
Over Z_p this is possible iff c≡+1 or −1 modulo p^v_p(D). The two signs can be chosen independently at each prime. Globally the criterion is c≡+1 or −1 modulo D, with a *single sign*. These statements follow by setting b=1 without loss of generality and solving for a. For (c,D)=(5,12), take a=1/3 over Z_2 and a=1/2 over Z_3, always b=1; these give opposite signs. At primes outside {2,3}, either choice is integral locally. But 5 is not ±1 modulo 12. This is the smallest D in the two-anchor normalization: the congruences ±1 coincide modulo 2; to have two prime-power factors that distinguish them, the minimal modulus is 4·3=12, smaller than the first product 3·5 of two odd prime factors. The two frozen vectors in any primitive independent pair can be put into this normalization by an integral change of frame.

This can coexist with an arbitrary fixed marked modulus M. Choose two distinct odd primes outside M, assign opposite signs to c modulo them and let D be their product. Prescribe b=1 and a=(c−1)/D modulo M, which is meaningful as gcd(D,M)=1. At primes dividing M use that same rational formula over Z_p; at primes dividing D choose their respective signs. The independent p-adic comparisons all exist, and the signed integral lift still does not.

## Complete criterion for one movable column

Given finitely many frozen sublattices F_i⊂Z^k, require F_i+Zx=Z^k for one x≡x0 mod M. Compute the Smith quotient G_i=Z^k/F_i. A necessary condition is that every G_i is cyclic. Discard trivial quotients. For G_i=Z choose a fixed surjective form ℓ_i: Z^k→Z, and introduce a sign σ_i∈{−1,1}. For finite G_i=Z/q_i choose a surjection λ_i to that group. The exact constraints are
```
ℓ_i(x)=σ_i             for the infinite cyclic quotients,
λ_i(x) ∈ (Z/q_i)^×    for the finite cyclic quotients.
```
Set Q=lcm(M,q_1,q_2,…), using only the finite quotient moduli. Enumerate the finite residues r mod Q satisfying the mark and all finite-quotient unit tests. For each r and each single global sign vector σ, solve
```
L y = (σ−Lr)/Q,       x=r+Qy,
```
where L has rows ℓ_i and a nonintegral right side discards that branch. Smith normal form gives an exact divisibility and zero-row test. This is necessary and sufficient, and returns the whole solution set as a finite union of integral affine lattices. Equivalently a *single* sign vector that admits compatible local lifts at all primes always glues: choose the residues of those local lifts at the primes of Q, combine them by CRT, then apply the same Smith divisibility test at every prime to that fixed right side.

For fixed anchors this is also a quantitative result. Choose each r in [0,Q)^k, making the right-hand side bounded independently of M. Among that fixed finite set of integral right sides, choose any bounded Smith solution whenever one exists. Since Q=O(M) for fixed q_i, every feasible chart has an O(M) lift. No spare column is needed once exact compatibility has been checked.

## What the extra mark stores

A local rank bit cannot distinguish the two determinants, even if a p-adic audit strengthens the bit to “literally one of ±1.” The signs form a named vector living in a finite cube, and the global Smith quotient tests that vector against the very same integral frame. This is an exact lattice model for keeping a marked overlap across all primes, not a proof that a specific global Frobenius comparison exists for the source's auxiliary sections.
