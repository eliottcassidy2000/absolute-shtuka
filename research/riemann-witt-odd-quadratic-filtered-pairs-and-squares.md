# Odd-characteristic weighted quadratics split into disjoint pairs and squares

The [Boolean filtered pivot](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e6b13b65974bf155c232ab9500757553296f891b/research/riemann-witt-boolean-quadratic-filtered-pair-reduction.md) has an odd-characteristic counterpart. Work in K[x_1,…,x_n]/(x_i^P for all i), where char K=p is odd, P is a common p-power cap, and the variables have arbitrary positive weights. Every quadratic is conjugate by a filtered linear change to a sum of nonzero scalar multiples of disjoint pairs and single-variable squares. This holds at every strict weight cutoff. The qualification about a common p-power cap ensures all the linear changes preserve the nilpotence ideal: the P-th power of a linear form is the sum of the P-th powers of its terms.

Choose a lightest active variable x. If its square coefficient c is nonzero, write Q=cx²+xA+C with A linear in the other variables. Completing the square replaces x by x+A/(2c), adding only equal-or-heavier terms. The residual Q is a quadratic in the other variables only.

If the square coefficient of x is zero, choose its lightest neighbor y and write

    Q = cxy + d y² + xA + yB + C,   c≠0.

The variables in A are all at least as heavy as y; those in B are all at least as heavy as x. First put y′=y+A/c. The x part becomes cxy′ and the remaining y′ terms are d(y′)²+y′(B−2dA/c). Now put x′=x+(d/c)y′+(B−2dA/c)/c. This leaves c x′y′ plus a residual quadratic on the other variables. Both substitutions and their inverses add only terms no lighter than the variables changed. Iterate on the residual. Unlike ordinary unweighted diagonalization this does not replace xy by two squares when the two weights differ.

At any cutoff, multiplication by the original quadratic is therefore conjugate to multiplication by a sum of monomials with disjoint supports. One can split each support into its monomial chains and reduce the rank to the chain rectangles, as in the [two-monomial calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/db9842d4edc921a9227303bb1df874ad831146b7/research/gauss-witt-two-overlapping-monomial-ranks.md). For more than two active chains this is a reduction, not a claimed closed form for the remaining rank. No analogous claim is made for arbitrary unequal caps, integral Smith factors, or global Witt descent.
