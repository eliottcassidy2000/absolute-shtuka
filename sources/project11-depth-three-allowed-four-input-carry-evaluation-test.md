# A four-input carry test inside an allowed Project 11 first stage

The [Boolean carry note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3487d3aea98ebc3f03a379912c453063c1cf5231/sources/witt-carry-sharp-multi-input-interaction-order.md) sees four-way interaction at p=2. But the rational prime-selection statement requires p>k and its source budget allows n≤k, so p=2 is not an allowed depth-three example. A weighted linear relation moves the same test into an allowed prime without making its ordinary polynomial degree large.

## Literal fixture at p=7

Set n=3 and k=5, with four Boolean inputs x_i and a fifth coordinate z. Use
```
rho = 7x₁+7x₂+7x₃+28x₄−z,
z = 7x₁+7x₂+7x₃+28x₄
```
at each Boolean face. In W_3(F_7)=Z/343, the relation evaluates exactly to zero on every face. Let G be coordinate number 2 (zero based) of the Witt relation. It is itself a relation-space generator: the relation-input monomial selecting that coordinate has source weight 7^(2+1−3)=1. It has output weight at most 1, since weighted homogeneity for a linear Witt map makes the unnormalized weight of coordinate 2 at most 7². With all τ_i=1/4, it passes the second cut at γ=1/4. The constant multiplier 1 shows membership in every factor branch, regardless of which factor is chosen.

To check a full admissible rational input, use one factor u=7^B with exponent g=5, Q=1, M=1 and J=8B log 7. Take B sufficiently large for the supplied J₀ and for the displayed fixed input heights. The factor has height J/8 and g log u/J=5/8≥1/4+1/5. Coprimality is vacuous for one factor; 7>5 and 7 does not divide M. At the marked prime 7 the factor reduces to zero. Hence the entire first fresh cut vanishes at the true marked point, since its outputs are sums of relation terms times multipliers. This verifies the marked-prime conclusion for this fixture directly, rather than appealing to the theorem to select our prime.

Now deliberately erase **only the last z digit**, replacing z by z modulo 49 while keeping every other input digit and the same polynomial G. On every proper Boolean face the weighted sum is below 49 and nothing changes. At the full face z=49, the altered relation equals 49, whose last Witt coordinate is 1. Thus the exact evaluation row gives zero on all 16 faces, while this truncated read has full four-variable mixed difference 1. Freezing the comparison degree or rescaling by a unit cannot make that nonzero scalar disappear. This is a failure of an explicitly modified read, not a failure of the Lean source, whose true evaluation uses the intact point.

The construction generalizes: for p>k≥max(n,m+1), n≥3, m≥4, choose positive b_i with sum p and put z=p^(n−2) sum b_i x_i. The top digit after erasing z modulo p^(n−1) is exactly the m-input AND, while the full relation is zero. One can use one constant factor p^B with exponent k and B large as above. Numerically checked all Boolean faces on admissible samples p in {7,11,13,17,19}, m in {4,5,6} with m+1<p, and n in {3,4,5}. The four-variable comparison changes the rank on this *single named relation line* from zero to one; it does not compute the generator count of the complete factor-annihilator sum. It is consistent with the [finite exact evaluation-row lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12b83feb1f8d1b282a78319d84fc246604c625c9/sources/project11-marked-evaluation-row-finite-window-lift.md), which retains the full row rather than this modified one.

The [rational source statement and null filtration](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L117-L151) and the [weighted monomial convention](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/WittCoordinates.lean#L49-L72) specify the relevant bounds.

## Archive crosswalk
- [Odd-cycle flip coefficients](https://github.com/eliottcassidy2000/math/blob/04e35c36132e078e2196fe3d1bb5066cd7d3d272/05-knowledge/results/h_polynomial_ocf_bridge_s28.out): full multilinear responses distinguish structure that normalizing the single flips need not identify.
- [Clique homology](https://github.com/eliottcassidy2000/math/blob/a817d49aa412b1a3c4c45d64197d72a5a851bf0e/05-knowledge/results/clique_topology_s241.out): the verified small example distinguishes the lower face census from actual boundary ranks. Here all proper faces are zero but the full mixed difference survives.
- [Literal norm readers](https://github.com/eliottcassidy2000/math/blob/bb7447ac8aed5c79fc90b838fcd3dc894b902831/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/NORM_READERS.md): different pointed quotients turn the same slots into different norm polynomials. Here the named Witt coordinate, not just the sum of local degrees, fixes the observer.
