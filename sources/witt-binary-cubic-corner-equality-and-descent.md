# Binary three-coordinate Witt corner: equality census and reducible costs

[Hadamard proves the all-field sharp lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89b025038aef7b45ebba044b0343da6f5d318377/sources/witt-binary-three-coordinate-corner-sharp-all-quotients.md) for a quotient preserving x^(L−2)y^(L−2)z^(L−2), L a power of two. This note classifies the lowest possible cubic at four precisions over F2, and gives the exact homogeneous rank of every geometrically reducible marked cubic, in any characteristic-two field and at every precision L≥4. A cubic multiplier g is marked when [xyz]g is nonzero. Work in B_L=K[x,y,z]/(x^L,y^L,z^L).

## Reducible ternary cubics have two different laws

Extend to an algebraic closure, which preserves rank, and take a linear factor to x. Changing coordinates preserves the ideal (x^L,y^L,z^L) and preserves nonvanishing of [xyz], since reduction modulo squares is the determinant representation. Thus g=xQ, and Q mod x has a nonzero yz term and consequently two distinct linear factors in y,z. Take these to y,z. Shifting y and z by multiples of x then removes the other two cross terms, leaving x(yz+a x²) up to a scalar.

If a=0, the lines meet transversely and the rank is (L−1)^3. If a≠0, rescale to a=1. Multiplication by x identifies B_L/(x^(L−1)) with x B_L as a module. The rank of multiplication by x(yz+x²) on B_L is therefore (L−1)L² minus the dimension of
```
K[x,y,z]/(x^(L−1), y^L, z^L, yz+x²).
```
Modulo yz+x², use the disjoint monomial types x^a, x^a y^b, x^a z^b (b>0 for the last two); equivalence of powers by yz=x² gives these unique normal monomials. In the y-shore 1≤b<L, the equation y^L=0 also kills each x^a y^b with a≥2(L−b): multiply y^L by z^(L−b) and then by the remaining x-power. There are no further losses from y^L,z^L on that shore: multiply a generator by a normal monomial, and after applying yz=x² the opposite generator would require a≥2L. The same holds on the z-shore. This is a monomial-ideal computation in the semigroup ring; unique normal monomials remain independent. Thus the quotient dimension is
```
(L−1)(2L−1) − 2 ∑_{r=1}^{L/2−1}(L−1−2r) = 3L²/2−L−1.
```
The exact nonsplit rank is **L³−5L²/2+L+1**, exceeding the split rank by **(L−2)²/2**. In particular merely having a rational linear factor is not enough to attain the corner minimum.

## Exact equality census over F2

There are 512 ternary cubics with [xyz]=1, in ten GL_3(F2) orbits. The [standalone census](https://github.com/eliottcassidy2000/math/blob/562ff6c45476765c24bc90f82dfa37240ace0330/research/replay-witt-ternary-cubic-orbit-ranks.js) builds all 168 invertible substitutions, checks orbit coverage, and computes the multiplier ranks degree by degree by binary elimination. Below the mask uses x-exponent increasing, then y-exponent increasing among degree-3 monomials.

| Mask | Orbit size | L=4 | L=8 | L=16 | L=32 |
|---:|---:|---:|---:|---:|---:|
|32|28|27|343|3375|29791|
|33|84|29|361|3473|30241|
|41|84|29|367|3505|30391|
|112|28|27|343|3375|29791|
|113|28|29|367|3505|30391|
|114|56|29|367|3505|30391|
|165|28|29|361|3473|30241|
|169|84|29|369|3521|30465|
|173|84|29|369|3521|30465|
|635|8|27|343|3375|29791|

The three equality orbits have genuinely different descent: xyz splits over F2; x(y²+yz+z²) splits over F4; the norm of x+αy+α²z with α³+α+1=0 splits over F8. The last norm expands to mask 635, and the three linear factors are independent since its squarefree coefficient is 1. Thus all 64 split-after-base-change cubics attain equality at **every** binary precision. The census shows that at the four listed precisions these are the only equality cubics. It does not establish strictness at all remaining precisions for geometrically irreducible cubics.

For an arbitrary nonhomogeneous multiplier at the four tested precisions, equality requires the lowest homogeneous term to be in one of these three orbits: it cannot have lower degree, by Hadamard's lower-degree bound, and its lowest-cubic multiplier rank already bounds the total rank from below. This is a necessary condition, not a claim that all higher-order perturbations of those cubics attain equality.

## Two changes of viewpoint prompted by the carry discussion

1. [Hadamard's p+1 arity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ce29728fe4e9fa5066756779cf7fc16c342cb4c/sources/witt-carry-minimal-quotient-and-simultaneous-probe-arity.md) is sharp for the **named monomial section**. If the old input section can change, already at binary m=4 the section (1,x,x²,x³+x⁵) spans all of K[x]/(x^8) by products of two. Read x³ from x·x², then x⁵ from the changed lift; x⁴ from (x²)²; and x⁶,x⁷ via multiplication of the changed lift by x and x². More generally for each binary m≥4 replace x^(m−1) with x^(m−1)+x^(m+1) and keep the others. Unchanged products give all through 2m−4; use the changed lift times x^(m−4),x^(m−3),x^(m−2) in order to obtain the last three. One factor cannot suffice by dimension. Tensor the sections in separate coordinates to get exact arity two in every dimension. The first binary digit m=2 cannot be improved to two by *any* section: a 2^d-dimensional section has at most 2^d(2^d+1)/2<4^d independent quadratic products for d≥1. This is a change of protocol, not an improvement in the source's named chart.
2. [Shannon's high-degree three-direction screen](https://github.com/eliottcassidy2000/abstract-structures/blob/a203a2e598b9315dceaa1e00ade3fbb55daa5fce/abstract-concepts/witt-three-direction-carry-no-degree-ceiling.md) also follows directly from [Gauss's triangular divisor test](https://github.com/eliottcassidy2000/math/blob/0651e20c0bdcf7ca82c76fa05a8d10340e30a4a1/research/witt-mixed-monomial-named-versus-free-carry.md) in the high-degree case: choose an extremal supported exponent α of the top homogeneous functional, using a monomial order; for its nonzero proper divisors β pair against α−γ in reversed column degree. A positive order difference β−γ forces a lexicographically higher exponent than α, hence coefficient zero. Across degrees the same matrix is triangular when ordered first by total degree. The mixed rank is at least ∏(α_i+1)−2. For top degree ≥m+s−2 with 2≤s≤m, each α_i<m and concentrating a fixed sum in as many m−1 coordinates as possible minimizes the product (moving a unit from a smaller positive exponent to a larger one lowers it). The product is therefore at least ms. In particular top degree ≥m+1 implies 3m−2 when m≥3, independent of the number of variables; the m=2 high case follows from ∏(α_i+1)=2^deg≥8. For s≥4 this excludes all high corrections starting at m+s−2 from a putative budget s(m−1); it leaves the low excess degrees, so is not a four-direction minimum theorem.

Archive transfers: [cubic norm over an extension](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/research/odd-field-cubic-norm-flat-histograms-and-marked-query-cost.md) supplies the conjugate-factor packet, [42 and the two Fano actions](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/forty_one_forty_two_forty_three_atlas_20261204/README.md) separates named actions from counts, and [twisted toric shared-root normal forms](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/session59_f1_geometry_and_information_20261025/toric-shared-roots/RESULT.md) suggest the semigroup calculation without identifying it with a global comparison.
