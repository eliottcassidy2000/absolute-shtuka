# Project03 conditional small-root rank: fixing the dominant successor is a genuine constraint

The [exact start-dependent small-root rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8af0f265f51edc564ed3e436925ea37a012873a9/research/nemenyi-project03-apex-multistart-small-root-carry-exact-rank.md) describes the carry span if the dominant root response is not fixed. We now compute the **conditional** carry space after fixing the entire dominant successor, with all plateau parities retained. In particular two starts, regardless of their spacing, can provide only half the residual small-root digits at fixed dominant successor. A third start may double that freedom without raising the marginal small-root rank. This explains why extra physical starts can matter despite equal marginal ranks. This is linear span, not an edit-cost or global-density theorem.

Use prior notation: eta,lambda are the normalized roots of valuations 1,0, and mu=t eta, rho=t lambda have valuations 2,1. Let I be the start set, s=max I, prefix p, total w, T=w-p, B=2p-2-s, N=max(0,w-B). Assume i<=p-7 for all stable plateaus. After fixing their base parities, the difference variables for each start are arbitrary binary coefficient lists of length T in the successive H basis. Write P_i for their polynomial of degree <T and d=s-i. After factoring the common scalar for each root, the two component outputs are exactly

    large: sum_i lambda^d P_i(rho) mod t^T,
    small: sum_i eta^d P_i(mu) mod t^N.

Since rho=t+O(t²), it is a parameter of F2[[t]]. Define the injective substitution chi by chi(rho)=mu, so chi multiplies valuations by two and sends F2[[t]] onto F2[[mu]]. Let Lambda=chi(lambda); Lambda is a unit in that latter ring.

Fix the entire large output Y. Solving for the reference P_s in the rho coordinate and applying chi is legitimate: the lost terms of degree >=T have small valuation >=2T>N. The exact attainable small-output set at fixed Y is therefore the affine coset

    chi(Y) + sum_(d=s-i>0) f_d F2[[mu]] mod t^N,
    f_d=eta^d+Lambda^d.

Every point of this affine module is realized by linear combinations of the physical plateau differences, since the reference coefficient list can absorb the required large component and the finite truncation permits a unique polynomial representative of length T. No bound on the number of selected arcs is assumed.

## Exact two-start result and the general conditional rank

Each f_d is a unit (eta has positive valuation). For exactly two distinct starts the conditional module is f_d F2[[mu]], dimension ceil(N/2), regardless of their separation. The corresponding marginal rank may be N.

For more than two starts, choose any fixed d0>0 from the set, divide the conditional module by f_d0 (a unit, so rank unchanged), and write
    g_d=f_d/f_d0.
The module contains F2[[mu]]. Under the ramified involution sigma(t)=t+t²+O(t³) fixing mu, every g_d=a(mu)+t c(mu), and its odd channel starts at v(g_d+sigma(g_d))-1. Therefore the rank is exactly

    ceil(N/2)+max(0,ceil((N-h*)/2)),
    h*=min_(d != d0) [v(f_d sigma(f_d0)+f_d0 sigma(f_d))-1].

Zero determinants have infinite valuation. This is an explicit scalar power-series determinant test, rather than computing all menu vectors. It is independent of the choice of reference d0 because it computes the same conditional module.

In the especially useful case of different delayed trace valuations
    h_d=d+2^v2(d)-1, h_e=e+2^v2(e)-1,
the two-generator conditional module has odd threshold min(h_d,h_e). Indeed the determinant equals
    eta^d sigma(eta)^e+eta^e sigma(eta)^d
    +Lambda^d (eta^e+sigma(eta)^e)
    +Lambda^e (eta^d+sigma(eta)^d).
The first pair has valuation d+e+2^v2(d-e), strictly greater than min(d+2^v2(d),e+2^v2(e)); the latter two have precisely their individual distinct trace valuations by the earlier involution argument. Thus no minimal-term cancellation is possible. If the h values coincide, the exact determinant test is necessary; merely counting marginal ranks is insufficient.

## Numerical consequence at the new 22+26 successor bank

For p=22,w=48, the exact ranks (unconditional small-root rank, conditional on dominant full successor) are
    I={1,2}:   N=8   (8,4)
    I={0,1,2}: N=8   (8,8)
    I={0,2,3}: N=9   (9,9)
    I={0,4}:   N=10  (7,5)
    I={0,2,4}: N=10  (9,9).

Thus the extra start 0 in the first comparison may create four conditional dimensions even though the eight-bit marginal carry space remains unchanged. This is a stricter linear explanation than attributing the edit-cost change entirely to redundant generators. Whether a given conditional vector fits the physical edit cap still requires the run-count decoder or literal menu search.

1,524 exact comparisons over p=18,22,23; w=32,40,48,53; all nonempty subsets of starts 0..6. The direct joint Gaussian rank of (large,small) columns minus the rank T of the large projection agrees with the affine module rank in every case. The check constructs eta bitwise as a Hensel root, converts lambda to its rho-coordinate series, applies chi by replacing rho powers by mu powers, and compares actual truncated polynomial products.

## Three archive connections

- [Sharp 144-point Artin local permutation gluing alias](https://github.com/eliottcassidy2000/math/blob/4ebc3fda818ebfdfdf8fbcc23b2f7eb3773a9878/research/artin_integral_all_prime_permutation_gluing_sharp_144_20261214.md): all marginal charts can agree while the joint comparison changes. Conditioning on the actual full dominant successor exposes precisely such a lost mark.
- [Project11 Singer hidden line and false descent](https://github.com/eliottcassidy2000/math/blob/2e4d45264fc0a560d9193037fea475ba87826933/research/project11_singer_one_hidden_line_false_descent_dichotomy.md): projection can create a misleading apparent core. Here a full marginal small-root rank need not survive fixing the other output.
- [Project-zeros scalar target p-ordering](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md): the exact power-series determinant reads a hidden jet. Our unit-divided two-generator determinant similarly distinguishes equal leading grades from an actual conditional direction.

The established characteristic and CRT lift remain unchanged. No new density bound or global shtuka existence claim is made.
