# The near-midpoint Witt gate reads precisely two bracketing primes

Continue the [escaping-prime theorem](effective-ridout-near-midpoint-worst-prime-escapes.md), with e=2ν+j and fixed j≥1 at depth three. Let Fν(p)=A_p/R_p and let tν be its continuous minimizer. For all sufficiently large ν the discrete minimum is attained at **one of the two consecutive primes bracketing tν**, or at tν itself if it is prime. This reduces the search from a range p∼4ν/j to exactly two candidates. Abstract uniqueness of a global minimum would not suffice: one must establish monotonicity on both sides. The explicit coefficient signs do.

## Monotonicity from one sign change

Put y=1/p. The previous quartic computation gives
    Fν(1/y)−Fν(∞) = N(y)/D(y),
    N(y)=c₃y+c₂y²+c₁y³+c₀y⁴,
    D(y)=1+d₁y+d₂y²+d₃y³+d₄y⁴.
For sufficiently large ν, c₃<0 and all other c_i and all d_i are positive. Write N(y)=Σ_n a_n y^n and D(y)=Σ_n b_n y^n, n=0,…,4, with a_0=0,b_0=1. After sorting by pair of indices, the numerator of the y derivative is
    Σ_(i>k) (i−k)b_i b_k (a_i/b_i−a_k/b_k)y^(i+k−1).
For large ν the coefficient-ratios for indices 2,3,4 are not needed to be ordered. Instead, use the derivative of the centered ratio at its continuous optimum.

Let m=min_(p≥2) Fν(p)−Fν(∞). The previous result gives m<0 and an interior minimizer y_*=1/tν. Rewrite N−mD. Its coefficient sequence in *ascending* degree is
    (−m, c₃−m d₁, c₂−m d₂, c₁−m d₃, c₀−m d₄).
The constant and the final three coefficients are positive. The linear coefficient must be negative for an interior zero. In fact the polynomial has a double root at y_*>0. For any level m≤s≤0, exactly the same sign pattern holds for N−sD when it has positive roots (at s=0 discard the zero constant). Descartes' rule gives at most two positive roots counting multiplicity. More directly for s<0 the polynomial is strictly convex on y>0 since all quadratic and higher coefficients are positive. Thus every *negative* sublevel is one interval with strict monotonicity of the ratio on either side of y_* within the negative region. To see the strictness, equal values on one side would give two roots on that side and another on the opposite side, because the value is above m but below zero and the ratio tends to zero at y=0 and is positive at y=1/2 for large ν. That contradicts the root count.

This is all the monotonicity required. The [prime number theorem](https://doi.org/10.1090/S0273-0979-1980-14832-4) gives prime brackets with endpoints tν+o(ν); both are in the negative region by the established limiting function. Every other prime outside that region loses; those inside lose to the closer bracket on their own side.

## Curvature fixes the cost of discretizing

Let p_-≤tν≤p_+ be those primes, with equality allowed, and let δν=min(tν−p_-,p_+−tν). Otherwise the two prime candidates have squared displacement costs
    Fν(p_±)−Fν(tν)
       = (15 j^4/2048+o(1)) (p_±−tν)^2/ν^5.
The error is uniform across the two brackets. Indeed the earlier C² expansion at scale p=xν gives ν⁵Fν''(p)→g''(4/j)=15j^4/1024, uniformly on the shrinking normalized bracket, and Fν'(tν)=0. Taylor integration gives the factor 1/2. Therefore the minimum discretization cost is (15j^4/2048+o(1))δν²/ν⁵. If the two displacements have significantly unequal modulus, the nearer prime wins; near a tie the exact quartic comparison is still needed. This is a finite numerical gate refinement, not a global arithmetic-geometric comparison.
