# A depth-independent strict improvement for global cactus price distortion

For the [all-pairs distortion problem](https://github.com/eliottcassidy2000/math/blob/553ce9e455aa4546bbb3aef33a9a095736012185/research/project11-cactus-all-pairs-distortion-cyclic-price-witness.md) on a cactus, let K>1 bound all cross-ratios within each active cycle. The common/separate ratio is at most

    max( (K+3 K^(1/4))/4,
         (K+1)/2 − [K+1−K^(3/4)−K^(1/4)]/440 ).

Both terms are **strictly less** than (K+1)/2, uniformly in the numbers of active levels and cycle edges. In particular merely spreading the cheapest classes among more and more edges cannot approach the previous dimension-free upper bound. This does not determine whether the logarithmic-mean lower bound is sharp.

## High prices form a triangle-free directed graph

Use the [square compression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ea66063a625796bdef9478f98b25b6c53b7c4338/research/nemenyi-project11-cactus-all-pairs-distortion-exact-compression.md): normalize prices T_ij with diagonal 1, and take μ_i as the separate price share of class i. Discarding unnamed columns can only increase the common optimum. Write i→j when T_ij>K^(3/4). There is at most one direction on a pair since T_ij T_ji≤K. There is no directed triangle: the cross-ratio inequality with the middle diagonal gives T_ij T_jk ≤ K T_ik, and T_ik T_ki ≤K, so a directed triangle would require a product greater than K^(9/4) but at most K².

Call an ordered pair missing when there is no high edge in either direction, including a repeated vertex. Let M be the probability of missing for two independent μ-samples. On any pair, T_ij+T_ji≤K+1. On a missing pair the stronger bound is K^(3/4)+K^(1/4): both entries are at most K^(3/4) and their product at most K. Indeed, if the larger is below √K their sum is at most 2√K; otherwise the maximum for a given larger entry x is x+K/x, increasing for x≥√K. Averaging the column costs against μ itself therefore yields

    common/separate ≤ (K+1)/2 − [K+1−K^(3/4)−K^(1/4)] M/2.

This gives the second term if M≥1/220.

## Almost complete high orientation forces a cheap column

If M≤1/220, sample eleven vertices independently from μ. The chance that a missing pair occurs among them is at most 55M≤1/4. On the complementary event the eleven vertices are distinct and form a tournament with no directed triangle. Such a tournament is transitive: any shortest directed cycle would have length three, since a chord shortens a longer cycle. There is then a vertex j whose column has no incoming high edge from the sample and with no missing pair touching j.

For a fixed target j, call an incoming row i bad when i→j is high or the pair is missing. Suppose every j in the support has bad mass greater than 1/4. Conditional on the sampled vertex in any fixed slot, the other ten independently avoid its bad rows with probability at most (3/4)^10. By the union bound, any sampled vertex sees no bad incoming row among the others with probability at most 11(3/4)^10 < 3/4. This contradicts the complementary event of the preceding paragraph. Therefore some column j has bad mass at most 1/4. On a good row the reverse direction j→i is high, forcing T_ij≤K^(1/4) by the product bound. On bad rows use T_ij≤K. This gives the first term.

Strictness of the second term follows from (K^(3/4)−1)(K^(1/4)−1)>0. For the first, set x=K^(1/4); the distance from (K+1)/2 is (x^4−3x+2)/4>0 for x>1. Cactus blocks combine by weighted averaging of their separate costs. This is a graph pricing result, not integral descent.
