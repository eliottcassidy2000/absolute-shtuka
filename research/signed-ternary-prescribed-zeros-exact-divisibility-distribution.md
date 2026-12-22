# Exact residue-tree law of a maximal signed ternary zero set

Gauss and Euler independently obtained the normalized unit factor alongside [this recurrence replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ace3567064ff73068eccb2d9d1e73628c8668d1/research/signed-ternary-prescribed-zero-unit-factor-and-confluent-smith.md). For a maximal zero prescription it gives v_3(u(x))=s+sum_i mu_i v_3(x-z_i), with distinct sites z_i and multiplicities mu_i. The following computes the full distribution, not only pointwise tests. It also applies to Fermat's trace-unit chart if the extra analytic zero is included, since it has the same unit-product form.

For a multiset S, let D_S(Y) be the probability generating function of the valuation sum for Haar-uniform x in Z_3, excluding s. Split the sites by first digit a mod 3; S_a is the submultiset with that digit removed. Then
    D_S(Y)= (1/3) sum_(a=0)^2 Y^(|S_a|) D_(S_a)(Y).
The empty rule is D=1; mu copies of a single root give (2/3)/(1-Y^mu/3). The finite tree down to separated distinct sites therefore gives a rational generating function. Multiplying by Y^s restores the scalar shift.

The minimum d(S) obeys the recursion min_a (|S_a|+d(S_a)); singleton support d=0. It is realized on an open residue class and thus at nonnegative integers. Consequently the ternary exponent of the fixed divisor of the integer sequence is s+d(S). Taking a sparsest child repeatedly proves d(S)<=v_3(|S|!), sharp for S={0,...,|S|-1} by the binomial polynomial.

Write h_i=max_(j!=i) v_3(z_i-z_j), with -1 for a sole site, and C_i=sum_(j!=i)mu_j v_3(z_i-z_j). For sufficiently large integer L the disjoint balls v_3(x-z_i)>h_i contain all contributing points, and
    Prob(v_3(u(x))>=L)=sum_i 3^(-ceil((L-s-C_i)/mu_i)).
Take L high enough that each displayed ceiling exceeds h_i and L>s+sum_i mu_i h_i if there are at least two sites. Inside the i-th ball the other factors have fixed price C_i, proving the formula. Simple sites give an exactly geometric far tail.

The mean is s+(sum_i mu_i)/2. For distinct a,b and h=v_3(a-b), Cov(v_3(x-a),v_3(x-b))=3/4-3^(-h); at identical sites variance is 3/4. Base h=0 has disjoint positive parts and covariance -1/4. At h>=1, condition on the shared first digit to get Cov_h=Cov_(h-1)/3+1/2. Thus the full variance is 3/4(sum_i mu_i)^2 - 2 sum_(i<j) mu_i mu_j 3^(-v_3(z_i-z_j)). Pairwise shared depths give the variance; the full distribution uses the tree recursion above.

On the literal centered degree-54 example with zeros {0,...,51,60} and s=-20, the minimum unshifted valuation is 23 at 52, so the ternary fixed-divisor part is 27. Exactly 1459 of the 19683 residues mod 3^9 give valuation >=10. Both enumeration and the disjoint-ball count give 1459; the previous note also checks 514 actual sequence entries against their zero products.

## Archive dictionary
- [August boundary cone overlap](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/constant-j-boundary-cone-overlap-passport-codex-20260803.md): isolate local cells before computing a union; the first differing ternary digit makes the branches disjoint.
- [August tournament tie-depth and confluent response](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/planar-jc-tournament-plucker-tie-depth-and-confluent-response-codex-20260823.md): repeated labels retain different data than separated ones; multiplicity changes the geometric step.
- [S326 Kikuchi depth ladder](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-kikuchi-ladder-and-depth-as-the-resource-opus-S326.md): distinguish the information retained at different levels. Here pairwise depth gives the variance, whereas the marked tree gives the full law.

These are arithmetic laws of the already constructed local sections, not a general Skolem decision or a global shtuka proof.
