# Exact ramified coset counts, and the remaining A5 class

The [odd-order A5 descent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/834265f4df47c39826a3f297ad980b60afc91b16/research/chebotarev-a5-odd-classes-exact-cyclic-local-loss.md) can be completed for the involutions. The same calculation gives a general local correction to the [unramified proper-power inversion](https://github.com/eliottcassidy2000/math/blob/6dea1714f7386dfccf33d53a833a63531a4a1c92/research/chebotarev-power-class-mobius-inversion-over-general-base.md).

## Exact local correction for any finite Galois extension L/K

Let G=Gal(L/K), let sigma have order s, and put E=L^<sigma>. At a base prime v mark D (decomposition), I (inertia), and a lift phi of arithmetic Frobenius in D/I. Put F=|D/I|. If s does not divide F, no prime of E over v is unramified in L/E with relative Frobenius sigma. If s divides F, put f=F/s. All such primes have relative residue degree f over v, and their exact number is
```
(|C_G(sigma)|/|D|) * | class_G(sigma) intersect (phi^f I) |.
```
Each contributes at norm (Nv)^f. Thus the ramified correction to the unramified transfer is an exact finite sum of these terms, with no bound on inertia or residue families needed.

Indeed, L-primes above v are indexed by cosets gD. The relative decomposition is the whole <sigma> and relative inertia must be trivial. This means g^−1 sigma g lies in D with image of order s in D/I. Relative Frobenius is arithmetic Frobenius raised to f on residue fields, so the image must be phi^f I. Conversely membership in that coset already ensures image order s and hence trivial intersection of the relative cyclic decomposition group with inertia. Thus the eligible g form |C_G(sigma)| copies of the displayed intersection, and each gD contributes |D| such g (the coset condition is D-stable since D/I is abelian). Each eligible prime of E has a unique L-prime above it. The [local filtration reference](https://www.imo.universite-paris-saclay.fr/~fontaine/galoisrep.pdf#page=195) gives the quotient identification and solvability of D.

## Involutions in A5 over Q

Here s=2 and |C_G(sigma)|=4. For unramified p, the only eligible D is C2, giving exactly two counted E-primes per rational prime in the class. For ramified p, the exact eligible local pairs (D,I) are:
```
D         I       | class intersect phi I |   counted E-primes
V4        C2                 2                      2
S3        C3                 3                      2
D10       C5                 5                      2
```
Every row has F=2 so f=1. Here D10 denotes the group of order 10. To see completeness, D is proper by local solvability, and its order, divisible by 2, is one of 2,4,6,10,12: 20 would normalize its Sylow-5 subgroup, and 30 is impossible by simplicity. Order 2 cannot contribute at a ramified prime. Order 4 is V4; order 6 or 10 normalizes the Sylow-3 or Sylow-5 subgroup and is S3 or D10 respectively. For order 12 the subgroup is an A4 point stabilizer, whose nontrivial proper normal subgroup is V4 containing every involution of D. In each eligible row the Frobenius coset contains exactly the indicated involutions. The list specifies the effect **if** that local type occurs, not existence of an A5 extension with any prescribed type.

At tame primes, cyclic inertia with reflection action further forces p≡−1 mod 3 in the S3 row and p≡−1 mod 5 in the D10 row; this uses the [tame Frobenius power action](https://academic.oup.com/imrn/article/2018/19/5974/3091115). The wild exceptions to those tests can only be p=3 and p=5 respectively.

Thus half the cyclic count over E, minus the number of rational primes of the three types up to x, equals the exact unramified involution-class count. This completes the nonidentity A5 classes over Q, and incurs no residue-degree loss. Substituting this into a witness bound still needs the original abelian estimate; it is not a Lean replay.

## Archive comparisons
* [Frieze wedge doubletons](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/research/frieze-wedge-all-unit-shears-crt-order-obstruction.md) distinguish an exact fiber law from an upper bound on collisions; the involution fibers are genuinely doubletons in all three ramified cases.
* [Petersen/Golay sheets](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/petersen_norm_R10_golay_parity_20261211.md) distinguish a common unmarked chart from a parity-sensitive lift; here the chosen Frobenius coset, not just F, is the extra mark.
* [Tournament determinant replay](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/perfect_square_det.out) counts exact fibers rather than averaging their possible sizes; the test here counts only group elements in the actual Frobenius coset, not every conjugate in D.
