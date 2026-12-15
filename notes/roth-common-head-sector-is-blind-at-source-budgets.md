# The common ordinary Roth head sector is blind at the released budgets

The [prime-independent head matrix](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ed17308aafbdc23fd2ce9b1b6adc87eb7772efd/research/roth-terminal-head-sector-integral-admissibility-matrix.md) gives a common integer presentation for a specific head-coordinate subfiltration. The open issue in that note was whether its evaluation is nonzero for the actual Roth parameters. For the public irreducible-form input the answer is **no**: the entire common sector lies in the ordinary graph ideal after the two stages. In particular the common augmented integral matrix cannot increase rank. This does not contradict nonvanishing of the full Witt filtration, or exclude a head-shaped polynomial with a representation that uses higher Witt coordinates.

## What is kept

Let F(X,Y) be homogeneous of degree d, with F(1,0)F(0,1)≠0, and let the ordinary graph be Z=F(X,Y). This includes homogenizations of irreducible polynomials of degree at least two and their invertible linear changes over the rationals, since a vanishing endpoint would give a coordinate factor. The squarefree intermediate theorem is broader: it explicitly protects F(1,0), not necessarily F(0,1), so the second-stage assertion below is for the two-nonzero-endpoint case. It holds in characteristic zero and over each field in which the two specified coefficients remain nonzero.

The [source graph relation](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M05058.lean#L23-L28) is Z−F. [M10391](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L64) names the first-stage factors (Y^K,1) and second-stage factors (X^(3h),Y^(3h)). Use the ordinary powered-head names and ordinary generators of the common matrix note, with the same cutoffs. An ordinary relation multiplier maps to zero under substitution. Multiplying by any allowed polynomial cannot undo divisibility after that substitution.

## Homogeneous survivor lemma

Give X,Y algebraic grade one and Z grade d. Fix a grade D of an ordinary weighted-cut polynomial P. If this grade is nonempty, let c be the smallest Z exponent of any of its terms. Its graph image is

    P_D(X,Y,F) = F^c R_D(X,Y),     deg R_D = D−dc

unless R_D is zero. Here R_D is homogeneous: each Z power above c contributes a remaining power of the homogeneous F. A term attaining c has X,Y exponent sum exactly D−dc. Thus, whenever the cut weights on X and Y are both at least λ>0 and the weight on Z is nonnegative, the cut of P is at least λ(D−dc). Since F has no Y factor, Y^a divisibility of the nonzero grade forces Y^a∣R_D and hence D−dc≥a. If F has neither X nor Y factor, divisibility by X^aY^b forces D−dc≥a+b. Divisibility can be tested grade by grade because the ideals are homogeneous after substitution. These statements need no size bound on the coefficients of P or on the auxiliary multipliers.

## Insert the actual Roth thresholds

In the positive comparable-input branch of [M07083](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L120-L245), let λ=log(min(x,y))/J>0. The two input weights are at least λ and τ_Z≥0; the proof takes s=1/(K+e). The first cut is

    γ₀/λ=(1+s)(K+e)−κ(t₀−1)=K+e+1−κ(t₀−1)<K,

by the positive margin 4(d+2)/k in the [actual parameter gate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L63-L66). Each new first-stage polynomial has graph image divisible by Y^K. The survivor lemma forbids any nonzero grade in that image. Thus every first-stage element vanishes identically on the ordinary graph.

At stage two the earlier stage therefore contributes zero in the graph quotient. Simultaneous membership gives divisibility of the graph image by X^(3h) and Y^(3h), hence by their product. The second cut is γ₁/λ=4h(1+s)≤5h<6h, since K+e≥4 and h≥1. The same lemma forces every grade to vanish. The earlier summand already vanishes, so the entire ordinary terminal image is zero.

It follows that the integral evaluation row kills the rational kernel of the fixed head matrix of the earlier note, for the stated input class. No nonzero integral cofactor evaluation can be found there by improving the archimedean or prime blocker budget. At good endpoint reductions the same proof works directly over the residue field; it doesn't depend on Smith stability. The successful released nonvanishing must leave this **ordinary-generator recursion**. Higher-coordinate generators or cancellations in their images are not accounted for by this obstruction and are exactly where the next source trace belongs.

The [common height blocker card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-prime-height-blocker-and-weighted-neighbor-cuts.md) prices a prime-dependent failure of an available integer witness; here there is no witness in this sector at any height. The [marked staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) warns that a monic existence statement is not a promise that a selected named sector reaches the actual terminal value. This proof explains a concrete failure of such a replacement, not an absolute-shtuka construction or a change to the public Roth theorem.
