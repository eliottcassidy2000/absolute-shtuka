# Same order eleven, different descent: PSL2(23) versus PSL2(89)

The [marked Frobenius-coset count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c2122f8b8b3ba9fa6d72e31f775f5baa29cc4296/research/chebotarev-exact-ramified-frobenius-cosets-a5-involutions.md) distinguishes the order-11 split tori of PSL₂(23) and PSL₂(89). The first has only degree-one contributions and exactly one possible ramified decomposition/inertia type. The second has degrees 1,2,4 and six Borel correction types. This is conditional on a Galois extension with the stated group and exact for its local data. It changes no abelian analytic hypothesis. The defining field prime p is not the variable rational prime r counted by Chebotarev, and this marked Frobenius is not Frobenius on elliptic 11-torsion.

Let G=PSL₂(F_p) with p=23 or 89, s=11, H=⟨σ⟩ with σ a marked split element of order 11, and E=L^H. Set T=(p−1)/2 (11 or 44) and use G's action on the projective line. The centralizer of σ is the split torus C_T: an element centralizing σ must preserve each eigenline (swapping inverts σ), and the determinant-one diagonal matrices modulo ±1 have order T. The class of σ meets this torus at just σ and σ⁻¹, since any conjugator between elements of that torus permutes their eigenlines. Write U=C_p for translations on the affine line fixing infinity.

## Exact table

Here D and I are the actual local decomposition and inertia groups at r, d|T is divisible by 11, and k|d/11. The listed contribution requires the actual coset condition: the image of the arithmetic Frobenius to the power f in D/I equals the image of one of the two named torus elements σ,σ⁻¹, in the chosen torus chart of D. Otherwise the contribution is zero.

    type           D               I             f            # marked E-primes
    cyclic         C_d             C_k           d/(11k)      T/d
    Borel          U ⋊ C_d         U ⋊ C_k       d/(11k)      T/d

Every prime counted has norm r^f. In the cyclic line k=1 is the unramified case, and k>1 is ramified; in the Borel line k=1 means I=U.

Completeness follows from [Dickson's subgroup list, Theorem A.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n2-p11-p.pdf): a proper subgroup with elements of order 11 in these prime-field cases lies in a Borel or a split dihedral normalizer. There are no subfield groups, the exceptional groups have no factor 11, and the nonsplit torus orders 12 and 45 are coprime to 11. The whole simple group cannot be a local decomposition group, since the local group is solvable. A genuinely dihedral group has abelianization of exponent at most two and cannot give the required cyclic quotient. A subgroup of the affine Borel meets U in either 1 or U. In the former case projection injects it into C_T, giving the cyclic row. In the latter case its commutator contains U because any nontrivial torus element acts faithfully on U; hence I includes U. In either setting the inertia image has order k, and injectivity on order 11 is equivalent to k|d/11.

For a cyclic D there is exactly one class element in an approved Frobenius coset. In the Borel, each of the two torus elements has exactly p conjugate lifts, since x↦μx+b with multiplier μ≠1 is conjugate to x↦μx by a translation. These are all class elements there, from the eigenline criterion. Their two projected images remain distinct in the quotient. Thus the coset intersection has size 1 or p respectively and multiplication by T/|D| gives T/d.

## Consequences on each side of the comparison

* **p=23:** d=11 and k=1. The unramified degree-one row is exactly one E-prime per r in the marked class. The only possible ramified row is (C₂₃⋊C₁₁,C₂₃), contributing one E-prime of norm r when the marked coset agrees. Thus subtraction of that explicit exceptional count gives the exact rational unramified class count.
* **p=89:** unramified cyclic d=11,22,44 gives f=1,2,4 with weights 4,2,1. Among ramified cyclic rows (d,k)=(22,2),(44,2),(44,4), degrees are 1,2,1. The six Borel rows are all pairs (11,1),(22,1),(22,2),(44,1),(44,2),(44,4). The mark cannot be reconstructed from the order alone, because the split class pairs are inverse pairs, not all ten primitive generators.

For tame Borel ramification (r≠p), inertia must be cyclic and therefore k=1. The arithmetic Frobenius acts on translation inertia by its multiplier, which must be r mod p by the tame Frobenius power law. Writing μ for the multiplier of the marked σ, this gives the concrete residue filter

    ord_(F_p*) r = 11 f,       r^f ≡ μ or μ^(-1) mod p.

There are exactly two tame residue classes mod 23. Mod 89 the f=1,2,4 cases supply respectively 2,2,4 classes; in the split torus each is a unique order-11 component and one primitive f-component. These residue tests are necessary for each recorded local type, not existence statements for number fields with prescribed local data. For p=89 any Borel k>1 row can contribute only at the wild rational prime 89. The two distinct modulus sizes therefore differ both in the unramified powering chain and in which inertia corrections are available, even though the central order-11 comparison is common.


## Projective resolvent: what breaks the tie, and what cannot

The degree-(p+1) point-stabilizer resolvent recognizes the cyclic rows and reads d,k exactly. Its local factor types (ramification degree e, residue degree f_res) are two copies of (1,1), followed by (p−1)/d copies of (k,d/k). This is because a diagonal group fixes the two eigenlines and acts freely on the other points, while its inertia subgroup has orbits of size k there. In a Borel row the same resolvent instead gives exactly (1,1),(p,1), regardless of d,k: translation inertia is transitive on the entire affine orbit. Thus it detects the translation sheet but forgets its cyclotomic projection.

Even a bank of every permutation splitting type cannot recover the marked inverse class from an unramified order-11 element: g and g^a for 1≤a≤10 generate exactly the same cyclic subgroup, hence have the same orbit lengths in every G-set. More generally at ramification ordinary splitting types depend on (D,I), not on the chosen Frobenius generator in D/I. This explains why the explicit multiplier/coset read is an actual extra datum. At order 11 there are five inverse-pair classes, so at least three binary bits would be needed to encode the mark without the multiplier or another distinguishing observable. This is a lower bound on a named encoding, not an assertion that any three prescribed probes supply it.
