# Exact translation-invariant cactus prices for groups of prime exponent

Let G be a nontrivial finite group of exponent p, where p is prime. In the translation-invariant cactus price model with global distortion bound K, the sharp common/separate ratio is

    M_G(K) = [1 + ((|G|−1)/(p−1)) Σ_(j=1..p−1) K^(j/p)] / |G|.

It therefore depends only on order and exponent **in this family**, even for nonabelian groups. For example this gives the same value for the elementary abelian group of order p³ and the upper-unitriangular 3×3 group over F_p for odd p; the latter can be nonabelian because the two adjacent off-diagonal entries multiply into the top-right entry. Its exponent is p since (I+N)^p=I for N³=0 and odd p.

The model and normalization are those of the [inverse-saturation theorem](https://github.com/eliottcassidy2000/math/blob/e00cd3efaa6efa1b2bcccba48ab723b2e209feaa/research/erdos-project11-all-cyclic-price-optima-inverse-saturation.md) and the [quaternion/dihedral calculations](https://github.com/eliottcassidy2000/math/blob/a5553c038d754b9693c9abf9f34c44a0e4967fa1/research/cauchy-project11-dihedral-quaternion-translation-price-optima.md). We maximize the mean of K^f over saturated normalized directed distances: f(1)=0, f(g)≥0, f(g)+f(g^−1)=1 for g≠1, f(gh)≤f(g)+f(h). Uniform row weights realize this mean as the common cost, and arbitrary row weights cannot beat it because the mean over columns is independent of them.

## Upper bound by disjoint cyclic subgroups

Every nonidentity element generates a subgroup of order p, and any two such distinct subgroups meet only at the identity. Restrict f to each. The [exact cyclic bound](https://github.com/eliottcassidy2000/math/blob/1ae7da55c807a5d8a0f58897a2b90951d6df1269/research/gauss-project11-cactus-balanced-log-optima-all-cyclic-sizes.md) gives total across the nonidentity elements of that group at most Σ_(j=1..p−1) K^(j/p). Sum over the disjoint sets of nonidentity elements to get the claimed upper bound. There is no accounting conflict at the identity, which is counted once.

## Simultaneous attainment by a subgroup flag

A finite group of exponent p is a p-group by Cauchy's theorem. Choose a composition series

    G=G_0 ▹ G_1 ▹ … ▹ G_d={1},   G_i/G_(i+1) ≅ C_p.

Only normality of each next group in its predecessor is needed. Fix an identification of each quotient with Z/p. For g≠1 there is a first nonzero quotient digit j: take the unique i with g ∈ G_i minus G_(i+1), then represent its nonzero quotient class by j ∈ {1,…,p−1}. Set f(g)=j/p. Inversion changes j to p−j, which saturates the inverse inequality.

For products, if the first nonzero levels differ, the earlier level and digit pass unchanged to the product, regardless of which factor is on the left. If the levels agree, the quotient digits add. Unless the sum wraps to exactly zero, its representative is at most the sum of the input digits, yielding subadditivity. If it becomes zero, the sum of the two input f-values is 1, already larger than or equal to every possible product value. This proves all triangle inequalities without requiring G to be abelian.

On each order-p subgroup, raising a generator to a nonzero power keeps its first nonzero level and cycles its digit through 1,…,p−1. Thus this same f attains the cyclic upper bound on **every** subgroup at once. The construction distinguishes the use of an ordered composition flag from assuming an abelian direct-product section. It is a finite price-matrix result, not a statement about integral descent.
