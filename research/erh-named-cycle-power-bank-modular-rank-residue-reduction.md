# Named cycle-type power banks modulo ell reduce to the residue of n

Let B(G) have rows indexed by positive exponents d and columns indexed by the ordinary permutation cycle types, with entry the number of g in G whose g^d has that type. For A_n this combines any split classes with the same cycle type. A full period of d suffices, so this is a finite count lattice. The [alternating-group parity repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff29dc52bad06e8068be628c35f24dd650b9520a/research/erh-full-depth-power-bank-alternating-group-parity-probe.md) gives full attained-order rank over Q but does not give modular saturation.

**Theorem.** For either family G_n=S_n or A_n, and every prime ell, put r=n mod ell. The rank of the full named bank over F_ell is exactly that of B(G_r) over F_ell. Use the trivial group in degree zero or one. In particular the 2-rank is always one, and for n divisible by ell the ell-rank is one. When n≥ell and ell is odd, every row with ell|d is zero modulo ell. The nonzero row system is a fixed injective, signed column lift of the corresponding smaller-degree bank.

## Fixed points of a subgroup acting by conjugation

For a fixed column type and exponent, the set counted is invariant under conjugation by every permutation, including when the counted group is A_n. Let an ell-subgroup P act by conjugation. The sizes of its nontrivial orbits vanish modulo ell. The power-count rows are consequently obtained modulo ell by counting only the elements commuting with P.

Write n=r+sum_{j≥1} a_j ell^j in base ell, with 0≤a_j<ell. Construct P as a direct product over disjoint blocks: use an iterated wreath ell-subgroup acting transitively on each block of length ell^j, with r points fixed. In a block of size ell^j, use the usual ell-cycles on disjoint subblocks of length ell, together with the transitive iterated wreath action permuting the subblocks. Its centralizer on that block is C_ell. Indeed an element commuting with a transitive group is determined by where it sends one point, and that image must be fixed by the point stabilizer. The point stabilizer contains a full ell-cycle on every other length-ell subblock. Thus there are at most ell possibilities for the image. Rotating all subblocks together gives ell commuting permutations. Each nonidentity rotation has ell^(j−1) cycles of length ell. For j=1 the same proof just uses one ell-cycle.

A commuting permutation must preserve every named large block, even when two blocks have the same size: the independent subgroup supported on one block moves exactly that block and its common set of moved points must be invariant. It can permute the r fixed points freely. Thus the fixed elements in S_n form the product of one C_ell per large block and S_r. For odd ell all those rotations are even, so within A_n replace S_r by A_r.

## Injective column lift

For ell not dividing d, each independent block rotation is permuted by powering. At height j, choose k_j nonidentity rotations among its a_j blocks. This adds sum_j k_j ell^(j−1) cycles of length ell, and fixes the remaining points in those blocks. The corresponding coefficient is

    product_j binom(a_j,k_j) (ell−1)^k_j mod ell.

No two digit choices give the same number of added ell-cycles. The small type on r<ell points has no ell-cycle, so the contribution with all block rotations nonidentity lives in a disjoint, recognizable type sector and has coefficient (−1)^(sum a_j), a unit. On this sector projection recovers the small-bank row up to the fixed unit. All other columns are fixed signed copies of small columns or zero. If ell divides d and there is a large block, every rotation there maps to the identity, giving a multiplicity factor ell, hence a zero row. The exponents coprime to ell still realize every small power row: the exponent of G_r is prime to ell, so use CRT to represent any class of exponents by a number coprime to ell. This proves equality, not just an upper bound.

At ell=2 the S_n argument is unchanged. For A_n a rotation in a block of size 2 is odd and is forced to be trivial, since there is at most one such block and r≤1. Every larger block rotation is even, so the remaining argument is identical after dropping the size-two block factor. If there is no remaining large block, the fixed subgroup is trivial and every row reduces to the identity-type row. In all cases the rank is one. Finally n<ell requires no reduction, since r=n.

For example, at n=ell^2 the fixed group at an odd ell is C_ell. A row with d coprime to ell is the difference of the identity type and the type made of ell disjoint ell-cycles; a row with ell|d vanishes. Thus rational full rank can coexist with precisely one unit Smith factor at this auxiliary prime, regardless of the many distinct orders realized in degree ell^2.

This is a finite modular count result. It neither claims higher ell-adic Smith exponents nor detects locations of Hecke zeros.
