# Exact cyclic descent for the odd-order A5 classes over Q

The [direct fixed-field witness method](https://github.com/eliottcassidy2000/math/blob/3f9bb5fb1da064727d4fd030e539678d4d8800d5/research/chebotarev-direct-cyclic-witness-relative-discriminant.md) and [proper-power refinement](https://github.com/eliottcassidy2000/math/blob/67a97fa7259c8134e8b1cb627fb517a264176f46/research/chebotarev-rational-base-proper-power-surcharge.md) can be made exact for these classes. Suppose L/Q has Galois group A5, sigma has order s=3 or 5, H=<sigma>, and E=L^H. Count unramified prime ideals of E in L/E with Frobenius *equal* to sigma. Then:

* For s=5 this is exactly the rational unramified class count, including at every cutoff and for either of the two order-five classes. There is no loss at ramified rational primes.
* For s=3 the only possible extra ideal lies above 2, and there is exactly one when 2 has decomposition group A4 and inertia V4 (and the cutoff includes 2). Otherwise there is none.

All the counted E primes have absolute residue degree one. The single exception is nonetheless ramified in E/Q, so does not give a rational unramified witness.

## Mark the decomposition and inertia jointly

For a prime Q of L above an eligible prime of E, let D and I be its rational decomposition and inertia groups. Then H≤D and H∩I=1: the relative Frobenius has order |H| and the relative extension is unramified. Also D/I is cyclic and contains the image of H. The absolute residue degree of the E prime is [D:IH]. If I=1, D is cyclic; A5 has no larger cyclic subgroup containing H for s=3,5, so D=H and the E prime descends with the same Frobenius. Exactly one rational prime ideal in L above a rational prime in the class has Frobenius equal to sigma: their number is |C_G(sigma)|/s=1. Equivalently, each counted E prime has a unique L prime above it (relative decomposition group H). This argument keeps the marked representative, not just the cyclic order.

If I is nontrivial, D is still solvable by the [local inertia filtration](https://www.imo.universite-paris-saclay.fr/~fontaine/galoisrep.pdf#page=195), so D is proper. For s=5 its possible orders are 5,10,15,20; order 30 is ruled out by simplicity. In orders 15 and 20 the Sylow-5 subgroup would be normal, which would put D inside the order-10 normalizer in A5. Thus D is C5 or the order-10 dihedral normalizer. Its only possible nontrivial normal inertia contains H (any normal subgroup containing a reflection contains their rotations). Such inertia violates H∩I=1.

For s=3 the remaining possible orders are 3,6,12,15. Order 15 is excluded as before. At order 6 the Sylow-3 subgroup is normal and D is its normalizer S3, which has no nontrivial normal subgroup disjoint from H. At order 12 the action on five letters has a fixed point: without one it would have orbit sizes 2 and 3, whose even setwise stabilizer has order 6. Therefore D=A4. Its only nontrivial proper normal subgroup is V4, so I must be V4 and D/I has order 3. This cannot be tame (tame inertia is cyclic), so its residue characteristic is 2.

In that last case the primes of L above 2 identify with the five letters under A5, and H fixes two of them. On the two eligible local factors, Frobenius in H is either sigma or sigma^−1. The order-6 normalizer N_G(H) interchanges the two and inverts sigma: its intersection with a point stabilizer containing H is just H. Hence exactly one local factor contributes to the prescribed representative. Both eligible factors have [D:IH]=1. This proves the exact loss and does not presume either ramified type must occur.

## A smaller conditional witness certificate

Let x≥2. Under the same abelian input used for M50899, with constant C and u=sqrt(x), it suffices that
```
integral_2^x dt/log t
  > C u (s log|disc E| + 60 log x)
    + s(omega_x(r) + epsilon).
```
Here omega_x(r) counts distinct prime divisors of the excluded integer r up to x; epsilon is one only in the order-three exceptional local type at 2. Without the local type one may take epsilon=1 for s=3 and 0 for s=5. The abelian input gives the lower bound for s times the cyclic count; the exact group calculation bounds all its disallowed terms. This preserves the abelian hypothesis, removes the entire secondary residue-degree/ramification ledger in this A5 slice, and is not a Lean replay.

## Three archive transfers
* [Hadwiger torus cuts](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/hadwiger_sparse_axial_torus_half_loss_20261210.md) keep distinct seam types and budget them separately. Here tame and wild inertia have different admissible groups; a raw ramification count hides that separation.
* [Zeckendorf diagonal carry](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/duck_zeckendorf_20260925.md) keeps the one mark that survives an aggregate projection. Here the two ramified order-three lifts share their rational prime but the inverse-Frobenius mark selects exactly one.
* [Sudoku marked-address recovery](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/research/sudoku-sixty-four-tiling-address-four-adaptive-trits.md) distinguishes a valid shadow from a named lift. For the order-five classes likewise preserve the marked representative rather than pooling elements of the same order.
