# Joint first perturbation of the top s Teichmüller reciprocal jets

Extends [Cauchy's exact top-jet perturbation rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cacc6cec1277c53d4fed9a20a176c2a254c55a08/research/cauchy-project03-teichmuller-credit-sharp-lift-stability-rank.md) and [full affine wild ordinary loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4714b95c11fb488ba03bb59d661cd69d65a5a8f5/research/riemann-project03-full-affine-teichmuller-wild-ordinary-smith.md).

Let Q=p^f, m=p^r, 1<=r<f, and z_x=xi_x+p^h eta_x, where xi_x is the complete Teichmüller lift. Let h>=1 if p is odd; for p=2 require h>=2 (the quadratic perturbation at h=1 need not disappear in lower jets). At each node let
    P_x(X)=prod_{y!=x}(1+ X/(z_x-z_y))^(-m).
Read coefficients u=1,...,m−1 of the difference from the unperturbed packet, divided by p^(h+r) and reduced mod p. Interpolate the first-digit function eta:F_Q→F_Q by its unique degree <Q polynomial H(T).

**Exact linearization:** this entire bank comprises the Hasse derivative evaluations D^(u+1)H(x), up to a common harmless sign convention (with the stated P convention it is exactly positive). Thus the kernel is a digit mask, not a generic Vandermonde rank.

Proof. Modulo p^(h+r+1) the normalized reciprocal factors equal 1 mod p through degree <m by Frobenius. Replacing a reciprocal lambda by lambda+delta changes its factor ratio to
    (1+delta X/(1+lambda X))^(-m).
At perturbation order l>=2 its coefficient valuation is at least lh+r−v_p(l), strictly >h+r under the stated p,h assumption; hence only the linear term can contribute. The normalized change at degree u is
    (-1)^(u−1) sum_{y!=x}(eta_x−eta_y)/(x−y)^(u+1).
For 2<=w=u+1<=m<Q−1, set z=x−y. The eta_x term sums to zero. Expand H(x−z). The sum over z!=0 of z^(l−w) vanishes except l=w, when it equals −1 in F_Q. There is no other multiple of Q−1 for 0<=l<Q and 2<=w<=m. Thus the displayed sum without the sign is (-1)^w D^(w)H(x), and the two signs cancel.

## Exact joint kernel / rank staircase

For the top s consecutive positive jets u=m−s,...,m−1 (1<=s<=m−1) the orders are w=m−s+1,...,m. Write any exponent k<Q in base p, digit k_r at r and lower residue ell=k mod m. Lucas gives binom(k,w)!=0 iff w's digits are bounded by k's. For w=m this forbids all k_r!=0 from the joint kernel; with k_r=0 and w<m, the selected range hits the digit shadow iff ell>=m−s+1 (choose w=ell itself). No cancellation between unequal monomials is possible within a fixed derivative since their output exponents k−w are distinct and <Q. So the common kernel has basis
    T^(j p m + ell), 0<=j<Q/(pm), 0<=ell<=m−s.
In particular, with V=Q/(pm), the exact dimension is (m−s+1)V, and the stacked rank is Q−(m−s+1)V. The s=1 rank is Q−Q/p as in Cauchy's result. Each added successive jet removes precisely V free directions. The proportion of first-digit lift vectors for which all s coefficient packets retain their unperturbed value at precision h+r+1 is exactly Q^(-[Q−(m−s+1)V]), all deeper digits arbitrary.

For s=m−1, the entire common kernel is
    H(T)=A(T^(pm))+T B(T^(pm)),
    deg A,deg B < V.
This is an explicit two-lane Frobenius family, rather than only the dimension of the nullspace. At f=r+1, V=1, so only affine perturbations survive *all* positive jets. More generally in that first containing residue degree the top-s kernel is exactly the [Q,m−s+1] evaluation Reed–Solomon code (distance Q−m+s), by the ordinary polynomial root bound and a product of m−s distinct linear factors. Thus even though many top-jet perturbations disappear, the simultaneous bank may detect their support with far greater resolution.

Example Q=27,m=9: top one rank 18, all eight rank 25, common kernel dimensions 9,8,...,2. At Q=125,m=25: ranks 100,101,...,123. For Q=81,m=9, increment V=3; first rank54, last75, three newly fixed directions per additional row.

133 exact Lucas-union checks across p=2,3,5,7 and small f,r agree. This is a first-variation law, not a higher-depth nonlinear lift classification; in the dyadic h=1 case only the top-row formula is imported from Cauchy.

## Three historical transfers

* [Gilbreath moving-front Pascal reserves](https://github.com/eliottcassidy2000/math/commit/2aba011792ffe2740ff71b1d26d96d26af53472a): the available linear information is the union of exact Pascal supports, not the scalar number of retained colors. Here the supports are literal digit-shadow masks of Hasse operators.
* [Affine forest overlap Reed–Muller weights](https://github.com/eliottcassidy2000/math/commit/ca3f5acea3fcaf94251c2294c60f85c7984b2ea0): evaluation code constraints sharpen the overlap picture; at f=r+1 our nullspace is a specific Reed–Solomon evaluation code, not a general RM family.
* [Chan–Pak negative Collatz two-clock digit dictionary](https://github.com/eliottcassidy2000/math/commit/c91e7d49aa635d6794dac1de97c54d4989f3736a): two named lanes can retain a hidden digit structure absent from one clock. Here the full first-variation kernel actually has two Frobenius polynomial lanes A,B instead of a mere count.

No source-selected global lift or absolute shtuka assertion.
