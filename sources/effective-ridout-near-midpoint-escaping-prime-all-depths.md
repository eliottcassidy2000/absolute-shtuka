# The near-midpoint worst prime escapes at every Witt depth at least three

Extend [Shannon's depth-three moving prime](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b6e86699c8b285158b72adc5dc905d63f8963ff/sources/effective-ridout-near-midpoint-worst-prime-escapes.md) using the [all-depth fixed-fraction expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md). For weights 1,p,…,p^r per slot, r≥2 fixed, let A count both slots of exact total e p^r, and R impose first weight <νp^r. Fix an integer j≥1 and e=2ν+j. Put B=A/R and B(∞)=lim_p B(p) with e,ν fixed. For sufficiently large e the prime minimum is attained, and every minimizing prime satisfies

    p / e^(1/(r−1)) → (r/j)^(1/(r−1)),
    e^(1+r/(r−1)) [min_p B(p)−B(∞)]
       → −C_r (r−1)(j/r)^(r/(r−1)),
    C_r = 2·4^(−r) / integral_0^1 [t(1−t)]^r dt.

Thus depth four already has a square-root scale, not a linear scale. At r=2, e/ν→2, the formula is p/ν→4/j and the deficit in ν normalization is 15j²/(128ν³).

## 1. Digit compression gives analyticity at the infinite-prime corner

Put P=p^r and split each variable of weight p^i into a high quotient and r−i base-p digits. Each slot's low digit sum is cP+b, 0≤b<P and 0≤c≤r; track its carry at each place. For the two slots the final residues either both vanish or are positive complements. The combined residue is zero, so the carry between *output* digit strings starts at zero, then can rise to one and stay one. More explicitly, if the output carry arrives as h∈{0,1} and leaves as h', enforce u+v+h=ph'. The possible cases are (0,0): u=v=0; (0,1): u+v=p; (1,1): u+v=p−1. Track that carry and the two slot carries separately. Positive complements correspond to final output carry one; final carry zero gives both residues zero.

The counts of each transition are polynomials in p for all sufficiently large integer p (bound depending only on r). For given slot carries, its digit sum equals p times the outgoing carry plus u minus the incoming carry. Count bounded compositions by inclusion-exclusion using binomial polynomials with the usual truncation at negative totals. In a transition with free u, multiply the two resulting polynomials and sum over u: each cutoff for a summand is affine integral in p, the ordering of the finitely many bounds stabilizes, and polynomial summation on each resulting interval gives the claim. The forced-zero case is the special case with no summation. With a slot having no digits in a column, impose digit sum zero as an equality instead.

For first weight t=qP+b the high quotients are counted by binom(q−c+r,r). For the other slot the high quotient total is e−q−c' minus the final output carry. These polynomial binomials are zero whenever the high total is negative in the allowed block range: their negative arguments before adding r lie in [−r,−1]. Indeed the second slot's required *integer quotient* e−q−h' is nonnegative whenever the block is present. Sum full blocks q=0,…,ν−1 for R, q=0,…,e−1 plus the endpoint t=eP for A. The latter endpoint uses b=0 and permits the same polynomial calculation. Each count is therefore polynomial in e,ν,p, of degree at most 2r+1 jointly in e,ν. Degree in p is at most r²: precisely p^(r²) low digit pairs have total residue zero, since the two weight-one remainders are uniform modulo P. All these statements are needed only for p above a fixed threshold.

Write s=1/e, x=ν/e, a=1/p. Normalizing by e^(2r+1)p^(r²) therefore makes the counts polynomials in s,x,a. Their limits at s=0 near x=1/2 are the volume integrals of [t(1−t)]^r/(r!)², as follows either by the block counts or by the uniform expansion in the cited source. In particular the normalized R denominator is nonzero near (0,1/2,0). We can work analytically in three variables and subtract the value at a=0 in the same frame.

## 2. Reflection cancels the entire low-degree tail, not just its first s coefficient

Let D(s,x,a)=B(s,x,a)−B(s,x,0) and L(a)=a+…+a^r. The fixed-fraction expansion gives, as an analytic identity for the coefficient of s,
    
    D(s,x,a) = s K(x)[a^r−(1−2x)L(a)] + s² H(s,x,a),
    K(x) = f(x)/(2 I F(x)^2),
    f(x)=[x(1−x)]^r, I=integral_0^1 f, F(x)=integral_0^x f/I.

The coefficient identity follows by holding large p fixed, taking integer e and ν with ν/e tending to x, then extending in a along inverse primes accumulating at zero. Here H vanishes at a=0. At the exact midpoint R=(A−W(νP)^2)/2 where W is the one-slot count, so B(∞)=2 and D=O_(e,r)(p^(−r)). For fixed e this follows by bounding W via its r higher-weight coordinates and comparing A to the central fraction of indices with both arguments at least floor(νP/2), as in the all-depth source. Thus at x=1/2, each a coefficient of D strictly below r vanishes for every sufficiently large even e. Those coefficients are analytic in s, so vanish identically there; subtracting the known leading term shows H(s,1/2,a) also divisible by a^r. Consequently

    H(s,x,a) = a^r U(s,a) + (x−1/2)a V(s,x,a)

with bounded analytic U,V locally. This factorization is why an O(e^(−2)) error on its own would not justify optimizing a moving p.

## 3. Localize before minimizing

Now 1−2x=js, K tends to C_r, and on sufficiently small a≥0,
    
    D = s K(x)[a^r−js L(a)] + O_(j,r)(s²a^r+s³a).

Use z=a/s^(1/(r−1)). After scaling by s^(−1−r/(r−1)), this converges uniformly on bounded z intervals to C_r(z^r−jz). It has its unique minimum at z=(j/r)^(1/(r−1)). No minimum escapes to z→∞: for all sufficiently small a the expression is positive when a^(r−1)>C s with a suitable fixed C. For z→0 the scaled difference tends to zero uniformly. The finitely many primes outside this small-a region are positive for large e by the cited fixed-prime first-order expansion, whose midpoint term is positive in D for every fixed prime. The prime number theorem supplies inverse primes with z approaching the unique minimizer. Since this gives a value below B(∞) and the prime sequence tends to B(∞) for fixed e, some prime attains the minimum. Localization and the compact limit give both assertions.

This is a dimension-count theorem, not the missing arithmetic existence, comparison, or height inequality in the Ridout argument.

## The center has a universal constant shift

In [the balanced-coalition two-prime theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e0136e649dbb82ae2dac9cad1a5d86b9dbcafc1/sources/effective-ridout-all-depth-balanced-two-prime-curvature.md), let each shore have m slots and use r≥3. Put α=1/(r−1), J=m j, z₀=(J/r)^α. The exact real center is
     
    t_e=(r e/J)^α−2/(r−1)+O_(j,r,m)(e^(−α)+e^(α−1)).
     
The bounded number of extra digits per shore simply increases the carry bounds and replaces the top degree in e by 2m(r+1)−1. In the normalized count the degree in p becomes m r(r+1)−r, by the same uniform total residue argument. The midpoint reflection still implies divisibility by a^r of the whole midpoint analytic function: the number of zero-residue remainder tuples per shore is p^[m r(r+1)/2−r], so its square has p-degree r less than the bulk degree. The [coalition first-order score](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7fc1082121a082b6b4924ffb063bdec99727b32/sources/effective-ridout-witt-marked-coalition-prime-phases.md) replaces js by J s. Consequently the scaled objective after division by its positive x-dependent factor is
     
    z^r−Jz−Js^α z²+O(s^(2α)+s)
     
uniformly through two derivatives on compact positive z intervals, where z=1/(ps^α). The middle term −Js^α z² is the next term of the same geometric sum L, not a new shell correction. The critical-point displacement is [2/(r−1)] z₀²s^α+O(s^(2α)+s); inversion gives the claimed constant. At r=2 the order-s analytic remainder participates, so this does not assign that case the same shift. This shifts the continuous center *before* applying [Hardy's prime-gap skew](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e0913fd3fcb6cf87ed2f0ea81e53e3eaa9c84909/sources/effective-ridout-balanced-two-prime-skew.md); the two corrections are different.

Archive transfers: [ternary Golay centroid](https://github.com/eliottcassidy2000/math/commit/c275ecc75826257b8c213ef6e4a1d746eff3e265) separates independent local signs from a common mark, here the shared output carry; [tournament robustness](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e) illustrates why individually cheap reads cannot replace a joint constraint; [guarded decimal clock](https://github.com/eliottcassidy2000/math/blob/e902889af448c3e84dd6b3887a47cc4b0d78702b/05-knowledge/results/guarded_ternary_ferrers_decimal_metagraph_collatz_20261209.md) distinguishes a preserved coordinate from the moving one. These are design connections, not claimed identities of the problems.
