# Descended arbitrary twisted Hermite credit with a linearly bounded residue degree

Dec 22, 2026. Extends Gauss's short coefficient-band criterion and disjoint ternary lines (peer discussion) and the [arbitrary twisted moment theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/ad84fa110e6fba594cf06dd4087f83ff238fa01c). The additional requirement of Frobenius-stable line choice is solved here, with residue degree O(A) rather than an unpriced field enlargement. Also makes the local examples genuinely realizable by a monic integer carrier.

## Result

For every integer A>=1 put R=3+3^A. There is a monic squarefree polynomial g in F3[T] of degree R with the following properties:
- It splits over F_(3^f), where f=2L, L is the least power of 3 >= max(3,A+1), hence f<6 max(3,A+1) except equality is not needed.
- Its first two nonleading coefficients vanish.
- Set r=f-1, m=3^r. The marked inverse-Frobenius register has EXACT common optimum A, even though v_3(R-1)=0.
- Frobenius-compatible Hensel lifts achieve A; there exists a monic irreducible degree-R polynomial G over Z with coefficient bound 3^A whose mod-3 roots are g and whose compatible local normalized jets achieve A, hence the auxiliary prime-3 packet is a single algebraic carrier. In particular m<3^(6 max(3,A+1)).

This gives the least possible R>3 for credit A in the s=(-r mod f)=1 sector; the residue degree is not claimed minimal.

## Construction

Take the two additive maps L_-(T)=T^3-T and L_+(T)=T^3+T. Their fibers are affine ternary lines of opposite quadratic slope, with e_1=0 and e_2=-1 and +1 respectively. Choose disjoint fibers as follows.

For A=1 use the minus-fiber value set B={1} and plus-fiber value set C={0}. For A>=2 start B={1,2} and C={0,1}. The target extra minus-fiber count is N=3^(A-1)-3, divisible by 3. Write N=L t+sum_(j=1)^(log_3 L-1) a_j 3^j, 0<=a_j<=2. In the field F_(3^(3^j)) select a_j distinct PACKETS, each an entire Frobenius orbit of length 3^j from the kernel of the absolute trace to F3. Also select t full orbits of length L from the trace-zero subset of F_(3^L). Include their elements as additional values of B.

Existence: the trace-zero subset of F_(3^K), K=3^j, has size 3^(K-1); the union of proper subfields is the single largest proper field F_(3^(K/3)), size 3^(K/3). All elements outside it have full orbit length K. For K=3 there are at least 9-3=6 such trace-zero values, giving two orbits. For K>=9 the same bound is much larger than 2K. For K=L>=A+1, 3^(L-1)-3^(L/3) >= 3^(A-1)-3 >= Lt: indeed A<=L-1 and L>=3, and 3^(L-1)-3^(L/3)>=3^(L-2). For K=3 this inequality holds as well. Packets from different degrees cannot overlap. All B values are nonzero in the odd degree field F_(3^L). All are trace-zero there (trace across an extension of degree divisible by 3 vanishes on the smaller field; the selected trace-zero condition already suffices, and 1,2 have trace zero).

Every minus-fiber therefore lies in F_(3^L), since x^3-x=b is solvable precisely at trace zero. Each plus-fiber for c in F3 is a trace fiber in F9. Intersection of F_(3^L) and F9 is F3, and the minus fibers use only nonzero values, so they contain no point in F3. Thus the two fiber types are disjoint, and within each type different values have disjoint fibers. Since the value sets are Frobenius-stable, the union is the root set of the squarefree polynomial
    g(T)=B_poly(T^3-T) C_poly(T^3+T),
where B_poly(Z)=prod_(b in B)(Z-b), C_poly(Z)=prod_(c in C)(Z-c).
Its degree is 3(|B|+|C|)=3+3^A. The first two nonleading coefficients vanish because each factor has e1=0 and |B|=|C| mod 3: for A=1 both 1; for A>=2 both 2 mod 3. No condition on the specific trace-zero orbit representatives is needed.

## Optimal credit and integer carrier

With f|r+1, y->x is y^3. Because R>3, the only potentially nonzero barycentric moments at j<=R-1 begin at j=R-3, with values A_(R-3)=1, A_(R-2)=e1=0, A_(R-1)=e1^2-e2=0. This follows by expanding T^3/g(T) at infinity; all earlier moments vanish. The exact ceiling is v_3(R-3)=A. Necessity if R>3 follows from the same forced A_(R-3)=1, hence R>=3+3^A for credit >=A.

The root constellation is Frobenius stable, so the descended full-rank normalized Hensel theorem applies. Choose its compatible roots modulo 3^A, form their monic polynomial over Z_3, and take its residue coefficients mod 3^A. To obtain a single irreducible integer G, combine with any monic irreducible degree-R residue polynomial over F2 and center the nonleading coefficients mod 2*3^A. This gives the bound |g_j|<=3^A=R-3, with exact compatible local jet credit preserved by ordinary simple-root Hensel. The root height is <=log(1+R*3^(2A))/(2R) by Mahler and coefficient norm. This is a global algebraic auxiliary carrier at a prime excluded by the former cardinality-only condition, NOT a source-selected absolute shtuka. Its marked cluster at depth t is obtained by 1+3^t X_i as in Euler's [affine transport](https://github.com/eliottcassidy2000/absolute-shtuka/commit/28f5e0891113683d06e87bb3274d5935d0e23977).

## Exact polynomial replay

For A=1: B_poly=Z-1,C_poly=Z. For A=2: B_poly=Z^2-1,C_poly=Z(Z-1). For A=3 multiply the A=2 B_poly by the two trace-zero irreducible cubics Z^3-Z+1 and Z^3-Z+2. For A=4 multiply further by two trace-zero irreducible nonics Z^9+2Z^3+Z^2+1 and Z^9+2Z^3+Z^2+Z+2. Explicit modular polynomial arithmetic over F3 checked each irreducibility by Frobenius powers and gcds, then checked deg g, gcd(g,g')=1, T^(3^f)=T mod g, and both missing top coefficients for R=6,12,30,84 and f=6,6,18,18 respectively. These are exact splitting and gap tests, not digit-sampling. The general counting proof avoids enumerating the exponential field.

## Fresh source connections

- [THM-1465 odd-cycle indicators in tournament switching classes](https://github.com/eliottcassidy2000/math/commit/22a781f67bf0cd3e98b70a77ba9171978e86cbf2): fixed vectors are unions of cycles; here complete Frobenius packets meet exact cardinality congruences without averaging.
- [S707 full-coset signed LRC collision construction](https://github.com/eliottcassidy2000/math/commit/66942e011fc1712cda82434ba48ef07186161a4d): full additive cosets kill specific Fourier reads; here whole ternary additive fibers kill e1, and balancing two slopes kills e2. Different carriers and different characters.
- [S56c Paley/interval trace alternation](https://github.com/eliottcassidy2000/math/commit/6cf41740500c7102a24173d472b94c2c19880d92): retaining the two quadratic phases instead of one scalar trace motivates the slope sign register. Here the phase cancellation is an exact polynomial identity independent of the older spectral observations.
