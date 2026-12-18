# The even marked conic algebra has the same transverse singularity at every punctured marked ray

Use the [even equal-tag presentation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/844ced798662a24b0fff32351a32ad589028048e/sources/witt-even-equal-conic-tags-three-and-four-relations.md). Its affine base is Spec K[X,Y,Z]; write Δ=XZ−Y² and let F lift the binary product of the distinct rational marks. Away from the origin of the base, its singular locus is exactly the zero section A=U=V=0 over the punctured marked rays Δ=F=0. At every such point the transverse formal model is the same rank-one 2×3 determinantal cone, independently of the number or cross ratios of marks.

For Δ invertible, the equations solve U=Δt, A=Ft, V=Δt², leaving a polynomial coordinate t. For F invertible they solve U=ΔA/F and V=ΔA²/F², leaving A. Thus singular points can occur only above Δ=F=0.

At any nonorigin base point of a marked ray, Δ and F are independent regular parameters transverse to the ray: the conic cone is smooth there, and the restriction of F to it has a simple zero along that ray. Complete these with a third smooth coordinate along the ray. In the resulting étale chart, the three equations are the minors of

    [ Δ  U  F ]
    [ U  V  A ] .

Above Δ=F=0, U²=0 forces U=0 on geometric points. If A is invertible, solve U=FV/A and Δ=F²V/A², leaving independent local coordinates F,V,A and the ray coordinate. If V is invertible, solve Δ=U²/V and F=UA/V, leaving U,V,A and the ray coordinate. At A=U=V=0 the minors are quadratic and impose no tangent-space equations. The transverse tangent space has dimension five while the transverse cone has dimension three (the preceding open charts have dimension three, and the presentation is a domain). This point is singular. Taking the completion gives the stated quadratic cone times the smooth ray direction. The repeated U entry matters: this is the indicated symmetric slice of the usual matrix space, not the generic six-entry determinantal cone.

This result does not describe points over the base origin, where the map (Δ,F) is not a coordinate chart. In particular the common punctured-ray geometry does not determine the vertex or recover cross ratios.
