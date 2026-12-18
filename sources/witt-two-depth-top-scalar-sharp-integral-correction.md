# Two Witt depths: the exact integral precision of the nested-minor scalar

This refines the [mixed-depth top-read nested minors](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fbaa315d25aeeec4e38bec553dc794a544a6b1cf/sources/witt-mixed-depth-top-read-nested-minors.md) and the [integral marked Smith split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md). Work over the integers with a *fixed* prime and two fixed mixed windows. The formula is for the top coefficient of a probe; it does not require the linear substitution to be an algebra endomorphism.

Let p be prime, 1≤a≤d, m=p^a−1, n=p^d−1, P=p^(a−1), and δ=d−a+1. In Z[x,y]/(x^(m+1), y^(n+1)), put

    (Ax+By)^m (Cx+Dy)^n = T x^m y^n,
    X=AD, Y=BC, Δ=X−Y.

Then the nested-minor formula holds integrally to precisely the following guaranteed accuracy:

    T ≡ D^(n−m) Δ^m (mod p^δ).

At the next digit there is an explicit correction. Define H_l=1+1/2+...+1/l in F_p for 0≤l≤p−1, with H_0=0, and put

    F_p(U,V)=Σ_{l=0}^{p−1} H_l U^(p−1−l) V^l.

Then, where the bracketed correction is first evaluated modulo p,

    T ≡ D^(n−m) [Δ^m − p^δ Δ^(P−1) F_p(X^P,Y^P)]
        (mod p^(δ+1)).

In particular the top scalar may have a nonzero first correction even when the ordinary determinant and the deeper principal minor are both exactly 1. Inverting the correct scalar is then compatible with the primitive top rank, but using only the nested minors loses a real digit.

## Proof

Expanding to the two margins gives exactly

    T = D^(n−m) Σ_{k=0}^m binom(m,k) binom(n,k) X^(m−k) Y^k.

In Z_p, for k≤p^a−1, expand the exact product

    binom(p^d−1,k) = (−1)^k Π_{j=1}^k (1−p^d/j).

All deviations from 1 are divisible by p^δ, and only j divisible by P can contribute at that first precision. The multiples j=P,2P,... up to k give the correction `−p^δ H_floor(k/P)`; products of any two corrections vanish modulo p^(δ+1). The uncorrected sum gives Δ^m. In the corrected sum, `(−1)^k binom(m,k)=1 mod p` by the base-p digit identity. Write k=lP+v. Summing over v contributes

    Σ_{v=0}^{P−1} X^(P−1−v)Y^v = (X−Y)^(P−1) over F_p.

The remaining l sum is exactly F_p(X^P,Y^P). This proves the formula for all p, including p=2 and equal depths.

## Sharpness with both minors fixed

Choose D=C=1, B=z, A=1+z. Thus Δ=D=1 as integers, and the correction modulo p is F_p(1+z,z). This is a polynomial of degree at most p−1 with linear coefficient 1 (the l=1 term; the l=0 term is absent). Hence it is not zero at every F_p residue. Comparing a nonzero correction with z=0 shows the guaranteed modulus cannot be raised, even when both minors are held fixed and units. For p=2, take z=1; the top changes from 1 to 1+2^δ modulo 2^(δ+1). At depths (1,2) this is a difference of 4 modulo 8 and at depths (2,2) a difference of 2 modulo 4.

The original [Project 13 operator realization](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L108) is an input for comparing what is named, not a proof that this integral probe is present there. The result isolates the additional digit a mixed-depth comparison may need; it does not give a cross-prime lift or verify the actual Lean witness's rank.
