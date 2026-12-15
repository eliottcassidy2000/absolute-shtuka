# Actual unequal-budget projective SL obstruction in ramified rank four

A [fixed stabilizer class can fail to lift](https://github.com/eliottcassidy2000/math/blob/660fe8376060d662957e5e681980dcd1b9ff1a59/research/fermat-fixed-projective-fourth-power-nonlifting-ramified-20261215.md). That alone does not give a failed repair profile: an alternative low-level frame can multiply it by a projectively fixed correction over the smaller field. The following example keeps an *absolute trace* that is unchanged under every such alternative.

Let K=Q₂(i), π=1+i, L/K unramified of degree four with generator σ, and F=L^(σ²), unramified quadratic over K. Use rank four and choose z integral with residue in F_16 such that z⁴+z=1 in the residue field (the relative trace to F_4 is onto). Set x=1+πz, D=diag(x⁴,1,1,1), C=x^−1 D∈SL₄(O_L). Take the two exact determinant-one clocks
```
T_low = C σ C^−1,     T_high = σ².
```
The low clock is retained only modulo π⁵ projectively. The high clock can be retained simultaneously through π⁶ projectively, but **not through π⁷**, even though each clock separately has an exact SL frame and the joint active bank at π⁵ passes. The projection to the coefficient groups is a nested pair of orders four and two.

## The visible invariant

For a unit root with residue 1, of the form 1+πz, the fourth-power coefficient at valuation 4 is (z²+z)² in the residue field; there are no earlier principal terms. This follows by factoring over ±1,±i, whose first residue directions after subtracting 1 and dividing by π are 0 and 1, each twice. For our z this coefficient belongs to F_4 and its absolute trace is
```
Tr_(F_4/F_2)((z²+z)²) = (z⁴+z)² = 1.
```
Write τ=σ². For u=τ(x)/x the leading π digit is 1; thus u is congruent to ±i mod π² and u⁴≡1 mod π⁶. Therefore x⁴ is fixed mod π⁶ and C itself shows the positive profile (5,6).

Conversely, any fourth power upstairs with fixed residue det mark in F modulo π⁵ having valuation-4 coefficient of trace one cannot lift as a fixed fourth power modulo π⁷. After removing the Teichmüller factor take a fourth root candidate x′=1+πz′. The same calculation forces z′⁴+z′=1, so u′=τ(x′)/x′ has leading digit 1 and lies in the ±i root ball mod π². For u′⁴≡1 mod π⁷, the four root factors force u′ to be ±i modulo π³: one distance is the greatest D, the opposite root contributes min(D,2), and the other two contribute one each. This is impossible. Norm_{L/F}(u′)=1 identically, but the norm of ±i modulo π³ is −1, and −1 differs from 1 at valuation 2.

## Why changing the low frame cannot rescue the profile

If G were an SL frame realizing (5,7), its projective ratio C^−1G modulo π⁵ would be fixed by σ, hence represented by a matrix over O_K/π⁵. That matrix has determinant an upstairs fourth power modulo π⁵ because the ratio admits an SL representative. Remove its fixed Teichmüller determinant (fourth power is an automorphism on the odd-order Teichmüller group). Its principal determinant then has the form 1+π⁴a modulo π⁵ with a∈F_2, since earlier principal fourth-power digits are zero. Viewed in F_4 this has absolute trace zero. The high condition makes G projectively representable over F modulo π⁷. Its determinant as an F-projective matrix must be an upstairs fourth power. Modulo π⁵ its valuation-4 trace, after removing the Teichmüller unit, is still one: it is the sum of the mark from D and the trace-zero correction. This trace is independent of the choice of F-projective representative, since multiplying by a scalar in F changes the determinant by a fourth power from F, whose displayed coefficient has trace zero. The previous nonliftability therefore applies to every candidate G.

The example falls exactly below the [sharp universal depth-seven transition cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb589baae0d275aa02c99e2b364a225f42443e13/sources/witt-ramified-fixed-power-stabilizer-universal-lift-cutoff.md). It shows a real gap between independently checking the active banks and gluing them in the ramified case. No analogous hypothesis is asserted for the released Lean completion.
