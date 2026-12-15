# The first noncyclic trace bank has an affine-plane wild obstruction

The [cyclic intermediate-norm formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5898061c9f0adf604fa9f3c030e0baf60b841d79/sources/witt-multiple-intermediate-norms-exact-unequal-fibers.md) uses integral CRT splittings of a cyclic normal-basis index set. For a regular *split torsor* whose index group is (Z/p)^2, pairwise agreement of subgroup traces no longer suffices. The incidence computation below is the affine-plane case of the [classical Smith theorem of Chandler, Sin and Xiang](https://arxiv.org/abs/math/0312506); here it gives an explicit inverse test on marked targets and a full finite-depth trace count. The group of a single unramified local field remains cyclic.

Let R be a DVR of mixed characteristic (0,p), q its residue size, pi a uniformizer and e=v_pi(p). On the split regular coefficient module R^(F_p²), take the traces to the fixed rings of all p+1 order-p subgroups, recording each sum over a coset. Equivalently the map A assigns to a point array x the sums y_l on each affine line l. Pairwise compatibility is that the sum across each parallel class equals a common z. These compatible targets form a free lattice C of rank p². Define the backprojection
```
(B y)(P) = sum_(l containing P) y_l - z .
```

**Exact and finite-digit tests.** A compatible target y is attained integrally iff B y is divisible by p. It is then attained by the unique array x=By/p. At precision k it is attained iff the parallel-class totals agree modulo pi^k and By vanishes modulo pi^min(k,e); every attainable target has exactly
```
q^[ p(p-1)/2 * min(k,e) ]
```
preimages modulo pi^k. The Smith profile into C has p(p+1)/2 unit factors and p(p−1)/2 factors p (valuation e). Thus a mod-p obstruction survives every digit even though the rational trace gluing is unique.

**Proof.** For y=A x, each point other than P appears in exactly one line through P, and P in p+1, so B A=p I. Conversely on a fixed line l, summing the backprojection gives p y_l from l itself, then z from each of the p other directions, then subtracts p z. Thus A B=p I on C. Consequently the Smith factors of A are only units or p; B has complementary factors and gives the exact stated finite membership test in their common Smith basis. The rank over the residue field is the dimension of the span of line indicator functions. A parallel class consists of indicators of fibers of a linear form L and spans 1,L,...,L^(p−1) on F_p². For each homogeneous degree j<p, the j+1 powers of j+1 distinct forms X+tY are independent by Vandermonde and the nonvanishing of the binomial coefficients mod p. Therefore the indicators span exactly all polynomial functions of total degree <=p−1, of dimension p(p+1)/2. The compatible lattice is saturated in the target, so that rank is unchanged by regarding A as mapping into C. The formula follows.

**Small witness.** For p=2 assign margin 1 to each of the three lines X=0, Y=0, X+Y=1 and margin 0 to its parallel mate. The common total is 1. At (0,0) the sum of incident margins is 2, so By is odd. No common array exists already mod 2; every two of the three prescribed directions can be attained by placing a unit mass at their intersection. Thus the obstruction is genuinely beyond pairs, even at one residue digit. In the degree-four split model the finite kernel has q^min(k,e) elements for every achievable target.

On a sufficiently deep principal-unit ball of the split algebra, log turns the corresponding multiplicative coset norms into precisely A, giving the same obstruction for the correction fibers. This is a distinction between cyclic and noncyclic quotient geometry, not a noncyclic unramified extension of local fields or an absolute shtuka claim.
