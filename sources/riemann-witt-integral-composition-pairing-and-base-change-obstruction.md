# Integral residue pairing and the modular Hom obstruction

Combine [the specialization-safe residue pairing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a97b35ec2162fbea40c582adcdab0c48f3ff293/sources/riemann-witt-specialization-free-summand-composition-pairing.md) with [the common-lattice Smith result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md). Let B be a finite free commutative ℤ-algebra with augmentation B→ℤ whose kernel I is nilpotent, and M a finite free ℤ-lattice with B-action. The integer pairing is
```
Hom_B(M,B) × M → ℤ,       (f,v) ↦ aug(f(v)).
```
Its unit Smith factors count the split integral regular B-summands, even when B is not Frobenius. Indeed, choose integer basis combinations giving an identity block in the Smith form of the augmentation pairing. The lifted B-valued evaluation matrix has determinant congruent to 1 modulo I and is therefore invertible (the correction is nilpotent). Its inverse gives the splitting. Conversely a split regular copy contributes a unit block using inclusions and projections; the augmentation pairing decomposes by direct sums.

There is **no license to replace this integral Hom lattice by all maps on each reduction**. Consider
```
B=ℤ[x,y]/(x,y)²,  M=B ⊕ ℤe as an abelian group,
x·e = p y,  y·e = 0
```
for a rational prime p. The relations hold, and the coefficient action is faithful because of the stable regular submodule B. Modulo p the action on e becomes trivial, so the modular module splits off B/pB. But for an integral B-linear map f, the identity x f(e)=p y f(1) forces aug(f(1))=0, since the left side has no y-component. Also y f(e)=0 forces aug(f(e))=0. Thus every value of the integral pairing is zero. The modular projection onto B/pB **does not lift**, even after localizing before reduction at p. The same argument shows no regular summand over ℚ either.

For independent tensor factors B₁,B₂ and their lattices M₁,M₂, the integral pairing tensors exactly. Write H_i=Hom_ℤ(M_i,B_i) and K_i=Hom_(B_i)(M_i,B_i). Each K_i is a saturated kernel of integral linear equations in H_i. Under the natural identification of the tensor Hom ambient lattice with H₁⊗H₂, the coefficient-compatible maps are (K₁⊗H₂)∩(H₁⊗K₂)=K₁⊗K₂, using integral complements from saturation. Augmentation evaluation is then the tensor product of pairings. Hence the number of unit Smith factors in the tensor is the minimum over primes of the products of ranks of the **reduced integral pairings**, not minima computed from newly available modular module maps. This recovers the common-lattice tensor gain in its Frobenius setting and isolates a separate base-change check for other coefficient images.

This is an exact finite lattice test, not a rank assertion for the source's actual varying-prime Witt realizations. In particular one must still construct a common integral model or show the relevant modular splittings lift; a faithful source action alone proves neither.

## A directly computable set of possibly exceptional primes

Write the B-linearity constraint for a matrix f in the integral ambient space H=Hom_ℤ(M,B) as Df=0, using one block of equations for each named generator of B: f∘ρ_M(b)=ρ_B(b)∘f. This is an integer matrix D between free lattices. If its nonzero Smith factors are d_1,…,d_l, then at p the modular Hom space has **exactly one extra independent map for each d_i divisible by p**, relative to the reduction of ker D. This follows by reducing the Smith form, since the columns along zero diagonal entries already span the integral kernel. Equivalently the defect is the p-torsion of coker D, as a vector space over ℱ_p.

Outside the primes dividing the product of the nonzero d_i, every modular map lifts after localization, so the modular split rank there equals the rank of the reduced integral composition pairing. At a bad prime, extra maps need not increase the split rank: add their evaluation rows modulo the maximal ideal and check the rank directly. This gives two separate finite matrices to extract from a proposed common realization: D detects new maps, while its integral-kernel evaluation matrix detects split summands. Neither matrix is determined by the prime-local rank of the top operator alone in a nongorenstein specialization.
