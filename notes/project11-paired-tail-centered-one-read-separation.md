# One centered marked-tail read separates the two 691 banks

The [literal marked-tail bridge](https://github.com/eliottcassidy2000/math/blob/3b1f2d101e53b775384952b95ee5701f3e866035/research/project11-irregular-witt-marked-tail-carry-correction.md) gives, after correcting the head-dependent carry at each Boolean vertex and dividing by the actual Wilson unit, the coefficient

    A_d(c)=[T^d] exp(cT) ∏_i (exp(a_i T)−1)/T.

This note concerns the same modified evaluation fixture, not the intact source selector.

Normalize by P=∏a_i and set S=Σa_i. After shifting c to s−S/2 the generating series is exp(sT) times an even series E(T) of constant term one. This follows directly from exp(−x/2)(exp(x)−1)/x being even. For d=2q, the resulting normalized constant-shift profile is a polynomial of degree q in y=s². Its highest coefficient is 1/d!, already known. Over Z/p^H when d<p, q distinct square arguments (zero and q−1 nonzero squares suffice) recover all remaining coefficients of E through degree d, assuming P and S are supplied. A Vandermonde matrix on those y values has unit determinant. The even log profile then follows by triangular division. If P and S are not supplied, this is not a replacement for the general uncentered bank of d+1 shifts.

## Stronger for the particular 691 alias

Use the [canonical two banks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3567e8ab43ef32b97c5f38f917e46306c2877760/notes/project11-irregular-prime-witt-shift-profile-alias.md) with the same top product P, same sum S, and matching Q_2,Q_4,…,Q_10 over the requested precision, while Q_12 differs modulo 691. For these marked lifts the normalized log series first differ at order 12. Hence their unnormalized A_12(c) differ by the *same nonzero value modulo 691² for every c*, not just at one of thirteen shifts. Indeed exponentiation of series starting at degree 12 carries that first difference unchanged; multiplying by the same exp((c+S/2)T) also preserves it. Equivalently the difference is P B_12 ΔQ_12/(12·12!) and v_691(B_12)=1.

For arbitrary integral label lifts with only the public mod-691 coincidences, a single *common specified* shift need not work: lower coefficients and the top product can themselves change at the new digit. But one can recenter and normalize **separately**, if P and S of those lifts are known. If lower normalized coefficients are also available from their known label sums, subtract their predictable contribution from the chosen coefficient. At the centered shift s=0 there is no lower term from exp(sT); if only its degree-12 coefficient is read, subtract the degree-12 contribution polynomial in the lower even log coefficients to obtain the 12th log coefficient. Comparing those corrected single reads always separates. This distinguishes direct one-read separation for prescribed matching lifts from six-shift recovery given P,S but not the lower moments, and from the thirteen-shift general reconstruction without these marks.
