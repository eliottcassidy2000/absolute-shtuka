# Fixed classes of a marked balanced-cut lattice

The [balanced-cut board](https://github.com/eliottcassidy2000/math/blob/9906f877254ea8aaffc6b2e3a6cfcf4132df6786/research/pollock-balanced-cuts-hide-first-zero-at-any-even-length.md) on N=2r named slots has row lattice L=2A+Zs inside A={x∈Z^N: ∑x_i=0}; the coordinates of s alternate only in the sense that r are positive and r negative. Its quotient Q=A/L identifies equivariantly with E/⟨1⟩, where E is the even-parity subspace of F₂^N. A permutation σ of the named slots acts on the rows by signed permutation and hence acts on this quotient without changing frames.

Let the cycle lengths of σ be ℓ₁,…,ℓ_t and put g=gcd(ℓ₁,…,ℓ_t). Then the cokernel of the reduction A^σ→Q^σ is elementary binary, of dimension

    0                                     if some ℓ_j is odd;
    [N/g even] + [r even]                 if all ℓ_j are even.

Here a bracket equals 1 when the condition holds and 0 otherwise.

## Proof

In E/⟨1⟩ a fixed class has a representative x satisfying σx+x=0 or σx+x=1; the choice of alternative is invariant under replacing x by its complement. In the 0 sector, x is constant on the cycles. Writing its values as b_j∈F₂, the only imposed condition is ∑ ℓ_j b_j=0 mod 2. An integral fixed lift requires integers z_j≡b_j (mod 2) with ∑ ℓ_j z_j=0. Bézout makes this equivalent to ∑ (ℓ_j/g)b_j=0 mod 2. If a cycle is odd, g is odd and the conditions coincide. If all cycles are even, the first condition is vacuous. The normalized condition is a nonzero functional (some ℓ_j/g is odd); it descends to classes and costs one bit exactly when N/g is even. If N/g is odd one can always use the complementary representative to arrange the condition.

The 1 sector requires alternation on every cycle, so all cycles must be even. Each alternating vector has parity r; the sector exists exactly when r is even. It is then one coset of the 0 sector and none of its classes can come from a σ-fixed integral lift. This adds exactly one bit.

For example on four slots two disjoint swaps give dimension two: neither nontrivial obstruction bit has a fixed integral lift. One four-cycle gives dimension one: there is an alternating fixed class modulo the comparison but no fixed integral lift. The two phenomena are distinct from the raw quotient Q, which has the same size for both actions.

This is a finite, explicit test of “take invariants then reduce” versus “reduce then take invariants,” adjoining a transport obstruction to the [split involution index calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a316ca977733ded8e01ff9a1f1c7186e869e8fe2/sources/lichtenbaum-subset-sum-marked-dyadic-gluing-tests.md). It does not identify the permutation with arithmetic Frobenius. In particular it is a model for the distinction between invariant dimensions and a marked integral fixed lift, not a claim about the Lean source’s existence theorem or a comparison among actual primes.

## The same chart has an exact continuous loss constant

Let D be the number of complementary cuts. The Gram matrix M^T M has diagonal D and constant off-diagonal −D/(N−1): each diagonal is a sum of D ones, coordinate permutation symmetry makes the off-diagonal constant even though row signs can change, and the constant vector is in its kernel. Thus on the sum-zero hyperplane,

    (1/D) ||M(a−b)||₂² = N/(N−1) ||a−b||₂².

This holds on the same named marks before and after any permutation; the correction for lifting fixed classes is purely integral and is invisible to this real Gram identity. It is the finite counting-measure model of the *single-input-law* comparison shape in [original Project Zeros, M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean): w559687 integrates the squared difference of two maps against x.v008408, and w037161 bounds it using a pointwise displacement and the same measure's mass. No identification of x.v008408 with these cut rows is asserted; rather, this shows exactly what extra fixed-lift condition would be needed in this finite common-law model.
