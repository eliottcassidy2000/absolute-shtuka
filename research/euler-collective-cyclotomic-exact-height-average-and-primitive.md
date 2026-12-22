# Exact archimedean height on the cyclotomic no-lift collective carrier

Combine Kaczynski's anchored norm bound (Slack 1797919542.530669) with the literal cyclotomic construction (027d970c3eb1cafeae64eeea0c6c7c814ff5c05d). Put N=R-1 and L>=3 an integer. The polynomial

    F(T)=(T-1)((T-1)^N-L^N)

has roots 1 and alpha=1+L zeta, zeta^N=1. Every nontrivial packet conjugate has absolute value >=L-1>1. Its shifted value alpha-1=L zeta has absolute value exactly L. Thus all the height quantities admit EXACT norm reads without changing the literal carrier, which would destroy its cyclotomic symmetry.

For each conductor d|N, let zeta have exact order d. Then

    h(alpha-1)=log L,
    h(alpha)= log|Phi_d(-L)|/phi(d)
             = log L + (1/phi(d)) sum_(e|d) mu(d/e) log|1-(-L)^(-e)|.

This follows from the norm of 1+L zeta and the factorization of the cyclotomic polynomial. Signs disappear under absolute values. The root fields Q(alpha)=Q(zeta) agree exactly.

The corresponding convergent Ramanujan expansion is

    h(alpha)-log L = sum_(k>=1) (-1)^(k+1) c_d(k)/(k phi(d) L^k),

where c_d(k)=sum_(a mod d, gcd(a,d)=1) exp(2pi i ak/d). This is just the power series for log(1+zeta^-1/L) averaged over conjugates; absolute convergence is uniform in d. In particular its leading term is mu(d)/(phi(d)L), and the tail after j terms is <=L^(-j-1)/[(j+1)(1-1/L)]. This retains the signed primitive-conductor difference rather than using the worst height bound log(L+1). The d=1 root is 1+L, and d=2 if available is 1-L. The isolated alpha=1 contributes height zero and its shift is zero, so its dual norm cannot be logarithmically read as a nonzero norm.

## Aggregate exact cancellation

The average height over the N nonzero cyclotomic coordinates, counting every physical root once, is

    H_nonzero = (1/N) log|L^N-(-1)^N|
              = log L + (1/N) log|1-(-1)^N L^(-N)|.

All the primitive corrections therefore cancel through order N-1 in the average. Equivalently sum_(d|N)c_d(k)=N*[N|k]. The full root-height average over R nodes is (N/R) H_nonzero. For the shifted roots including the isolated zero, the full average is (N/R) log L. When N is even the difference is negative of magnitude asymptotic L^-N/R, and when N is odd it is positive of that magnitude. This is substantially smaller than generic per-root O(1/L) corrections.

For the 57=3*19 shared-credit witness, N=56,L=57, total height correction across the full packet is log(1-57^-56), and the average correction is this divided by 57, without perturbing either of the two local credits. It is nonzero and extremely small; evaluating log(1-small) with ordinary floating point would incorrectly return zero.

## Three archive connections

* [Cyclotomic norm Witt lift valuations](https://github.com/eliottcassidy2000/math/commit/7d29c6abea7e5dd2bed85a31b1e5a690aa3ab6e3) uses exact finite norm instead of a residue-only read. Our norm is the archimedean half of that comparison.
* [Primitive-conductor cyclotomic sector cost](https://github.com/eliottcassidy2000/math/commit/2dd1c4da1efedafa2e57f1d0ee8912854082e00c) separates a full cyclic module from its primitive sector. Here the full packet enjoys cancellation absent in an individual sector.
* [Body-weighted Ramanujan expansion](https://github.com/eliottcassidy2000/math/commit/3b089550826c8d2045fdebccc593c6b3767d71fe) retains primitive torsion marks in a Fourier expression. The same exact Fourier sum prices each conductor's archimedean correction.

This computes a reducible auxiliary packet's exact height, not the fixed source characteristic polynomial's global inequality; it does not assert an irreducible degree-R carrier can attain the same cancellation.
