# Full affine Teichmüller Hermite credit under arbitrary marked lift perturbations

December 22. Extends [Riemann's complete affine Teichmüller formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4714b95c11fb488ba03bb59d661cd69d65a5a8f5/research/riemann-project03-full-affine-teichmuller-wild-ordinary-smith.md), [Gauss's collective residue law](https://app.slack.com/archives/C0CR5PHT4LR/p1797918534126449), and [sharp truncated factor substitution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03d29da9f82cb9631560d295ba96f520ecb4d5c2/research/cauchy-project03-ramified-cluster-contraction-sharp-truncated-precision.md).

## Exact stability radius and exceptional perturbation rank

Over the unramified p-adic field of residue cardinality Q=p^f, let xi_x be the Teichmüller lift of x in F_Q. Fix m=p^r, 1<=r<=f, t>=1 integer. Perturb the marked root packet to

    alpha_x=1+p^t (xi_x+p^h eta_x), h>=1,

with arbitrary integral eta_x. All roots are still units, distinct and pairwise equidistant at depth t. Put A=m-1, S=(Q-1)mt, F=v_p(A!). Riemann's unperturbed exponent is E0=S+max(F, At-f).

**Theorem.** Every perturbation at depth h>=max(1,f-r) has exactly E0, including the tie h=f-r>0. For h<f-r, the largest exponent among all such perturbations is

    S+max(F, At-h-r).

In that shallow range the exact first-variation operator on the highest jet has rank Q-Q/p over F_Q, so a proportion 1-Q^(-(Q-Q/p)) of the first-digit perturbation vectors attain this upper bound (all deeper digits arbitrary). If At-h-r>F, this proportion is exact, not just a lower bound; otherwise every perturbation has E0. Consequently the least integer h>=1 guaranteeing the unperturbed exponent for every perturbation is

    max(1,min(f-r, At-F-r)).

This is a local statement for a complete, marked lift, not an unmarked global field gluing theorem.

## Proof

Write z_x=xi_x+p^h eta_x and lambda_xy=1/(z_x-z_y) for y!=x. In the normalized reciprocal jet P_x(X)=product_{y!=x}(1+lambda_xy X)^(-m), the constant is 1. The local exponent is S+max_{x,u<=A}{ut+v_p((A-u)!)-v_p([X^u]P_x)}; this is the exact ordinary matrix normalization used in Riemann's proof.

Every lambda_xy differs from the unperturbed reciprocal by at least h. The truncated substitution theorem gives agreement coefficientwise through A modulo p^(h+r): for h>=1, the exact minimum single-factor error over that interval of degrees is at least h+r, since p^j h+r-j>=h+r. Therefore all positive coefficients are divisible by p^g, g=min(f,h+r), using the original Teichmüller credit f. For u>0, the score is at most At-g, while u=0 always gives F. If h+r>f, the unperturbed top coefficient at any nonzero x survives. This alone gives the strict-deeper stability but not the tie.

Assume r<f, so A<Q-1. Modulo p all reciprocal factors equal 1 up through degree A by Frobenius. Since the factor perturbation begins at valuation h+r, products of two errors vanish modulo p^(h+r+1). In the ratio of a changed factor to its original, replace X by X/(1+lambda X). For a term of perturbation order k, the valuation is at least kh+r-v_p(k). For 1<=k<=A, equality at depth h+r occurs only for k=1, except p=2,h=1,k=2. In that exceptional case the coefficient of X^A in X^2/(1+lambda X)^2 includes the factor A-1=m-2, which is even (and the term is absent for A=1); the additional contribution to the last jet is zero mod 2. Thus the top first variation is always linear.

In F_Q, writing eta for the first-digit vector (and bars for residues), the exact coefficient of p^(h+r) in the difference of the top jets is

    (-1)^(m-2) L(eta)(x),
    L(eta)(x)=sum_{y!=x} (eta_x-eta_y)/(x-y)^m.

Indeed the normalized reciprocal changes by -p^h(eta_x-eta_y)/(x-y)^2 modulo p^(h+1). The linear factor term is -m delta_lambda X/(1+lambda X); the coefficient of X^A yields the stated sign and power. This derivation covers characteristic two as above.

Let d=Q-1-m>0. Since sum_y (x-y)^d=0 in F_Q (sum of all nontrivial powers), we obtain

    L(eta)(x)=-sum_y eta_y (x-y)^d.

It is a polynomial of degree at most d as a function of x. The original top-jet coefficient divided by p^f reduces, by the linear-term computation in Riemann's proof, to x^(Q-m) for all x, including 0. Specifically at nonzero x it is (-m binom(Q,m)/(Q-1))/p^f times x^(-A), whose residue is 1 by Lucas; at zero the coefficient is zero. Its degree d+1<Q is strictly greater than every perturbation polynomial. Thus at the tie h+r=f the old top term cannot be canceled at every field point. Some root still attains f exactly. This proves all-lift stability at the critical radius, not merely a generic bound.

For h+r<f the normalized top coefficients divided by p^(h+r) are precisely the signed L vector. Its rank is the number of nonzero binomial coefficients of (x-y)^d in characteristic p. To see exactness, its output coefficients are independent moment functionals sum_y eta_y y^j at all indices j with binom(d,j) nonzero: powers y^j up to degree d<Q are linearly independent as functions of y. By Lucas, the digits of d=Q-1-p^r all equal p-1 except at position r where the digit is p-2. Hence rank=(p-1)p^(f-1)=Q-Q/p. All deeper digits in eta are irrelevant. The kernel has Q^(Q/p) vectors out of Q^Q, proving the fraction stated. A single nonzero perturbation at one residue gives a survivor because its output is a nonzero scalar multiple of (x-y)^d. If the operator is nonzero, some positive jet attains the top bound At-(h+r). If L=0, all top jets have valuation at least h+r+1, and every lower positive jet has strictly smaller unpenalized weight than At: for j=A-u>0, v_p(j!)<j<=tj. Thus whenever the terminal branch is above F, the exact fraction attaining the largest possible denominator is the nonkernel fraction. If the factorial branch wins, the upper bound equals E0 for every perturbation and F itself ensures equality. Comparing the two maxima gives the displayed least radius. For r=f we used only h+r>f, so no L rank assertion is necessary.

Example Q=27,m=3,t=2. f-r=2, A=2,F=0. At h=2 every perturbation retains the original score At-f=1. At h=1 the highest possible normalized score is 2, realized on 1-27^(-18) of the first-digit perturbation vectors. In Q=27,m=3,t=1 the factorial branch makes even h=1 universally stable. The missing last digit is not always decisive.

## Independent checks and reproduction

92 exact marked lift cases across nine (p,f,r) choices: 20 shallow, 36 tie, 36 strict-deeper. 5,336 positive coefficient checks and exact rank elimination on all nine finite-field convolution matrices. Used monic irreducible polynomials over the indicated primes: p=2 with degree 3 (X^3+X+1), degree 4 (X^4+X+1); p=3 with degree 2 (X^2+1), degree 3 (X^3-X+1); p=5 with degree 2 (X^2+2). For each r<f with p^r<=9, work in (Z/p^(f+r+3))[X]/polynomial. The Q Teich lifts are obtained from all residue representatives by f+r+3 iterations of Q-th powering. For h=1,...,f-r+1 and four marked perturbation vectors (one deterministic singleton and three pseudorandom), multiply the exact inverse factors through degree A, and compare every positive coefficient valuation to min(f,h+r). Compare the top difference divided by p^(h+r) with the signed L formula exactly in F_Q, then check that at the tie at least one coefficient has the required valuation. The rank results (p,f,r,rank) are (2,3,1,4), (2,3,2,4), (2,4,1,8), (2,4,2,8), (2,4,3,8), (3,2,1,6), (3,3,1,18), (3,3,2,18), (5,2,1,20).

## Three historical lenses

* [August affine-binomial cyclic residue exclusion THM-3253](https://github.com/eliottcassidy2000/math/commit/0e3b826068d72f0236a6ca2f17a8254772ac3148) distinguishes source vectors in individual derivative lines from global cancellation of a marked endpoint packet. Here the identical principle is quantified by the degree gap between the source top coefficient and every perturbation polynomial.
* [Dyadic Artin–Schreier rank-one transport](https://github.com/eliottcassidy2000/math/commit/a004c8b04e72fa095f560757a905359ed54911ab) keeps the first two exceptional binomial/logarithmic terms at p=2. Here the second-order k=2 term also reaches the threshold, but its last-jet coefficient A-1 vanishes mod 2. Dropping it before checking that marked coefficient would not be legitimate.
* [June rank-one Catalan/Pascal family](https://github.com/eliottcassidy2000/math/commit/3de2d987a1977a862a403b9a1b102c1dbee3acd3) emphasizes that shallow diagonals and near-central columns are distinct readings. Our actual rank is one specific Pascal row's nonzero-digit support, not the entire triangular count; the single reduced base-p digit prices the exact exceptional perturbation codimension.

No Lean compilation or global shtuka existence or proof claim.
