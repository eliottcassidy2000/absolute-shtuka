# One quartic repair per rank is precisely a mixed-radix carrier

Start with the [rational-operator reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6688269208cb659d6a3323f793ffe0aa578ebfb/notes/quartic-frobenius-cross-ratio-descends-to-one-rational-module.md). The optimal repairs of a complementary quartet have ranks 2j for invariant j-spaces of a permitted base-field operator on dimension r. Suppose there is **exactly one repair at every even rank** from 0 through 2r. This apparent uniqueness does not imply that the repair lattice is a chain. There is a complete classification.

## Classification

Let the primary factors be sorted by increasing irreducible degree d_i, with primary length a_i. There must be just one Jordan block per factor. Otherwise its f-torsion socle has dimension at least two over the residue field and gives multiple distinct degree-d_i invariant subspaces. Within a single block the submodules are exactly its a_i+1 ideals, one at each allowed length. Thus the full repair lattice is a product of chains of lengths a_i+1, and its generating polynomial in *half-rank* is
```
product_i (1 + z^(d_i) + ... + z^(a_i d_i)).
```
This is 1+z+...+z^r precisely when
```
d_1=1,  d_(i+1) = product_(j<=i)(a_j+1),  product_i(a_i+1)=r+1.
```
Induct: the earlier factors cover [0,L-1] uniquely. If the next degree is smaller than L it creates a duplicate; if larger it leaves L uncovered because subsequent degrees are at least as large. If equal it appends a full mixed-radix digit without overlap or gaps. This also proves that degrees cannot repeat.

Consequently the chain-product *types with named rank weights* are indexed by ordered factorizations of r+1 into radices >=2, except for the forbidden irreducible quadratic. Over fields with q>=3 there is another quadratic, so all factorizations occur. Over F2, degree two is forbidden, excluding precisely the factorizations of length at least two whose first radix is 2. All other needed irreducible degrees are permitted, and the rational-operator realization gives genuine quartets at one prime. Dimension zero has the empty factorization and trivial lattice.

## Identical statistics, incompatible inclusion

For q>=3 the first two such distinct lattice types occur at r=3: a single degree-one block of length 3, versus a degree-one simple and a degree-two simple. Both have exactly one repair at each of 0,2,4,6. In the first, rank 2 is contained in rank 4; in the second, they are incomparable and their join is the full repair. The smallest r over F2 is 5: one block of length 5 versus a length-two degree-one block and a degree-three simple. The rank-2 and rank-6 repairs are incomparable in the second. The smaller r are excluded by the ordered-factorization test (at r=3, the only second factorization would require degree two).

Thus even the entire rank-count polynomial can miss inclusion among the unique individual repairs at their ranks. The missing information is the radix decomposition of the operator module, not a more precise count. This is the same distinction as a clock with a single reading at each integer time but different independently resettable digit registers. No cross-prime or geometric reconstruction is asserted.
