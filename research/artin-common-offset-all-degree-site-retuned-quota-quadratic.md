# The all-degree cost of integer quotas after Chebyshev sites are retuned

This starts above the blank boundary in the [shared-offset model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md). It extends the [exact Chebyshev hits](https://github.com/eliottcassidy2000/math/blob/9f6456e7e73b1030bc9d6a0075d79235760621cb/research/artin-common-offset-chebyshev-endpoint-all-degrees.md) to a sharp leading cost at non-hits. The result optimizes continuous sites with integer quotas, not the discrete Artin grid.

Fix n≥2 regressors x,x²,…,xⁿ, common variance λ>0 fixed, and read budget B tending to infinity. Set S=B+1/λ and let q=(z+1/λ,k₁,…,kₙ) be the effective quotas (z≥0 blanks and kᵢ≥1 integer). By saturation the marked sites are 0,x₁,…,xₙ₋₁,1. The loss is Σaᵢ(x)²/qᵢ, where aᵢ are absolute leading-coefficient Lagrange weights for all n+1 marked sites including zero. Indeed the constraint at zero completes the signal weights to an intercept-annihilating functional. A zero physical blank quota is allowed; its effective quota is still 1/λ.

Let x* be the increasing shifted Chebyshev extrema, C=2^(2n−1), and pᵢ=aᵢ(x*)/C, namely 1/(2n) at the endpoints and 1/n inside. These are the standard [Chebyshev barycentric weights](https://math.pku.edu.cn/teachers/litj/notes/numer_anal/SIAMRev_46_501_Trefethen_Barycentric.pdf#page=6). Define the diagonal matrix P=diag(p), D=Da(x*) with columns only for moving sites, and H=diag(aᵢ(x*) |T''(xᵢ*)|) on interior sites, where T(x)=Tₙ(2x−1).

For e=q−Sp, the sharp optimized cost is

    Vopt = C²/S + S⁻³ min_q Q(e) + O(S⁻⁴),
    Q(e) = min_u [ C uᵀ H u + (Du−Ce)ᵀ P⁻¹(Du−Ce) ].
    
Here q ranges over legal effective quotas. Equivalently the retuning is
`u=C(CH+DᵀP⁻¹D)⁻¹DᵀP⁻¹e`, and the site shifts are u/S to first order. The quadratic is positive definite and is no larger than the fixed-site rounding metric C²eᵀP⁻¹e. The reduction is strictly positive whenever DᵀP⁻¹e is nonzero. At fixed λ the coefficient min Q(e) is eventually periodic in B with period 2n, because increasing B by 2n translates the ideal quotas by (1,2,…,2,1); the nonnegativity bounds eventually never bind within the bounded optimization neighborhood.

## Proof and uniform localization

Write W=Σaᵢ and use the exact identity
`Σaᵢ²/qᵢ = W²/S + Σ(aᵢ−Wqᵢ/S)²/qᵢ`.
Interpolation gives Σsigned(wᵢ) aᵢ T(xᵢ)=C, so W−C=Σaᵢ(1−signed(wᵢ)T(xᵢ)). The signs alternate in site order. Equality forces the entire Chebyshev set. Differentiating at the extrema, the endpoints fixed, gives W=C+δᵀHδ/2+O(|δ|³); the derivative of aᵢ multiplies a zero deficit and drops out. H is positive definite.

Round the ideal quotas at the fixed sites and preserve their sum; this pays O(S⁻³) above C²/S. Any global optimizer has W−C=O(S⁻²), hence x=x*+O(S⁻¹). To justify using the local expansion globally, all gaps between consecutive sites are bounded below in any bounded-W sublevel, because each remaining pairwise spacing is ≤1 and a weight at either end of the gap is at least its reciprocal. Compactness and the unique equality set then force convergence to x*. In the exact identity each square is O(S⁻²), since qᵢ≤S, showing q=Sp+O(1). Substitute x=x*+u/S and q=Sp+e into the identity. The expansion is uniform on bounded u,e and gives Q as above. Positive definiteness also follows directly: zero requires u=0 by H and then e=0 by P. This gives a finite lattice search for the leading integer correction and justifies replacing the bounded neighborhood by all legal q in the formula. No continuum limit in the regression dimension is taken.

## Exact three-regressor example

For n=3, x*=(0,1/4,3/4,1), C=32, p=(1,2,2,1)/6, H=512I, and
`D=(64/9)[[-3,-1],[-1,-3],[3,1],[1,3]]`.
When λ=1 and S=6m+2, the legal quota q=(m,2m+1,2m+1,m) has e=(-1,1,1,-1)/3. Straight substitution gives the retuning u=(3/40,−3/40); the leading excess for this quota falls from 2048 at fixed sites to 9216/5 after retuning, a ten percent reduction. This example illustrates the metric change without asserting uniqueness of that quota.

The atlas [missed interaction and coherence/cost entries](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) motivate keeping the common direction and the integer allocation in the same calculation, rather than optimizing the two independently. Three archive draws: the [March Chebyshev coefficient check](https://github.com/eliottcassidy2000/math/commit/376ac220bcccd99aa4bec9e1f3b2e94b8cc8d608) separates a polynomial coefficient from its evaluation chart; the [June equioscillation frame](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c) suggests using deficits at the binding sites, not transferring the Lonely Runner conjecture there; [barycentric dual transport](https://github.com/eliottcassidy2000/math/commit/7f1f6802862da063d89bc62971bd59a628fb1378) suggests retaining how weights move, here the full Jacobian D. No arithmetic-grid estimate or reconstruction claim follows.
