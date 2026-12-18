# Exact storage for the first two-coordinate Frobenius corner

In B=K[x,y]/(x^(p²),y^(p²)), with K of characteristic p, require only that x^(p²−p)y^(p²−p) survive in a multiplicative quotient. The minimum dimension is

    (p²−2p+3)(p²−1).

This holds over the prime field itself and therefore over every such K. The values at p=2,3,5,7 are 9,48,432,1824. Relative to the monomial box (p²−p+1)², the saving is exactly (p−2)². In particular the [437-dimensional witness at five](https://github.com/eliottcassidy2000/math/blob/007b1261c8276c0e27fa042c8c974892b5e05d92/research/ramanujan-witt-odd-prime-corner-breaks-box-bound.md) can be improved by five dimensions, and 432 cannot be improved.

## Lower bound, including arbitrary nonhomogeneous quotients

Put L=p² and e=2p−2. The top-coefficient pairing on B is perfect. In any quotient retaining the corner, take a linear functional nonzero on the image of the corner. Pulling it back to B expresses it as the top-coefficient pairing with g, where g has nonzero coefficient at x^(p−1)y^(p−1). The kernel ideal of the quotient is contained in Ann(g). It suffices to bound rank of multiplication by g.

Its lowest homogeneous piece of degree t has multiplication rank no greater than that of g, by the degree filtration. If t<e, a leading monomial x^i y^j of this piece gives (L−i)(L−j) independent monomial multiples in B: take all shifts staying in the box, with distinct surviving leading monomials. This is at least L(L−t) ≥ L(L−e+1), already more than required.

For t=e, replace g by its lowest piece, so now g is homogeneous. The graded quotient R=K[x,y]/((x^L,y^L):g) has a perfect complementary-degree pairing with top degree 2L−2−e, induced from B. Indeed any nonzero g f has a complementary-degree test in B. Thus R is Artinian Gorenstein of codimension two and is a complete intersection, with generator degrees a≤b, a+b=2L−e, and dimension ab. One can see the complete-intersection step from the two-variable minimal resolution: the last Betti number is the socle dimension (top Koszul homology), hence one, and the alternating ranks give two generators for the ideal.

No nonzero annihilator has degree below L−e. At degree L−e, its product with g would be a nonzero constant combination of x^L,y^L. Over an algebraic closure this is a pure Lth power, so g would be a scalar times a pure eth power. Its middle coefficient would vanish: binom(2p−2,p−1)=0 in characteristic p. Consequently a≥L−e+1, so ab≥(L−e+1)(L−1). This proves the lower bound without assuming the quotient homogeneous.

## Upper bound over the prime field

At p=2 the monomial box already attains the formula. At p=3 take G(X)=X^4+X²+X=X(X−1)(X²+X+2). The quadratic is irreducible over F₃, and the four roots are distinct in F₉. Thus G divides X^9−X, and its middle coefficient is 1, giving the same construction as below.

At p≥5, pick a nonzero a₀ in F_(p²) with a₀^p=−a₀. The degree-e polynomial
    G(X)=((X−a₀)^(p−1)−1)((X+a₀)^(p−1)−1)
is defined over F_p. Its roots are the two disjoint sets ±a₀+F_p^×. Therefore G divides X^(p²)−X. Its middle coefficient is −3: the product of the two shifted powers contributes binom(p−1,(p−1)/2)(−a₀²)^((p−1)/2)=a₀^(p−1)=−1, and the two subtractions contribute −1 each. This is nonzero for p≥5.

Homogenizing gives g of degree e dividing x^L y−xy^L. The quotient polynomial is an annihilator of degree L+1−e, attaining the lower bound on a. The complementary generator then has degree L−1. For an alternate F₅ witness, the degree-eight polynomial with coefficients (1,3,1,1,1,1,1,3,1) in increasing order divides X^26−1; its middle coefficient is 1, so its homogenization works with x^26−y^26 as the killed product.

## Beyond the first step

The same lower-bound argument works for K[x,y]/(x^L,y^L), L a power of p, and a corner x^(L−1−s)y^(L−1−s) with 0<2s<L and binom(2s,s)=0 mod p. The optimum over an algebraic closure is (L−2s+1)(L−1). Use a primitive (L+1)st root ζ and take the polynomial with the first 2s consecutive powers of ζ as roots. The middle coefficient is a nonzero unit times the Gaussian binomial at ζ: its product formula has factors 1−ζ^j with all 1≤j≤2s<L+1, so none vanishes. The polynomial divides X^(L+1)−1, giving an annihilator of the required least degree. This argument does not assert sharpness over the prime field at every higher step. For the first-step mark s=p−1, however, the prime-field witnesses above work unchanged for every even cutoff exponent r≥2: F_(p²) is inside F_(p^r), so G still divides X^(p^r)−X. For p=2 use G=XY in homogeneous coordinates and the original monomial box. If instead binom(2s,s) is nonzero, the exact cost is L(L−2s) already over F_p: the least annihilator degree allowed is L−2s and the choice g=(x+y)^(2s) attains it since (x+y)^L=x^L+y^L.

The independent [syzygy proof](https://github.com/eliottcassidy2000/math/blob/779cd0f1f50f55588a6a4d7b43c513cf5b22ee0d/research/witt-two-coordinate-corner-sharp-syzygy-bound.md) and [first-step construction](https://github.com/eliottcassidy2000/math/blob/ee7f6aae742b2fbec04b1f1508d6ef2911f8e3d0/research/ramanujan-witt-two-variable-corner-first-odd-step-exact.md) give alternate arguments for the s=p−1 mark.

The lesson is analogous to the distinction between named states and intrinsic states in the [signed-frieze archive](https://github.com/eliottcassidy2000/math/blob/7fb518380d3fa6385e71b935e97d7408f59408de/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md): keeping one nonzero corner is not the same as prescribing all other reads. Since the corner generates the socle of the subring generated by x^p,y^p, keeping it already keeps that subring injective. No global shtuka or Lean-witness comparison follows from this finite model.
