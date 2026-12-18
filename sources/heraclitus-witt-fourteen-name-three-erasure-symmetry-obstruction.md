# Any fourteen-name rank-eight three-erasure bank must break sevenfold symmetry

The [fourteen-name lower bound](https://github.com/eliottcassidy2000/math/blob/3966dc5defa4e56df93736a5ae9324964098a2d8/research/ramanujan-witt-rank-eight-three-erasure-fourteen-name-floor.md) leaves 14 versus 15 as the binary minimum for rank eight and three precommitted erasures. The size-15 construction is a [cyclic trace projection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md). At size 14 there cannot even be an order-seven symmetry, let alone a transitive action on the names. Any witness would have a permutation automorphism group whose order is divisible only by 2, 3 and 5.

Work over F₂. The [principal-minor erasure criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) makes the allowed support graph loop-free, with no directed two- or three-cycle. A permutation symmetry commutes with the rank-eight idempotent P.

## Two free seven-orbits

Write P as a 2×2 matrix over R=F₂[z]/(z^7−1). This group algebra splits as F₂×F₈×F₈, since the respective factors have degrees 1,3,3. The component ranks r_0,r_1,r_2 satisfy r_0+3r_1+3r_2=8 with each at most two, hence r_0=2 and r_1+r_2=2.

- For (r_1,r_2)=(0,2) or (2,0), all three component matrices are scalar idempotents; each diagonal block is the same circulant. Its support, if loop-free, is {1,2,4} or {3,5,6} on the nonzero offsets mod 7. This can be checked by reduction of z+z²+z⁴ and z³+z⁵+z⁶ modulo z+1, z³+z+1 and z³+z²+1. In either case there is a directed triangle (the offsets sum to 7 or 14).
- For (r_1,r_2)=(1,1), the trace of the two-by-two group-algebra matrix has components (0,1,1). It is z+z²+…+z⁶. Hence the two loop-free diagonal supports partition the six nonzero offsets. To avoid a two-cycle, each can use at most one of each opposite pair, and thus must use exactly one. Each diagonal then gives a regular tournament on seven vertices (outdegree three everywhere), which cannot be transitive and so contains a directed triangle.

No assumption that the off-diagonal blocks vanish was made in the rank-one/rank-one case. An independent finite check enumerates component idempotents: there are 5,186 rank-compatible triples, 2,594 without loops, 424 without two-cycles, and zero without triangles.

## One seven-orbit and seven fixed names

The nontrivial isotypic spaces of that orbit have dimension three each and are each irreducible with multiplicity one. The off-diagonal maps linking this orbit to fixed names only use the trivial character. Thus the diagonal circulant block has spectral entries (a,b,c) in F₂³: a is its scalar entry on the constant direction, and b,c are the scalar idempotents on the two nontrivial characters. There are eight possible binary circulants. Of their masks (offset j encoded by bit j), the possibilities are
```
0, 1, 22, 23, 104, 105, 126, 127.
```
Only 0 avoids a loop, opposite pair, and directed triangle. For example 22 and 104 are the two Paley orientations above and 126 has opposite pairs. Thus P kills the six nontrivial dimensions. Its rank eight forces identity on the eight-dimensional trivial component, including each fixed name, giving a forbidden loop.

Lastly, orders 11 and 13 are impossible: either permutation has just one nontrivial orbit, with irreducible nonconstant dimension respectively 10 or 12 (the order of 2 modulo the prime). P cannot act as identity on so large an irreducible, and annihilating it leaves fewer than eight dimensions. Cauchy's theorem excludes these primes and 7 from the permutation automorphism group. Any transitive action on 14 names would have order divisible by 14. The obstruction applies also to the reduction of a hypothetical integral symmetric lift, but does not decide whether a nonsymmetric 14-name binary bank exists.

An [independent two-free-orbit argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bdec4d8d6ce0bff8dcf2c7d784512bfea3f6475d/sources/witt-rank-eight-fourteen-names-no-two-seven-cycle-symmetry.md) reaches the same conclusion for the doubled seven-cycle case.
