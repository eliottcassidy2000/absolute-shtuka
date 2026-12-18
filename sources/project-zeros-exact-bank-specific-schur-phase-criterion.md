# Exact criterion for a common Schur phase clock on a fixed bank

The [congruence-marked Gram theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ab4e120657801e4bebf95143d0f47047947c279/sources/project-zeros-congruence-marked-grid-gram-sharp-spectrum.md) gives a sufficient prime-support condition for spectral majorization: every width prime is ±1 modulo the mark denominator k. A bank-specific condition replaces that rule and is necessary for the same common-clock mechanism.

**Theorem.** Fix k≥2 and finitely many distinct odd integer widths nᵢ, all coprime to k. Marks may be chosen independently as bᵢ=tᵢ nᵢ/k, up to a common translation. Set gᵢⱼ=gcd(nᵢ,nⱼ) and K(x)=6B₂({x}), the variance-one circular Bernoulli kernel. The phase-factor matrix with off-diagonal entries K((bᵢ−bⱼ)/gᵢⱼ) and diagonal one is positive semidefinite for **every** choice of marks exactly when all off-diagonal gcds lie in a single class in (Z/k)×/{±1}. With two or fewer widths the condition is automatic. If the condition holds, the marked Gram eigenvalues are majorized by the aligned Gram eigenvalues, so its minimum does not decrease and its maximum does not increase.

## Sufficiency

Put xᵢ=nᵢtᵢ mod k. If gᵢⱼ≡±g₀ mod k for one unit g₀, evenness and periodicity give
```
 K((bᵢ−bⱼ)/gᵢⱼ) = K(g₀⁻¹ (xᵢ−xⱼ)/k).
```
The effective arguments on the right all belong to one circle. The nonnegative Fourier expansion of K makes this a mixture of diagonal conjugations of the aligned Gram, exactly as in the sufficient theorem. Thus spectral majorization and the associated determinant bound follow. This proof does not require that each width itself be ±1 mod k. For example any pairwise coprime bank of odd widths works, including (3,7,11) at denominator five.

## Necessity and a three-row certificate

If all adjacent pairs of edges of the complete graph on the widths had equal gcd classes, all edges would have the same class (its line graph is connected). Otherwise pick two sharing a vertex ℓ with gᵢℓ not congruent to ±gⱼℓ. The unit condition lets us set xᵢ=xⱼ=1, xℓ=0, by independent integral choices of the marks.

The phase entry of i,j is then exactly one, while the entries connecting i and j to ℓ are K(gᵢℓ⁻¹/k) and K(gⱼℓ⁻¹/k). They are different: K is strictly decreasing from circular distance zero to 1/2, so equality holds precisely for residues equal up to sign. A real symmetric phase matrix with these three diagonal ones and this pattern has determinant −(K(gᵢℓ⁻¹/k)−K(gⱼℓ⁻¹/k))²<0 on the triple. This is the entire witness. It rules out universal positive phase factors, not necessarily spectral majorization by some other proof for that bank, and certainly not positivity of the actual marked Gram.

For example at k=5, widths (1,3,9) and marks t=(3,1,0) give a phase-factor minor with entries 1 on the first pair, −11/25 and 1/25 on the pairs to width 9. Its determinant is −144/625. The actual marked Gram still comes from a shared law and is positive semidefinite.

For a whole family of banks on an allowed odd prime set P coprime to k, this also makes the earlier sufficient prime-support condition exact for *universal positivity of the phase factor*: if a prime p is not ±1 mod k, the subbank (1,p,p²) violates the gcd-class test. In contrast a particular bank may allow many such primes, as the pairwise coprime example shows. The distinction matters when testing the named comparisons actually provided by a putative chart rather than demanding a guarantee over every possible smooth bank.

Both tests start from the [same-input shared-shift covariance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md). There is still no demonstration that the mixed-characteristic comparisons in Lean share this input law or supply these admissible marks.
