# Cyclic trace projections for precommitted top-rank erasures modulo 2

The [precommitted erasure test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) asks whether deleting named terms from a fixed coefficient matrix leaves an invertible top basis. Over F₂ it is equivalent to having no short directed cycles in a projection. Here is a constructive family for that parity test, and a sharp answer for two erasures **over F₂**.

For k≥2 let n=2^k−1, let S be the cyclic shift matrix on n names over F₂, and put
```
P = S + S² + S⁴ + ... + S^(2^(k−1)).
```
In characteristic two the summands commute and square by doubling their exponents, so P²=P using S^n=I. Over F_(2^k) the cyclic shift diagonalizes at the nonzero field elements z. The corresponding eigenvalue of P is the field trace Tr(z), which is 0 or 1. The trace is not identically zero (its polynomial degree is 2^(k−1)<2^k) and is F₂-linear, hence P has rank exactly 2^(k−1).

The directed support steps are the powers of two through 2^(k−1). A directed cycle gives a nonempty sum of such steps divisible by n. If two equal steps occur, replace them by the next power of two; at the largest step the replacement is 1, since 2^k≡1 mod n. Each replacement preserves the residue and reduces the number of steps, never making the list empty. At the end the list has all distinct steps. A positive distinct-step sum divisible by n must contain all k steps, since their total is n. Thus the shortest cycle has length k; using each step once realizes a simple k-cycle (partial sums are strictly increasing and below n).

Consequently P passes the parity test for k−1 erasures. To obtain a literal precommitted bank over F₂, take an inclusion C of the image of P and a coordinate map A equal to projection P followed by coordinates on its image; then AC=I and CA=P. Block sums preserve the guarantee, so every rank divisible by 2^(k−1) admits such a bank with k−1 tolerable erasures. In particular for **two erasures** choose k=3: exactly the ranks divisible by 4 can pass, since the necessary power-of-two obstruction already forces this divisibility. The rank-four example uses seven names and the directed steps 1,2,4 mod 7. The support triangles are a literal seven-label orientation, not a claim identifying the underlying lattice with a tournament invariant.

For three erasures this construction works at ranks divisible by 8, whereas the necessary characteristic-polynomial bound only forces divisibility by 4. This note leaves that gap open. It also provides no integral lift with all deletion determinants ±1 and no common frame for the Lean source.
