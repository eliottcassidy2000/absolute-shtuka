# Rank-seven planar dual clocks: exact bipolar capacity and symmetry obstruction to one p³ channel

The overlapping fixtures of [Euclid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) make the reduced dual Laplacian the residual matrix; [Nemenyi's theta envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ab178219c3e0288c48c45eb90ecb9cd07523962/research/nemenyi-project03-shared-hub-theta-sharp-minor-and-280-root-fixture.md) gives the exact shared-hub minor price. Here is a larger determinant envelope, and a reason its exact geometric maximizer cannot achieve the sought cyclic torsion.

## Hexagonal bipyramid (eight dual vertices)

Take the planar dual consisting of a six-cycle and two distinct hubs, each connected to every rim vertex, with no hub-hub edge. Allocate positive weights a to the six rim edges and b to the twelve spokes. B=6a+12b is the total half-length. The nonzero Laplacian eigenvalues are

    6b, 8b, 2b+a (twice), 2b+3a (twice), 2b+4a.

The first two follow from the hub difference and hub-vs-rim constant contrast; the remaining five are the nonconstant six-cycle Fourier modes. Therefore the tree sum is

    τ=6b²(2b+a)²(2b+3a)²(2b+4a).

For arbitrary nonnegative weights with sum B on this same graph, log(det grounded Laplacian) is strictly concave whenever the support is connected, since the grounded matrix depends injectively and linearly on the edge weights and logdet is strictly concave on positive definite matrices. Averaging over the dihedral rim action and hub swap preserves B and cannot decrease the tree sum. The maximizer must be invariant under these actions, hence has precisely the form above. Disconnected support gives zero. The unique continuous maximizing ratio t=a/b solves

    6/(2+3t)+4/(2+4t)−5/(t+2)=0,
    t=(11+sqrt(601))/24.

The derivative sign is the sign of −24t²+22t+20 for t≥0. Thus the exact envelope is

    τ≤C B⁷,
    C=6(2+3t)²(2+4t)/(6⁷(t+2)⁵)
     ≈0.000013794094489339674.

This is 11.360029958 times the rank-seven disjoint determinant envelope and 3.616039106 times the rank-seven shared-hub theta envelope. Those are comparisons at equal total physical half-length, not achieved prime or root savings. Integer-weight optimum can only be smaller. The primal is the planar dual of this bipyramid, with even subdivisions; Euclid's face-cycle compiler provides the integral realization subject to the prime and shore gate.

## Symmetry obstruction, general weighted planar duals

In the rank-seven local model let p be the residue prime, q≥2, h≥8, and pairwise coprime m,n,h satisfy q m n h | p−1. The shore allocation for an even subdivision of a connected plane graph of cycle rank seven requires m≥B−5 and n≥B+1, so

    B <= sqrt(p/16)+5.

Primal bridges or loops do not improve the bound: they still consume path lengths. The eight-vertex dual full Laplacian L has trace at most 2B. For p>8, its p-primary critical group agrees with the cokernel on the zero-sum lattice over Z_p: split off the constants using division by 8, and quotient by the constants equivalently. The grounded Laplacian gives that critical group by the standard basis of vertex differences.

Suppose an actual weight-preserving vertex involution swaps t pairs, with 2≤t≤4. The zero-sum lattice decomposes integrally over Z_p via the idempotents (1±σ)/2, into ranks 7−t and t. Both ranks are at most five. Each block is the extension of a rational invariant-lattice endomorphism and its determinant is an integer: take the saturated intersection of the rational eigenspace with the zero-sum integral lattice. It is positive because the graph is connected. Its real eigenvalues are part of the spectrum of L, bounded by trace 2B.

If p≥400, 2B≤sqrt(p), so both integer determinants are ≤p^(5/2)<p³. If p<400, B≤10, and the tree theorem plus AM–GM yields τ≤(20/7)^7/8<200<p³ (p≥17). Thus at every eligible prime neither block can hold a factor of order p³. A direct sum of two nonzero p-primary groups cannot be cyclic. Consequently:

**No cyclic order-p³ Smith channel in a rank-seven weighted planar-dual clock can carry a weight-preserving involution that exchanges two or more vertex pairs.** In particular no vertex-transitive weighted dual on eight vertices works. For the latter, a Sylow 2-subgroup containing a Sylow 2-subgroup of one vertex stabilizer acts transitively because its orbit has size eight; a central involution in that 2-group acts fixed-point-freely (if it fixes one vertex it fixes all), hence swaps four pairs.

A similar necessary condition in rank r=2E+1 is that a cyclic p^E channel requires some rational involution block of dimension at least 2E whenever 2B≤sqrt(p). Such a block cannot occur if the involution swaps between two and E+1 pairs, for E≥2. This is a sufficient symmetry obstruction, not a claim that asymmetric data suffice.

The hexagonal bipyramid maximizer has the half-turn of the rim fixing the hubs and swapping three pairs, so it is excluded by the theorem. Even more directly its tree polynomial is the product of five linear forms (some repeated), each smaller than p for sufficiently large eligible p; no torsion at p can occur in this exact two-weight family. **The geometry must be symmetry-broken, not simply uniformly scaled.** The 11 independently found optimal companion radices in [Euler's census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fbcbf5f0c569a48a9770e5511efb5863d8d186b5/research/euler-project03-exact-optimal-constant-radix-family.md) show why allowing nonuniform weights is arithmetically important. The actual overlapping cyclic p³ construction remains open.

## Replay

For every 1≤a,b≤12, form the eight-by-eight integer Laplacian by incrementing both diagonals of each named edge by its weight and subtraction in its two off-diagonals. Delete row and column zero. Bareiss elimination compared all 144 integer reduced determinants with the displayed polynomial, no discrepancy. The real continuous optimization is analytic, not an empirical fit.

## Archive connections

- [March S116n32 eigenvalue operations and Hurwitz log addresses](https://github.com/eliottcassidy2000/math/commit/b2c16df62a279ca88119fc5887fd01aede1dfa24): the old cube spectrum distinguishes spectral sum and product. Here trace prices each *separate* involution block before multiplying, rather than claiming a determinant controls a physical clock.
- [March S20ca orbifold stabilizer register](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7): large stabilizers change the correspondence between physical and quotient marks. Here they genuinely split the p-primary lattice; a quotient that retained only the tree count would miss the obstruction. No orbifold structure on the arithmetic base is asserted.
- [Two-shell Hurwitz cubature repair](https://github.com/eliottcassidy2000/math/commit/aa310457b27458ceb0919448931134feb082cdaa): the two distinct symmetry orbits require distinct masses for a sharp invariant. The bipyramid similarly has rim and spoke orbits with unequal optimal ratio; averaging preserves the real optimization objective but not cyclic Smith feasibility.

No global absolute-shtuka reconstruction or Gilbreath proof.
