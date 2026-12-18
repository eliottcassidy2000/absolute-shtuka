# Selected Witt reads: exact intermediate cover and first detecting jet

Refines [Shannon's full generic inseparable cover](https://github.com/eliottcassidy2000/abstract-structures/blob/8a33fd70f2780c27e4195e0297bac41efaacd43d/abstract-concepts/witt-carry-generic-inseparable-descent-degree.md). For a rank-minimal line the homogeneous degree-m probes see only the linear slopes, regardless of the chosen higher jets. We price both the cover needed by a selected family of such reads and the first thickness at which any one fails to agree. This is the local generic direction chart, not an absolute shtuka or a descent of every carry.

Let m=p^r, F=K(T_2,…,T_d), E=F(B_i:B_i^m=T_i), B_1=1. Keeping a degree-m monomial read with exponent α means keeping B^(α_2,…,α_d), after the marked normalization f(y_1^m)=1. Let G=(Z/m)^(d−1). Write e_a=B^a for representatives 0≤a_i<m.

## Selected covers are exactly subgroup sizes

For any set of named monomial reads, let H≤G be the subgroup spanned by their exponent vectors mod m. The smallest coefficient field is exactly
```
E_H = direct sum_{a in H} F e_a,      [E_H:F]=|H|.
```
Shannon's monomial basis makes the sum direct. Products of basis elements give a nonzero F-multiple of the sum-index basis element; inverses of basis monomials likewise correspond to negative index. Thus this span is closed under multiplication and contains 1. Being a finite-dimensional domain over F, it is a field (multiplication by a nonzero element is injective and hence surjective). Conversely every indicated monomial is a product of the prescribed monomials, integer powers and F-scalars. Any extension carrying these reads must contain this field, since purely inseparable roots, when they exist, are unique. This statement concerns monomial selections, not arbitrary linear sums of the probes.

For example B₂B₃ costs degree m, not m². Keeping both B₂B₃ and B₂^(m−1)B₃ costs m²/gcd(m,2): the generated index lattice is the image of the matrix with columns (1,1),(−1,1), whose integral Smith factors are 1,2. Both examples are degree-m homogeneous monomial reads after filling unused degree with y₁. The inverse of Frobenius on a geometric fiber does not record this distinction.

## A sharp filtration by thickness

On the overlap E⊗_F E=E[ε_i]/(ε_i^m), let D=(ε_i). Write an arbitrary coefficient read uniquely as h=Σ_a c_a e_a with c_a∈F. Ignore its base term a=0. If all remaining terms are absent then h descends exactly. Otherwise set
```
s = min { v_p(a_i) : c_a != 0, a_i != 0 }.
```
Then the difference of the two pullbacks is in D^(p^s) but **not** in D^(p^s+1). Indeed each active exponent is divisible by p^s, and hence its binomial expansion changes first at total degree at least p^s. For a coordinate i attaining the minimum, the coefficient of ε_i^(p^s) is the sum, over all carrying exponents, of
```
c_a · (a_i/p^s mod p) · B^(a−p^s e_i).
```
Here e_i in the exponent is the coordinate unit vector. The nonzero terms have distinct canonical exponent vectors in the original F-basis of E, so do not cancel. Hence compatibility modulo D^k is exactly the intermediate span of exponents divisible by p^ceil(log_p k), capped at p^r; for k=1 it is automatic. That span is the field F(B_i^(p^ceil(log_p k))) by the subgroup result. Thus first-order agreements need not be true descent, and no probe with nontrivial obstruction requires thickness beyond p^(r−1)+1 to detect it.

A concrete degree-m read invisible to first order when r≥2 is y₁^(m−p^(r−1)) y₂^(p^(r−1)): first difference ε₂^(p^(r−1)). It needs only a degree-p coefficient cover, whereas the nearest mixed read y₁^(m−1)y₂ needs degree m and already differs in first order. The two sorts of budgets are thus distinct but linked: a single monomial of minimal digit s has cover degree p^(r−s) and first nonzero overlap degree p^s.

This thickening calculation is complementary to [the iterated Cartier determinant](https://github.com/eliottcassidy2000/math/blob/1d39270848b832f2229bcc05d0a113468088e68b/research/witt-all-prime-socle-eggert-via-iterated-cartier.md): that extracts a marked coefficient after r steps and gives a rank bound on a joint functional, whereas this reads the first nonzero coefficient of a specified overlap difference. It also distinguishes the canonical old chart from a section, as in [the corner-faithful compression theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/80fd74e967ca3435df0197ed001b2503f7f20338/abstract-concepts/witt-corner-faithful-quotient-canonical-old-chart.md).
