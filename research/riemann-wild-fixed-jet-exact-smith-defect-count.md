# The exact size of the wild fixed-jet gap

The [wild projective descent example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c27c9bf8aac77bd418bfd0f77e4fa871187293c/research/heraclitus-ramified-projective-descent-wild-fixed-jet.md) distinguishes a Galois-fixed unit jet from a jet in the image of the base ring. For a finite Galois extension K/F, let q be the base residue field size, p a base uniformizer, and G the Galois group. Regard the simultaneous difference map as an O_F-linear map

    D: O_K → product_(σ in G) O_K,    u ↦ ((σ−1)u)_σ.

It has kernel O_F. Write s_1,…,s_(n−1) for the nonnegative exponents of its nonzero Smith pivots, where n=[K:F]. At depth m in the base uniformizer, set E_m=sum_i min(m,s_i). The exact statistics are:

* the number of additive G-fixed jets mod p^m is q^(m+E_m);
* for m≥1, the number of fixed **unit** jets is (q−1)q^(m−1+E_m);
* exactly a fraction q^(−E_m) of fixed unit jets comes from a base unit.

In the projective single-unit test the last statistic is conditional on the other rational-ratio and valuation tests. The excess stops growing once m reaches the largest pivot exponent.

## Proof

In Smith coordinates the fixed-jet space is the kernel of D modulo p^m. The unpaired domain coordinate contributes q^m and a pivot p^s contributes q^min(m,s). For units, reduction of an invariant jet into the residue field of K lands in the base residue field: the induced action on the residue field is the full unramified Galois action. Every one of those q residues occurs, since base jets are invariant, and all fibers have equal size by additivity. Exactly q−1 nonzero residues are units. The image of base units has size (q−1)q^(m−1). These counts do not assert an additive identification of the multiplicative unit quotient.

There is also an additive cohomological interpretation. Lift a fixed jet to u∈O_K and form the cocycle σ↦(σu−u)/p^m. A different representative changes it by a coboundary; it vanishes exactly for a base jet. Conversely if a cocycle class is killed by p^m, write p^m times it as the coboundary of u; then u mod p^m is fixed and produces the class. Hence the additive excess quotient is H¹(G,O_K)[p^m], with the same q^E_m count.

## Quadratic specialization

For a totally ramified quadratic extension choose its uniformizer π; 1,π form an O_F-basis. The sole pivot exponent is floor(v_K(σπ−π)/2), because σ−1 kills 1 and its single other vector divides by p exactly that many times before becoming primitive. In Q₂(√2) the valuation is 3, so **exactly half** of the invariant unit jets at every admissible positive anchor depth descend, not just the one exhibited non-descending example. For a tame ramified quadratic the valuation is 1 and all fixed unit jets descend. For the square-root-of-two example, an explicit replay fixes a+bπ modulo 2^m iff b is divisible by 2^(m−1); an odd a is the unit condition.

This count connects the [marked local lattice obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20931bbfc65ee6bd34b29ed4c299f873561b1295/research/marked-projective-board-integral-descent-exact-lattice-distance.md) to the [shared-source Smith method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f212c70f0b6525d94794aee3f9ee1c3cdd34a5e/research/hardy-identified-source-multiblock-smith-defect-interval.md): the common linear kernel is taken before reduction, and the extra fixed jets come from torsion. This is local ramification, not a global gluing statement.
