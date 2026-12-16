# Exact individual coefficient-jet budgets for the wild hidden index

The [whole-polynomial Frobenius budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/812cc5e91e0f722f0d9d022ea263d13cf8f0209cc/sources/project04-positive-characteristic-hidden-index-frobenius-jet-budget.md) keeps the entire characteristic polynomial at each probe. This result identifies precisely what must be measured when **individual coefficients** can be read separately, including when the observers really are irreducible and separable.

Let k be algebraically closed of characteristic p. Let P(t,Y)=Q(t,Y)^e be monic of Y-degree and total degree d, with Q irreducible separable over k(t). Suppose L=p^a divides e, and put D=d/L with p|D. Write P=F^L and ask whether pL divides e. For each integer j with 1≤j≤D and p not dividing j, observe the coefficient of Y^(Lj) at any chosen distinct finite t-points, to lengths h_(j,i)>0. **The answer is determined if and only if, for every such j,**
```
                   Σ_i ceil(h_(j,i)/L) ≥ D−j+1.
```
Other coefficients do not help this minimax test: if one inequality fails, there are two inputs with different primary answers that agree on the measured jets **and on every coefficient function outside that one lane**, even at infinite precision. This is a local scalar-observation result, not a transport result or a claim that the released Lean code measures these lanes separately.

For example p=3,d=27,L=9 gives D=3. The Y^9 coefficient needs three effective digits; the Y^18 coefficient needs two. At a single common base point, lengths **19 and 10** respectively are sharp for those two scalar reads. Alternatively three ordinary fibers for Y^9 and two for Y^18 suffice, without reading the constant term or other lanes.

## Sufficiency and optional faulty scalar reports

The j-th coefficient in F has t-degree at most D−j, and its observed L-th power yields precisely ceil(h/L) effective digits. The next index digit is present exactly when all non-p-divisible Y lanes of F vanish. If v_p(e)=a then the derivative of F is nonzero because Q is separable and e/L prime to p. The stated inequalities are therefore sufficient by scalar confluent interpolation.

With f named erasures and g arbitrary wrong **single-coefficient jet reports**, the exact modification is to discard the f+2g largest effective lengths *in each lane separately* before testing these inequalities (discard all if that lane has fewer). Sufficiency holds because there must be a common correct part of any two compatible transcripts after deleting their error and erasure sites. Sharpness follows from the single-lane witnesses below: a failure in one lane allows the entire worst-case budget to concentrate there. This is different from counting a corrupted packet containing many coefficients as just one fault.

## One deficient lane: an irreducible witness with no change to the constant term

Fix a deficient j and let H(t) be the product of the measured linear factors to their effective powers. Its degree is ≤D−j. Put s=D/p. We need a monic G(t,Y) of degree s, irreducible and Y-separable, such that for general nonzero λ in k,
```
                 G(t,Y)^p + λ H(t)Y^j
```
is also irreducible and separable. This is a pencil; a generic irreducibility claim about a system with independently free constant perturbation would not be enough because the constant term here is fixed.

Homogenize G to degree s in projective coordinates (T,Y,Z), and let M be the degree-D homogenization of H(t)Y^j. Its divisor is supported on finitely many lines: vertical measured fibers, Y=0, and possibly infinity. Its Y=0 pole order in the ratio R=G_h^p/M is exactly j. Choose G_h generally in the space of degree-s forms, subject to the nonzero Y^s coefficient (then normalize it to one), and avoid the finite union of lines in that space spanned by any two degree-s products of the named components of M, with multiplicities. These are proper subspaces, including when s=1. We may also require irreducibility and Y-separability: these are nonempty open conditions; for example Y^s+(t−c)(1+Y) is a suitable monic point when s≥2, and the linear case is immediate.

Suppose R factored through a rational pencil of degree k₀>1 on the target line, so R=φ(U/V), where U,V are coprime forms of the same degree and φ is a degree-k₀ rational function. The reduced zero divisor of R has only the irreducible component G_h. Distinct values of U/V have no common divisor, so φ has just one zero, of multiplicity k₀, and the corresponding pencil member must be a power of G_h. Its total multiplicity in R is p. Consequently k₀=p and that member is G_h itself, with U,V of degree s.

If φ has just one pole, it also has multiplicity p, which would make the Y=0 pole order of R a multiple of p. But p does not divide j. Thus there are two distinct pole fibers, and both are degree-s products of the named lines supporting M. Since their pencil contains G_h, this contradicts the generic exclusion just imposed. Hence R is not composite. Also ∂R/∂Y is nonzero because p does not divide j. The generic fiber of this noncomposite separable pencil is geometrically integral: equivalently, a nontrivial algebraic closure of k(R) in k(t,Y) would give a composite rational pencil by Lüroth (restrict a dominant map to its parameter curve to a general line). Specializing at a general λ preserves irreducibility; reducible degree-D homogeneous forms are a closed union of images of factor multiplication. The affine Y-derivative of G^p+λHY^j is λjHY^(j−1)≠0. This supplies the required irreducible separable polynomial while retaining the fixed constant term and all other lanes. Compare the classical [no-fixed-component, noncomposite-pencil criterion](https://doi.org/10.2969/jmsj/00310170).

Now compare (G^p)^L with (G^p+λHY^j)^L. They have hidden indices pL and L and agree on every coefficient except Y^(Lj), where their difference is precisely λ^L H^L. It vanishes to each requested raw jet length. Each polynomial is realized by a separable finite pencil field: extend the corresponding separable observer field by degree pL or L, using an equation U^(p^r)−U−c with c of simple pole order, which forces full ramification at that place. Multiplication by the observer upstairs has the displayed characteristic polynomial. This geometric realization is in characteristic p; it does not provide a cross-characteristic descent comparison.

## Explicit degree-27 boundary check in characteristic three

Take the common observer polynomial G=Y+t+1, and compare its cubic power with the following two separate cubics:
```
F₀=Y³+t³+1,
F₁=Y³+t³+1+t²Y,
F₂=Y³+t³+1+tY².
```
The cubics F₁,F₂ are both irreducible over k(t), even over algebraically closed k. A rational root of a monic cubic must be a polynomial; its degree cannot exceed one here, since its highest cube would dominate every other term. Substituting at+b in F₁, the t² coefficient forces b=0; for F₂ the t coefficient forces b²=0. In both cases the constant coefficient then equals 1, a contradiction. Their derivatives t² and 2tY are nonzero. Raise all three polys to the ninth power. The first now has hidden index 27; the other two each have index 9. Against the first, the second differs only in coefficient Y^9 by t^18, and the third only in coefficient Y^18 by t^9. This witnesses both individual sharp cutoffs, at raw lengths 19 and 10 at t=0, with the constant coefficient fixed identically.
