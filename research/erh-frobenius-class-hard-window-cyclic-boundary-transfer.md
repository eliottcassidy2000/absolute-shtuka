# Transport hard-window boundary regularity to every Frobenius class

This is the nonsplit continuation of the [split boundary-line calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/951d677490e3ab0f8f0093cf195da9a0a2c594cc/research/erh-split-prime-full-boundary-vanishing-endpoint-factor.md). The arithmetic comparison is the classical cyclic reduction of [Lagarias–Odlyzko, §4](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=15). The purpose is to identify precisely which analytic input transfers to the hard-window argument without an Artin holomorphy hypothesis or a quantitative zero-free region.

Let L/ℚ be finite Galois with group G, and let C be a conjugacy class, with density parameter δ=|C|/|G|. If μ_C puts mass 1/p at log p for each unramified prime of class C, then

    sup_{b≥a} |μ_C([a,b]) − δ log(b/a)| = o_{L,C}(1/a).

The first upper endpoint reaching any fixed mass M>0 is exp(M/δ)a+o(1) in log coordinates. The same holds for any nonempty union of conjugacy classes with the sum of their δ's. These are fixed-field statements and strictly weaker than known effective Chebotarev estimates; here only local continuation at each point of the boundary is used.

## Exact projection with its multiplicity

Pick c∈C, H=⟨c⟩ and E=L^H. For an unramified rational prime p with Frobenius g, degree-one primes of E over p are indexed by the fixed cosets xH of g on G/H. At such a coset the relative Frobenius is x^(-1)gx in H, independent of the coset representative because H is abelian.

If g∈C, there are exactly |C_G(c)|/|H| fixed cosets whose relative Frobenius equals the *one named element* c. This is the number |C_G(c)| of conjugators x divided by |H|. If g∉C there are none. In particular the projection does not require the entire intersection C∩H to be one H-class. Put m=|C_G(c)|/|H|. Then, writing s=1+z,

    m Σ_{p:Frob_p∈C} p^(-s)
       = (1/|H|) Σ_{χ∈Ĥ} overline(χ(c)) log L_E(s,χ) + R(s).

To see this, apply character orthogonality to the first powers of the prime ideals of E. All prime-power terms of exponent ≥2 and all prime ideals of absolute residue degree ≥2 can be moved into R, holomorphic on Re s>1/2 away from any local finite Euler-factor branches; the excluded ramified primes give only finite terms holomorphic near the entire line Re s=1. The equality holds initially on Re s>1 with logarithms from the Euler products. The formula retains a named relative class in an abelian chart, rather than treating each fixed coset as a match.

## Boundary input and descent

For the cyclic extension L/E the factors on the right are finite-order Hecke L-functions. The trivial factor is ζ_E; all others are holomorphic on Re s≥1. Their product is ζ_L. Dedekind ζ_L has no zeros on Re s=1 away from its simple pole at 1, by the positive Euler-product trigonometric inequality in the linked note. Consequently every Hecke factor is nonzero there; at 1 cancel the simple pole against that of ζ_E and use the nonzero residue ratio. Thus each logarithm has a local analytic branch along the boundary, except the known logarithm of the pole in the trivial factor. Its coefficient after projection is 1/(m|H|)=1/|C_G(c)|=δ.

The Laplace transform of μ_C−δ 1_[1,∞)(t)dt/t therefore admits local holomorphic continuation along the entire imaginary axis. Positivity of μ_C lets the same bandwidth argument act on this class individually; no signed-character positivity is needed. This yields the uniform little-o bound. Summation gives the union case.

Example: when G=A₅ and c has order 5, |C_G(c)|=|H|=5, so each rational prime of the chosen class has exactly one degree-one witness with relative Frobenius c in E. The other order-five conjugacy class is distinguished by changing the named element in the same cyclic chart. For either class the unit-mass log threshold is e^5 a+o(1); forgetting which class and pooling them changes it to e^(5/2)a+o(1). Neither result implies the sign at the exact threshold or a new explicit estimate for nonabelian L-functions.
