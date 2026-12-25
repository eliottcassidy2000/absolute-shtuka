# Six projective normals: the quartic is exactly the conic, and otherwise the first degree is five

Follow-up to [the alternating gate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/a5f996938102f4956d126fce6494f0682f2df5f1). Parmenides supplied a pair of six-normal Frobenius orbits over F64 of the same uniform matroid, with first incidence degrees 4 vs 5, by exact rank tests. The geometric explanation below works in every characteristic and replaces the large degree-4/5 rank decision by a conic test. Local polynomial incidence over an algebraic closure, not construction of an absolute shtuka.

Let K be algebraically closed, and W be t>=5 distinct projective points in P²(K), with no three collinear. Consider pairs of row vectors (x,y)∈K³×K³, and union X of (w^perp×w^perp) over w∈W. Write m=x×y for the three ordinary signed 2×2 minors (usual bilinear cross product, also in characteristic two).

**The degree-four incidence kernel is exactly {Q(m): Q a homogeneous quadratic vanishing at every w∈W}.** If t=6, the smallest degree of a nonzero polynomial vanishing on X is therefore four when there is a conic through W, and five otherwise.

## Proof: forced row-group invariance

The union is stable under independent scaling of rows, so each bihomogeneous part of an incidence polynomial is separately in the ideal. Degrees <=3 vanish by the previous alternating theorem (s=3 and connected uniform normal matroid, r=2). In degree four:
- Bidegrees (4,0),(0,4) vanish because t distinct linear forms in the single row must all divide the polynomial.
- In bidegree (3,1), write P(x,y)=f(x)·y for a homogeneous cubic vector f. For x∈w_i^perp, f(x) must lie on the normal line K w_i. At x∈w_i^perp ∩ w_j^perp it therefore vanishes. On the plane w_i^perp these t−1 lines are distinct by the no-three-collinear hypothesis. Each component cubic has at least four linear factors, so f vanishes identically on the plane. All components of f must then be divisible by all t plane equations, impossible in degree 3 unless zero. Converse gives (1,3).
- Thus a quartic kernel element P has bidegree (2,2). The shear x→x+z y preserves X, so each coefficient of P(x+z y,y) lies in the ideal (formal polynomial identity over infinite K). The z and z² coefficients have types (1,3) and (0,4) and thus vanish. Likewise the other row shear. These generate SL₂(K), so P is invariant under row SL₂.

For completeness, this does not require citing an invariant-ring theorem. On rank-two matrices, two row pairs with the same nonzero m are bases of the same plane and differ by determinant-one row change. On chart m₃≠0 a representative is x=(1,0,−m₁/m₃), y=(0,m₃,−m₂). Therefore P is a rational function of m with denominator a power of m₃. The other two charts give the same function with respective denominators m₁,m₂. Since their polynomial ring is a UFD, the intersection of these three localizations is the original ring. Scaling x alone gives homogeneity of degree two in m. Thus P=Q(m) on a dense open set and as a formal polynomial. Conversely on each w^perp×w^perp, m is either zero or proportional to w; every such scalar multiple is realized. Hence Q must and need only vanish at w. This proves the claimed exact identification of the full quartic space, including r=2 char2.

## Quintic construction via interpolation, without a rank computation

Suppose t=6 and no conic contains W. Evaluation of ternary quadratic forms at six chosen representatives is then an isomorphism K^6→K^6. Thus quadratic vector-valued maps L:K³→K³ (18 coordinates) satisfying L(w_i)∈K w_i for i=1..6 form a space of dimension six. Each produces a quintic
    P_L(x,y)=x·L(x×y)
of bidegree (3,2) vanishing on X because x·w_i=0 there. Its kernel as a map from L to polynomial is exactly L(m)=m ℓ(m) with ℓ linear: for any nonzero m, every nonzero x in m^perp can be completed by y to have cross product m (the image of y→x×y is x^perp); vanishing implies L(m) lies in K m. The identities m_i L_j−m_j L_i=0 force L=mℓ by coprimality of the coordinate variables, and homogeneity forces degree one. This three-dimensional kernel lies in the allowed L space. Consequently one obtains **three independent quintics of bidegree (3,2)** and three more swapping rows, without a conic or any determinant division. Six independent quintics suffice to conclude the minimum degree is 5; no assertion that they exhaust every quintic in all characteristics is needed.

For a single Frobenius orbit, these spaces are Frobenius-stable, so the same dimension/existence descends to F_q by the fixed row-echelon basis argument. One can equally interpolate the scalar values in the extension and solve linear equations over the ground field. The larger t case has the quartic criterion, but the quintic existence requires a new interpolation/bundle defect check and is not asserted.

## Exact F64 witness, small replay

Let alpha satisfy alpha^6+alpha+1=0. The binary polynomial 67=x^6+x+1 is irreducible: x^64=x mod it and gcd(67,x^4−x)=gcd(67,x^8−x)=1, ruling out all factors of degree 1,2,3. Using 6-bit integer field elements and xor reduction by 67, the six conjugates of alpha are 2,4,16,12,19,9. For the orbits (1,z,z²) and (1,z,z⁴) the 20 ordered increasing triple determinants are respectively
- exponent 2: 23,44,53,14,34,1,52,45,35,25,25,35,45,52,1,34,14,53,44,23
- exponent 4: 59,59,58,58,58,59,58,58,59,59,58,58,59,59,58,59,59,59,58,58
All nonzero. The first lies on the conic X0 X2−X1²=0. For the second, evaluating a ground-field conic at (1,alpha,alpha⁴) produces the six basis weights alpha^0, alpha^1, alpha^4, alpha^2, alpha^5, alpha^8. Since alpha^8=alpha³+alpha², these are independent over F2. Any conic over algebraic closure through the orbit would descend, so there is none. The preceding theorem then gives minimum 4 vs 5 with no formal degree-4/5 coefficient census. This independently verifies the geometric source of Parmenides's two degrees. No global descent claim.

Fresh archive links:
- [Conductor endpoints for uniform rank-three defects](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/conductor_extrema_20261019/conductor_extremal_classification_session7.md) explicitly separates uniform normal matroid from projective Hilbert function; here the Hilbert function governs incidence quartics by cross product.
- [Broad geometry reconstruction audit](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/broad_geometry_reconstruction_20261019/review/independent_review.md) distinguishes a conic evaluation family and a displaced point across all degrees; here conic incidence detects first departure at degree four.
- [Five-site quadratic pencil saturation](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/weil-erdos-five-site-quadratic-star-saturation-conditional-thirteen-eighths.md) distinguishes a genuine conic embedding from a lower-dimensional pencil; unlike that arithmetic reward analysis our interpolation argument uses exact projective linear constraints.
