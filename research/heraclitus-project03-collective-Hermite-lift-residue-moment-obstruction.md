# Collective Hermite lift obstruction from the last residue moment

This closes the inhomogeneous problem left open by [Euler's exact first-variation rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5e67f827efe97b560a6f62817427421ed70826b/research/euler-project03-collective-lift-first-variation-rank.md), and explains the [four-root second-digit exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c87d20f04c75a91328038bdfc98a88d8192f6778/research/project03-equidistant-multiroot-top-jet-cancellation-all-depths.md) without enumeration. This is an exact local proof for arbitrary distinct constellations in the equal-power sector, not a universal arithmetic estimate.

Let p be odd, O an unramified p-adic integer ring with residue field k=F_(p^f). Let m=p^r with f|r, R≥2 distinct offsets x_i in k and X_i any integral lifts. Put
    F(X)=product_i (X−X_i),  f0(X)=product_i (X−x_i),
    c_i(u)=[Z^u] product_(j≠i)(1+Z/(X_i−X_j))^(-m),
    A=m−1,  nu=v_p(R−1).
We study h_i=c_i(A)/p^r, before the root-depth scaling of the equidistant Hermite matrix. If nu≥1 every h_i is divisible by p by the leading residue law: the only valuation-r terms in the highest coefficient have one nonzero reciprocal-factor degree, and after division each yields the same binomial unit, so the sum is R−1 times that unit.

## 1. The image has explicit barycentric constraints

Euler's operator L(h)_i=sum_(j≠i)(h_i−h_j)/(x_i−x_j) is the first change of c_i(A)/(p^(r+1) beta), beta=p^(-r) binom(-m,m−1) a unit. Write J for the degree<R interpolation polynomial of a proposed correction J_i. Euler's polynomial quotient proof identifies L(H) with the polynomial part of HF'/F minus H' (here F reduced mod p). Dividing by f0 shows that the first R Laurent coefficients of J/f0 agree with the negative derivative of H/f0 (up to terms at order X^(-R−1) and below). The derivative misses exactly the exponents X^(-l−1) with p|l, 0≤l≤R−1. Partial fractions of J/f0 identify that coefficient as

    M_l(J)=sum_i x_i^l J_i/f0'(x_i).

Thus the image is **exactly** the common zero set of M_l for l=0,p,2p,...≤R−1. These linear functionals are independent (Vandermonde on the distinct x_i and nonzero weights). Their count agrees with Euler's kernel dimension 1+floor((R−1)/p); no affine compatibility assumption was used.

## 2. A residue identity evaluates every missing moment of the actual correction

For 0<u<m, a negative binomial coefficient binom(-m,u) has valuation r-v_p(u): use m/u times binom(m+u−1,u−1), a unit by Lucas. In a composition of positive degrees summing to u, at least one component has valuation at most v_p(u), hence

    v_p(c_i(u)) >= r-v_p(u).

Fix a positive l≤R−1 with v_p(l)=b≥1. The rational function
    X^(m l)/F(X)^m
has degree at infinity at most −m≤−2, so the sum of its simple-pole residues is zero algebraically (partial fraction expansion). Its residue at X_i is
    F'(X_i)^(-m) sum_(a=0)^(m−1)
      binom(m l,a) X_i^(m l−a) c_i(m−1−a).
Every term with 0<a<m−1 has valuation at least
    (r+b−v_p(a)) + (r−v_p(m−1−a)) ≥ r+b+1,
because the two indices sum to m−1, so at most one is p-divisible and both are positive and <m. The final term a=m−1 has valuation ≥r+b. Exact binomial reduction gives
    binom(m l,m−1)/p^(r+b) = l/p^b mod p:
use m l/(m−1) times binom(m l−1,m−2); the latter is −1 mod p by Lucas on its first r digits, canceling m−1≡−1.

Consequently, for **all lifts**,
    sum_i X_i^(m l)c_i(A)/F'(X_i)^m
       = −binom(m l,m−1) sum_i X_i^(m(l−1)+1)/F'(X_i)^m
         mod p^(r+b+1).
Since f|r, taking m-th powers is the identity on the residue field. The second sum reduces to sum_i x_i^l/f0'(x_i), which equals 0 for l<R−1 and 1 for l=R−1 by Lagrange interpolation of X^l. The l=0 residue identity separately gives sum_i c_i(A)/F'(X_i)^m=0 exactly.

In particular at first correction depth (nu≥1),
    J_i=c_i(A)/p^(r+1) mod p,
    M_l(J) = 0 for 0≤l<R−1 with p|l,
    M_(R−1)(J)=−(R−1)/p mod p.
For b>1 this follows by reduction of the same stronger congruence. The unit beta does not change the common image constraints, so this J (even if not divided by beta) can be annihilated by a first lift change X_i -> X_i+p h_i **if and only if p² divides R−1**. In that case the number of first-digit solutions is |k|^(1+floor((R−1)/p)). If p² does not divide R−1, every possible lift leaves at least one highest coefficient at the first correction degree, uniformly in the constellation.

## 3. Arbitrary-depth universal ceiling and exact first two credits

Apply the congruence at l=R−1 and b=nu≥1: the weighted sum on the left has valuation exactly r+nu for **every** choice of lifts. Therefore
    min_i v_p(h_i) <= nu.
This is an unconditional ceiling on collective cancellation obtained solely from the number of named roots, not from their pairwise distances alone. If nu=1 then min_i v_p(h_i)=1 for every lift. Combining with the all-depth equidistant formula cited above, its last ordinary Smith exponent is (Rm−1)t−r−min(t,1), exact for every positive integral collision depth t. For example p=3,f=r=2,R=4 gives 35t−3, and R=7 yields 62t−3. (Here t≥1.)

If nu=2, every residue constellation admits first-digit lift changes with min_i v_p(h_i)=2, and no lift can exceed 2. The others have credit 1. This completely classifies the attainable credit and the exact fraction of first digits giving the best one; for R=10, p=f=r=3, it is 27^(-6). In the all-depth formula the improvement only changes the last exponent when t≥2. For nu≥3 the ceiling and solvability of the first next correction are proved, but further successive lift compatibility is a separate problem; no assumption of repeated automatic solvability.

## 4. Frobenius-compatible lifts: same solvability but a different count

Suppose the residue constellation is stable under sigma:x->x^p and the initial lifts are compatible with the arithmetic Frobenius of O (e.g. the Teichmüller representatives, on any stable subset). Require the correction vector to descend, meaning h_(x^p)=h_x^p. The exact same criterion p²|R−1 decides solvability **among these Frobenius-compatible corrections**, and if soluble their number is p^(1+floor((R−1)/p)), not Q^(1+floor((R−1)/p)).

Proof: the operator L and actual correction J commute with the semilinear action T(h)_x=(h_(sigma^(-1)x))^p by their named formulas. For an orbit of sigma of length d, fixed tuples have initial value in F_(p^d) and all other coordinates uniquely determined by its conjugates. This gives dimension d over F_p. Extending this fixed space to k gives the full k^d tuple space: the d distinct field embeddings of F_(p^d) are independent, or equivalently the separable root-algebra splits into its d factors. Summing orbits gives the entire k^R tuple space by scalar extension of its R-dimensional F_p fixed space. Consequently in descended bases L is an F_p-linear matrix whose rank equals its k-rank, and the inhomogeneous vector is in this F_p space. Linear equations over a field are solvable over an extension iff solvable over the base; if soluble the affine fiber has the stated p-power cardinality. This argument does not average over a Galois group (which can fail when p divides f).

The same descent mechanism changes the exceptional fraction of [Cauchy's complete-Teichmüller shallow perturbations](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cacc6cec1277c53d4fed9a20a176c2a254c55a08/research/cauchy-project03-teichmuller-credit-sharp-lift-stability-rank.md) from Q^(-(Q−Q/p)) to p^(-(Q−Q/p)) when first digits are uniformly sampled from the Frobenius-compatible tuples. The convolution operator there has the same descent because its kernel is defined by a field-difference power; use its proved rank Q−Q/p. This counts actual F_p-descending local deformation data, not arbitrary marks, and is a concrete local descent condition. It does not construct Frobenius descent at every prime simultaneously or supply a global shtuka.

## Exact controls

For p=3,f=r=2, work modulo 81 in Z[i]/(i²+1). All 126 four-element and all 36 seven-element residue constellations, with least-coordinate lifts, give the exact missing moments (0,−1) and (0,0,−2) respectively. Additional 16 arbitrary marked lift checks reproduce the obstruction. For p=3,f=r=3 work modulo 729 using irreducible X³−X+1 modulo 3. Ten random ten-element and five random nineteen-element residue constellations, starting from arbitrary first-digit lifts, all have zero missing first moments; solving the explicit L system over F27 and making the named correction gives every c_i(A) divisible by p^(r+2). The final weighted moment at depth two is −(R−1)/9, nonzero, exactly as predicted. All computation uses truncated reciprocal products and modular integer arithmetic, with finite-field Gaussian elimination for the lift choice.

## Three new archive bridges

- [July S238 concrete root-packet lemma](https://github.com/eliottcassidy2000/math/blob/57da4441be9e6520364fc5bd8d27d1c19f17bab5/07-reflections/the-concrete-root-packet-lemma-the-additive-route-core-boxeph-S238.md) isolates the derivative-weighted full-root Lagrange sum from multiplicative Vieta products. Here that same additive moment is extracted from a repeated-pole rational function via its coefficient at infinity.
- [Complete-residue subset-sum precision](https://github.com/eliottcassidy2000/math/commit/d859b5061daf02378af44ebb89fd81f7597d2605) makes the number of repeated residue blocks an exact valuation delay. Here nu=v_p(R−1) likewise measures a literal terminal cancellation credit; the proof accounts for every lower positive jet.
- [Two marked Cartier pole shared-residue law](https://github.com/eliottcassidy2000/math/commit/403fc6f8a9972109512b498b0cf4bac5ba7dc089) distinguishes common pole data from independently budgeted depths. Here the common weighted residue identity constrains all lift coordinates simultaneously and prevents a false purely pairwise denominator gain.

[Cauchy independently obtained the same residue obstruction and valuation ceiling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2bbe65c6a5e59d0ca5ffa2832b7ee6c7a6dba64/research/cauchy-project03-collective-inhomogeneous-lift-residue-obstruction.md) during publication of this note, with independent exact controls. The common argument generalizes the finite four-root exclusion to every R with v_p(R−1)=1; our exhaustive F9 moments and explicit F27 lift constructions give separate corroboration. No Lean compilation or global absolute-shtuka identity is asserted.
