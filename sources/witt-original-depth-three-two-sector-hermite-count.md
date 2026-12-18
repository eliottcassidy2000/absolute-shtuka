# A Hermite interpolation count for two simultaneous original Witt sectors

This extends the [one-sector depth-three normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). In the original [M01690:15–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37), w516496 intersects all exponents 1≤e≤r at each of three sectors and imposes both individual slot upper bounds. For p odd, m=2 and r<p, the entire intersection for the first **two** sectors, with both slot bounds, has the following exact product formula. The addition (third) sector is not included.

## Common coordinates for all exponents at one collapsing slot

Work in a Witt slot U=(U₀,U₁,U₂). Define A=U₀^(p²)U₂, B=U₁^(2p), and write Z=A/B on the fraction field. Every polynomial is a direct sum of finite monomial chains

    M B^n f(Z),    deg(f)≤n,
    M=U₀^a U₁^b U₂^d,    0≤b<2p,    a<p² or d=0.

Indeed for a monomial take out the largest available power of B, then the largest available power of A. The sum of those powers is n and their residual monomial M has the stated restrictions. Thus different chains use disjoint monomial supports. The entire chain has the same weighted slot degree a+pb+p²d+2p²n.

For 2≤e<p, the raw t-orders from the normal form give
     
    w_e(A)=w_e(B)=2(e−1)p²,
    w_e(Z−c_e)=p²,        c_e=(e−1)/(2e).

Consequently the raw value of a nonzero chain equals
     
    w_e(M)+2n(e−1)p² + p² ord_(c_e)(f).

There is no cross-chain cancellation. Indeed within each chain the basis M A^(n−j)(A−c_e B)^j, 0≤j≤n, uses disjoint members of the certified adapted normal basis (with bounded U₁ exponent); changing from B to A in those powers is triangular in the exponent of the corrected coordinate, with unit diagonal. Across chains the normal indices remain distinct: from the exponents of U₀,U₂ outside the corrected powers, recover M and the A-power by extracting the largest A-divisor.

For e=1 the first three leading normalized coefficients are algebraically independent: the first two have nonzero scalar parts z and u z^p, and the third is affine in the fresh u' with nonzero coefficient z^(p²). This last assertion is the index-two S₁ term of the normal form's binomial expansion, now with S₂ absent. The probe and other terms have higher order. Therefore w₁(U₀)=1 and w₁(U₁)=w₁(U₂)=0 are monomial values on the entire adapted slot. In particular the same chain formula holds for e=1 with c₁=0.

For each threshold g_e put
     
    b_e=w_e(M)+2n(e−1)p²,
    h_e=max(0, ceil((p² g_e−b_e)/p²)).

The pulled-back w530030 condition is just divisibility of f by (Z−c_e)^h_e. The nodes c_e are pairwise distinct since e is invertible and c_e=(1−1/e)/2. The simultaneous condition is therefore multiplication by a single polynomial
     
    H_M(Z) = product_(e=1)^r (Z−c_e)^h_e.

Its chain dimension is max(0,n+1−deg H_M). This keeps the same original coordinates for all exponents: replacing the different R_e independently, then combining dimensions as if the frames were unrelated, would miss the interpolation constraint.

## Two collapsing sectors and both upper degree cuts

According to [M34780:14–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37), the first sectors collapse slot X and slot Y respectively, with the other slot a generic Witt vector. Take the tensor product of the above chain decomposition on X and on Y. A block is

    M_X B_X^n M_Y B_Y^m F(Z_X,Z_Y),   deg_X F≤n, deg_Y F≤m.

In the X-collapsing sector, the generic residues in Y are independent of all collapsing-slot leading coefficients, so coefficientwise chain divisibility is equivalent to divisibility by H_X(Z_X); the transposed sector gives H_Y(Z_Y). These two polynomials are relatively prime in the bivariate polynomial ring, even when their roots match as scalars, because the variables are distinct. Thus the intersection block has exact dimension

    max(0,n+1−deg H_X) · max(0,m+1−deg H_Y).

Sum over the chain pairs whose fixed weighted degrees obey the two upper bounds (divide raw model degrees by p² to match the source). This gives a basis and counts the complete two-sector relaxation of w516496, at all its thresholds. It includes every exponent in range, not just one local vanishing test.

For example at p=5 with M=1,n=3, the normalized base values for e=2,3 are 6,12. Taking g₂=7,g₃=14 (from the source profile at Tℓ=7, Ts=0) forces the unique chain direction (Z−4)(Z−2)². Across both slots this gives one product direction in the corresponding two-sector block. It is not asserted to survive the addition sector. The [Witt operator source](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78) makes that last comparison a Witt-addition change of variables, not another independent tensor factor. No arithmetic nonvanishing or global comparison follows yet.
