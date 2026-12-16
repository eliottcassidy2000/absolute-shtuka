# The free-root winding price can have arbitrarily more phase than its zero set

The [critical-component gcd theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f56977b4817c72fe7f18b5bf16c5d2a5bf7e744/notes/marked-winding-critical-component-gcd-exact-rooted-period.md) gives two bounds on the eventual free-root period: the least period of the zero-excess set, and the lcm of all critical gcds. They need not agree even in a cactus. For every h≥2 the bounds can be **2 and 2h**, with the *full* price attaining 2h. The critical component discarded by the zero-set test is visible at excess one.

## Two bouquets and a zero-step connector

Use an M-clock, M≥3, with ordinary unit traversal cost. At A place a pure forward ring of winding 2 and length 2M, and a winding-one ring of length M+2. At B place a pure forward ring of winding 2h and length 2hM, and a winding-one ring of length M+1. The extra length in the slow rings consists of zero-step edges, and both bases may carry label zero. Connect the hubs with two zero-step edges; all other ring vertices are private. This is a finite marked cactus. Its fastest slope is M. A closed trip visiting both hubs pays at least four excess for the connector, so such trips cannot beat the single-hub excess of at most two at large positive target n.

At A, for every sufficiently large n, the excess over Mn is zero for even n and two for odd n. At B, zero excess is possible exactly when 2h divides n. Excess one is possible exactly when n≡1 mod 2h: take the slow ring once forward, with the rest supplied by fast rings; every other nonzero-cost use has excess at least two or requires reversing an edge on a ring. This can be seen by canceling oppositely traversed tree and cycle edges in the closed walk; such pairs cost at least two without changing winding. Reversing a ring changes the reduced cost by the positive winding term in addition to its length, so it cannot give excess one.

The eventual free-root excess is consequently
```
0    n even
1    n≡1 mod 2h
2    n odd and n≢1 mod 2h .
```
Its zero-set period is 2, but its level-one indicator has least period 2h, forcing the full period. Both hubs have the same leading slope, and a unit winding exists everywhere via the connector. Feasibility and the zero-price phase still do not identify the full correction.

## Compute the full period from the nonzero price layers

For any finite family of rooted eventual excess tables E_i on residues modulo their critical gcds d_i, the free table is their lower envelope. For every distinct threshold c in those tables, form U_c, the union of the congruence classes r mod d_i with E_i(r)≤c. A candidate shift preserves the free price **iff** it preserves every U_c, not just U_0. The exact period is therefore the lcm of the least periods of those sublevel unions.

The test does not require an array indexed by the full lcm L. To check U_c⊆U_c+t, test each generating coset for full coverage by the shifted cosets. Compute the covered density inside it by inclusion-exclusion; each intersection is empty or a single CRT coset with density the reciprocal of its modulus. For periodic sets full coverage is equivalent to exact equality of densities inside the chosen coset. Inclusion suffices because translating preserves cardinality in Z/L. Starting at L and attempting its prime-factor divisions gives the least period by these tests. This algorithm may be exponential in the number of listed cosets; it is independent of enumeration of all L residues.

Compare the [two-port potential](https://github.com/eliottcassidy2000/math/blob/c2452c7b944da67722c0980b9509b77243a2e8ee/research/gilbreath-wheel78-two-port-transfer-no-multiturn-discount.md) and [hidden one-bit Pell clock](https://github.com/eliottcassidy2000/math/blob/91d94f193e609ac420f53ba2aed4c4d0f2cd55e1/research/collatz-pell-one-bit-adaptive-full-clock.md): one low threshold can see less than the full periodic profile. This example and algorithm concern finite comparison clocks, not cross-prime gluing.
