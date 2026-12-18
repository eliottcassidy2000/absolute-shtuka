# Project Zeros small-cut stability: square root instead of fourth root for bounded inputs

This follows the [growth-anchor proof audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/133264c353b4d37d95b1449c3834aec5388f0f34/sources/heraclitus-project-zeros-cutoff-layer-cake-anchor.md) into the support-fiber operator itself. The current [reading-edition revision fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6) still maps the three-point consumer to the same prime-field/exterior checks. The estimates below are mathematical consequences of pinned original declarations, not statements about a rebuilt Lean branch.

Let L(z) denote the source's w926984 at one fixed evaluation point and finite support of size n. Write R_O for w346158 ⊤ O le_top, the restriction away from a cut of valuation μ=val O. Let every input z_v be bounded by T in the source's sense (steps all at top below −T and bottom above T). Then the source tools give

    dist( R_O L(z), L(R_O z) ) ≤ 2 n T sqrt(μ).

The written bounded-input estimate [M34577 w171602](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M34577.lean#L78-L98) instead obtains a fourth-root dependence on μ at fixed T and input norms. The improvement comes from using bounded range *before* measuring the small component.

## Exact source changes to the argument

* [M34577 lines 70–86](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M34577.lean#L70-L86) bounds the uncut output in [−nT,nT]. The proof of w171602 obtains one-sided pointwise order of the two restricted outputs via the same lax restriction term, and both restricted values are bounded by nT. Neither input-bound assertion nor the order needs to be altered.
* [M81629 w551802](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M81629.lean#L46-L51) then bounds the squared distance by 2nT times the nonnegative difference of their first moments. By [M66984 w623694](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M66984.lean#L109-L114) and exact first-moment additivity of L ([M12300 w931324](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L58-L59)), this difference is ⟨1_O,L(z)⟩−Σ_v⟨1_O,z_v⟩, exactly the expression called hD in the original proof.
* Instead of using Cauchy–Schwarz on that expression, apply [M95519 the indicator integral at lines 73–75](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M95519.lean#L73-L75): if x is bounded by T, ⟨1_O,x⟩ is the integral of val(O∧x.step(a)) minus the baseline μ on a≤0. For a outside [−T,T] it vanishes. For a≤0 it is between −μ and 0, and for a>0 it is between 0 and μ. Each half has length T, so |⟨1_O,x⟩|≤Tμ (not merely ||x|| sqrt(μ)). Apply this to the n inputs with T and to L(z) with nT. Thus the first-moment difference is ≤2nTμ, proving the displayed estimate.

## Trade cutoff size against the actual tails

Let z_v^[T] be the clipping w311397 at T and write τ_v(T)=dist(z_v,z_v^[T]). The same two contraction steps as in [M83911 w737360](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M83911.lean#L33-L53) give the optimized certificate

    dist( R_O L(z), L(R_O z) ) ≤ 2 Σ_v τ_v(T) + 2 n T sqrt(μ),   for all T>0.

Indeed each outside leg of the comparison costs at most Σ_v τ_v, using [the explicit support-fiber Lipschitz law](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L49-L50) and the [restriction contraction](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M66984.lean#L120-L123). Taking the infimum over T keeps the genuine tails rather than pricing every family at a common threshold.

For example if the individual real distributions have absolute moment of order r>2, set M=Σ_v (∫ |a|^r dμ_v(a))^(1/2). The clipping identity gives τ_v(T)≤T^(1−r/2)(∫|a|^r dμ_v)^(1/2). For μ>0 and M>0 choose T=(M/(n sqrt(μ)))^(2/r) and obtain

    dist( R_O L(z), L(R_O z) ) ≤ 4 n^(1−2/r) M^(2/r) μ^(1/2−1/r).

For zero cut or identically zero inputs the same bounds follow by the elementary zero cases or the infimum formula. The new exponent is a **guarantee** under the stated moment control, not a sharpness claim for the support-fiber operator. This is a small-cut estimate within the already supplied model over one characteristic. It neither changes how the comparison ultraproduct is chosen nor provides a cross-prime or archimedean height bound.
