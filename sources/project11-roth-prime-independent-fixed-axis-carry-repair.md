# A fixed-axis carry repair chosen before the prime

For every integral homogeneous binary form F of degree d with squarefree nonmonomial reduction over Q, there is one finite integer recipe that repairs its first Witt carry at **every rational unit slope at every sufficiently large good prime**. It does not rebase the axes or use a search over coefficient hyperplanes after the prime. The trade is a powered-head multiplier of explicit degree. The argument gives a common formula, not integral cross-prime descent.

## The Euler identity for the carry

Put f(t)=F(t,1), D=t∂/∂t, and L=t f′/f over Q(t). In characteristic p let

    H_p(t) = (f(t^p)−f(t)^p)/p mod p.

There is an exact identity in the rational-function field:

    D H_p = f^p (L^p−L),
    D^(j+1) H_p = −f^p D^j L        (j≥1).

Indeed differentiating the integral numerator gives t^p f′(t^p)−t f′(t) f(t)^(p−1) after division; modulo p this is the first identity. All pth powers are killed by D, giving the second. At a rational unit nonroot the first derivative vanishes, and at a simple unit root it evaluates to (t f′)^p, a unit.

## Choose the multipliers over Q once

For 1≤j≤d, set N_j=f^(d+1)D^j L, which are integral polynomials of degree at most B=d(d+1). Denominators divide f^(j+1), and degree at infinity of D^j L is at most zero; these two observations give the polynomial claim and its bound.

The N_j have no common zero away from t f(t)=0 over the algebraic closure of Q. At such a common zero a, the first d ordinary derivatives of L would vanish, because D is triangular in ordinary derivatives with diagonal a^j. But L−L(a) has numerator t f′−L(a)f of degree at most d. It cannot vanish to order d+1 unless L is constant, which would make f a monomial. Thus extended Euclid and clearing coefficients give

    Σ_(j=1)^d A_j N_j = G      with A_j,G∈Z[t], G nonzero and G | (tf)^M over Q[t]

for some exponent M. One may choose deg A_j≤B. For that bound take one nonzero N_j and a rational constant combination of the rest such that together their gcd equals the gcd of the whole bank. At each root of the chosen N_j where the other polynomials improve its multiplicity there is just one proper linear condition on the constants to avoid. Ordinary two-polynomial Bézout then supplies coefficients of degree at most B. Clearing the identities introduces only finitely many excluded primes.

Define the one repair

    J_p = H_p + Σ_(j=1)^d (f A_j)^p D^j H_p.

At a rational unit a with f(a)≠0, its Euler derivative is −G(a)/f(a)^(d−1). It is nonzero at every such a for good primes away from the cleared divisibility identity's finitely many bad primes. At a simple unit root all correction coefficients vanish, so the original nonzero derivative remains. Thus J_p−J_p(a) is a formal parameter at every rational unit a, and the repaired chart generates the full completed slope ring there over the powered heads. This proof uses one list of integer polynomials for all such p and a, not a fresh choice at each point. Changing the lift of F by a multiple of p adds only a powered-head term to J_p.

For example f=t²+t+1 has D L = t(t²+4t+1)/f². The extra-contact numerator has simple roots away from t f=0; the first two Euler jets suffice in the fixed formula. At p=11 and slopes 3 and 4 the first jet alone has zero derivative, since t²+4t+1 vanishes there. The second supplies the linear read.

## Price and source interface

For the homogeneous carry C_p=Y^(dp)H_p(X/Y), let M0=max_j deg(f A_j)≤B+d. Homogenize the correction coefficients to common degree M0 (and homogenize the coefficient 1 by Y^M0) before taking their pth powers. The resulting formula has homogeneous ordinary degree (d+M0)p and neither named axis has been moved or inverted as a polynomial. Each diagonal derivative and polynomial multiplier preserves every existing axis divisibility. On the unit chart it is exactly J_p after removing the common unit power of Y. The added normalized homogeneous weight is at most M0; this is a bound for this construction, not a lower bound. Euler powers through order d are integer combinations of diagonal Hasse jets through order d.

The [original fixed-prime constant-combination result](https://github.com/eliottcassidy2000/math/blob/9154c7f5dd1122a11b26b643724d46a2f5bd8938/research/absolute_shtuka_roth_one_axis_preserving_jet_repairs_all_unit_slopes_20261215.md) has no multiplier weight charge. The [reported original-row carry packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26b3ad05867960da73e0d038eda322dbc094b777/sources/project11-roth-first-carry-mark-fits-actual-terminal-rows.md) puts the separate Hasse marks inside the caps. On that packet the present formula can be evaluated externally on the ratios using the powered heads and the fixed integer coefficient list. It does **not** establish that the one combined polynomial fits the same caps. The remaining source test is to bound or bypass the weight of those Bézout multipliers uniformly in the actual form, without treating an external read as a terminal row.
