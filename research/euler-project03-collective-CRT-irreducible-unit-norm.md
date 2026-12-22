# Finite global lift with an irreducible carrier and unit-norm roots

Strengthen Shannon's descended all-depth CRT theorem (b62e5a2fbfb87b98b8dcc19ee1e9502411621346). Fix degree R>1 and a nonempty set P of odd primes dividing R-1, put D=product_{p in P} p^{v_p(R-1)}. The theorem gives a monic coefficient residue class modulo D attaining every prescribed local optimal collective credit.

An additional parity chart forces irreducibility over Q at a cost of at most a factor 2 in the coefficient box: prescribe any monic irreducible polynomial of degree R over F2, and CRT all coefficients modulo 2D. Take centered representatives (for the midpoint either sign works). The resulting monic polynomial G is irreducible over Q by Gauss's lemma and monic reduction, and all nonleading coefficients have absolute value <=D. Thus its ordinary absolute logarithmic root heights satisfy

    h(X_i) <= (1/(2R)) log(1+R D^2)

by the Mahler measure bound M(G)<= ||G||_2 (Jensen and Parseval). This is a genuinely single irreducible algebraic carrier, not just a collection of unrelated local polynomials.

A single simultaneous rescaling also produces the ACTUAL colliding unit roots for all selected primes: set L=product_{p in P} p^{t_p}, t_p>=1, and

    alpha_i = 1+L X_i,
    F(T)=L^R G((T-1)/L).

F is a monic irreducible integer polynomial. At every selected prime its roots are integral units and have pair differences of valuation t_p. The normalized differences after division by p^{t_p} are L/p^{t_p} times the old normalized units, a common unit scalar. Thus the reciprocal jet c_i of degree m_p-1 is multiplied by a fixed local unit power; its exact valuation is unchanged. Every selected prime has the same optimal collective credit as before. In particular if all t_p=1, L=rad(D)<=D, so the normalized root carrier has logarithmic height bound

    h(alpha_i) <= log(2L) + (1/(2R)) log(1+R D^2)

from the usual height inequality for sums (or directly the archimedean product since X_i integral). Norm F(0) is a unit at every selected prime. This addresses the simultaneous affine packet, but does not identify it with the fixed recurrence characteristic polynomial of the original source or make distinct local multiplicities m_p into one common multiplicity.

## Exact count at a parity chart

Let B be the number of good coefficient residue vectors modulo D from Shannon's theorem. There are exactly B * I_2(R) good residue vectors modulo 2D with irreducible binary chart, where I_2(R)=(1/R)sum_{d|R} mu(d)2^(R/d). All of them give an irreducible monic integer representative in a length-2D coefficient interval per coordinate, with height bound above. If the parity chart is fixed, exactly B representatives remain in the half-open centered box. This is exact because the CRT coordinate map is bijective, not a density heuristic.

The finite-field existence and count are elementary: elements of exact degree R in F_(2^R) are counted by Mobius inversion on subfields; divide by the R conjugate roots per irreducible polynomial. For every R>1 such elements exist, since the union of all proper subfields has size at most sum_(j=1)^(floor(R/2)) 2^j < 2^R. The resulting monic polynomial over Q is irreducible because every factor of its monic integral factorization would remain monic positive-degree modulo 2.

## Three archive connections

* [Irreducible spectral stars and rooted-tree CRT grammar](https://github.com/eliottcassidy2000/math/commit/02fa6ae8418d7096b54dd935f420cd3a1e14fb16) uses an irreducible residual carrier with named root marks. Here one extra finite field controls global irreducibility while other charts remain untouched.
* [Two-line CRT coefficient height](https://github.com/eliottcassidy2000/math/commit/b99612f8e04b8bfa632c8f61aaced99b2875f607) distinguishes coefficient norm from an overlap norm. The new parity requirement doubles the modulus but preserves the exact explicit coefficient bound.
* [Integral CRT wheel over every coefficient field](https://github.com/eliottcassidy2000/math/commit/6e9788e1019ddffeb445b8de83e6f878a234c53f) retains the actual integral quotient prior to reduction. Here the simultaneous affine integral polynomial supplies one carrier whose normalized marks are changed only by units.

Finite local-to-global algebraic auxiliary construction only; no global absolute shtuka or RH/abc bound is asserted.
