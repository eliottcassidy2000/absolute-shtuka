# Project 04: a sharp linear fiber budget from perfect powers

This refines the [pencil-fiber hidden-index read](https://github.com/eliottcassidy2000/abstract-structures/blob/62067524625a03a6679d9c39b977814158389436/abstract-concepts/project04-mixed-rank-generic-fiber-hidden-index.md). The discriminant test requires a single fiber on which *all* distinct values survive. A different observer, the **greatest common divisor of root multiplicities**, uses even singular or colliding fibers. It lowers the deterministic budget from d(d−1)+1 to **d+1**, where d is the moving degree of the marked pencil. If the degree δ of the reduced plane image is known, **δ+1** suffices. This is optimal for unrestricted scalar fiber-polynomial data at a fixed list of points, without a separate dimension or curve witness.

## The full fiber data, including nonreduced fibers

As in the cited model, remove the fixed divisor, choose a basepoint-free pencil t=u₁/u₀ of moving degree d, and a generic θ=w/u₀ primitive for the observer's finite ratio field F over k(t). Write e=[k(X):F], δ=d/e. The monic minimal polynomial P(t,z) of θ over k(t) has z-degree and total degree δ, by the plane image and the center of projection missing the image. In particular the coefficient of z^(δ−i) has t-degree at most i.

The actual finite pencil-fiber characteristic polynomial at t=a is χ_a(z)=P(a,z)^e, at **every finite a**, not only unramified ones. Indeed u₀ does not vanish above the affine t-line, so θ is regular there; the finite pencil algebra is locally free of rank d (it is torsion-free over the regular base curve). The characteristic polynomial commutes with specializing this multiplication matrix. On its generic fiber it is P^e. This also proves the equality when the fiber is nonreduced.

Let G(a) be the gcd of the multiplicities of all roots of χ_a over an algebraic closure. Each G(a) is a multiple of e and divides d. Even at a bad discriminant point it can equal e: if P(a,z) has root multiplicities 2 and 1, χ_a has multiplicities 2e and e. The algorithm takes the gcd of G(a) over the sampled fibers.

## A non-power can specialize to a power only δ times

Let p be any prime dividing δ, and write δ=pq. In characteristic zero form the unique putative monic p-th root Q(t,z) of degree q by matching the top q nonleading coefficients. At step i the new coefficient enters the coefficient of z^(δ−i) exactly as p times that coefficient, plus expressions in earlier coefficients with the usual index weights. Thus its t-degree is at most i. The remaining defect
```
R(t,z) = P(t,z) − Q(t,z)^p
```
is nonzero, since P is separable and cannot be a nontrivial power. Every coefficient has t-degree at most δ. Any specialization making P(a,z) a p-th power has to use that same unique root recursion, so all those coefficients vanish at a. A single nonzero coefficient limits the number of such a to δ. The same proof works for p invertible in the constants; in characteristic p the geometric p-th-power condition instead says that the coefficients of z-exponents not divisible by p vanish. With a separable P and geometric roots that gives the same ordinary-fiber bound in that case too.

If the sampled gcd exceeded e, some prime p would divide its quotient by e, and P(a,z) would be a p-th power at every sampled point. This contradicts the bound as soon as there are δ+1 distinct finite fibers. The procedure never needs to know which polynomial specialization is separable, or which prime may be responsible for an accidental multiplicity.

## Sharpness for scalar fiber-polynomial data

Take any d≥2 distinct finite values a_i and the smooth plane curve with affine equation z^d=∏(t−a_i). The branch roots are simple, and at infinity the points have z/t nonzero, so the homogeneous plane model is smooth in characteristic zero. The pencil t has degree d; with the observer span(1,t,z) its ratio field is the whole field, so e=1. All d chosen fiber polynomials are z^d. On the *same* degree-d pencil, the observer span(1,t) with constant θ=0 has e=d and yields the same d polynomials. One can replace θ by a+b t+c z with c≠0 in the first observer and a+b t in the second to make both choices generic within their own probe spaces. Thus even the complete scalar characteristic polynomials at d fixed reduced fibers cannot distinguish the hidden index in the unrestricted model. The example does not claim indistinguishability if the observer dimension or the full section space is supplied as additional input. For d≥4 these two geometric series can also be used as sections of an actual marked residual line bundle: for sufficiently large m the bundle mK−O_X(1) is very ample, so its effective representative is the exact pole divisor of a single ratio. The dimension-two observer is then a subspace of the marked sections.

## Trade ordinary fibers for jets in characteristic zero

The same argument works from sufficiently thick fibers. Evaluate χ(t,z) modulo (t−a)^h by multiplying on the pencil algebra restricted to that thickened base. For each divisor v|d, matching the first d/v coefficients recursively determines its unique putative monic v-th root over that characteristic-zero jet ring. Its defect is obtained by specializing the global candidate root of χ(t,z), with each t-degree ≤d. Thus χ is a global v-th power iff the local checks pass for a collection of distinct base points of total thickness at least d+1. The greatest such v is e. In particular **one** thickened finite fiber of base length d+1 suffices, with no requirement to choose a point away from the discriminant. This is a data trade, not a claim to read fewer scalar coefficients.

For an exact collision example, P(t,z)=z³−3z+2+t gives (z−1)^2(z+2) at 0 and (z+1)^2(z−2) at −4. In χ=P² both fibers have squarefree degree only two, but multiplicity gcd already reads e=2. The polynomial identities make the distinction independent of numerical root conditioning. This is a geometric characteristic-polynomial comparison for a fixed marked observer, not an arithmetic height bound, a Lean rebuild, or a global shtuka.
