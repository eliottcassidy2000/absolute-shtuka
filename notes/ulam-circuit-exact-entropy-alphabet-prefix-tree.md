# Exact finite entropy and alphabet menu for a crossed circuit

The [coset-box equality theorem](https://github.com/eliottcassidy2000/math/blob/910cb6d618d6d4d8ae57431b1ee8ff3c780da644/research/ulam-common-prefix-circuit-finite-equality-and-one-bit_20261215.md) says when a common report reaches the rank-r circuit's line of slope (r+1)/r. The [two-replica XOR example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c556bd45e3f8dd69f3c290bfa1e42d7b76477c57/sources/ulam-xor-common-prefix-finite-nonlinear-equality.md) shows why a three-bit entropy budget is different from eight symbols. The exact finite menu of both resources is a bounded-depth prefix tree. This extends the [local reads dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md): charge each additional observation only on the input fraction reaching that node.

Let the r independent marks be uniform in G=F_q^n, with their sum as the final mark. Write q=p^f, D=fn, P=p^r. Entropy in this note is in p-symbols (divide by f for q-symbols). A report saturating the circuit bound is deterministic with each fiber a box of r cosets of the same additive subgroup. Different fibers can use different subgroups.

## Joint resource theorem

All possible pairs (H,K) of entropy and number of used symbols of a saturating report are exactly

    H = r sum_(0≤j<D) a_j/P^j,
    K = 1+(P−1) sum_(0≤j<D) a_j,

where a_0∈{0,1}, and 0≤a_(j+1)≤P a_j are integers. Here a_j is the number of expanded nodes at depth j. In the trivial depth-zero case only (0,1) is available. In particular K≡1 mod (P−1), with no assumption that the fibers originally have nested directions.

**Proof.** If the subgroup for a report cell has additive codimension j, the cell has probability P^(−j), with j≤D. The counts of these cell sizes satisfy the P-ary Kraft equality. Construct a full P-ary tree with those leaf depths: at each successive depth designate the prescribed number of leaves; the number available is never smaller by the partial Kraft inequality; equality leaves no excess nodes at the final depth. Conversely such a tree gives a circuit report by fixing a common F_p basis and, at each expanded node, reading the next coordinate from each of the r independent marks. A leaf fixes the same coordinate prefix across all marks and is one of the required coset boxes. Thus an arbitrary saturating partition may have no such geometric tree, but its joint resource pair can always be realized by one. Each expanded node contributes r p-symbols conditional on reaching it, with probability P^(−j), and increases the leaf count by P−1. These give the formulas. Equivalently each individual mark gains H/r because its marginal on every depth-j cell has lost exactly j p-symbols.

## Two exact consequences

1. **Maximum entropy on the saturation line under a K-symbol cap:** put M=min(floor((K−1)/(P−1)), (P^D−1)/(P−1)). Expand M nodes in breadth-first order. It is feasible and each shallower internal node has larger weight than every deeper one, so it maximizes H. More explicitly, write M=(P^h−1)/(P−1)+b with 0≤b<P^h, allowing h=D,b=0 at full capacity. The answer is r(h+b/P^h). This does not calculate the best non-saturating report at the same K.

2. **Minimum alphabet at exact entropy H:** dynamic programming over depth j, previous count a_(j−1), and the integer numerator of H/r in units P^(1−D) gives the minimum total expanded count. For D=3 and H>0, set t=P²(H/r−1). It must be an integer between 0 and 2P², and a_1=min(P,floor(t/P)), a_2=t−P a_1 are optimal if 0≤a_2≤P a_1; otherwise there is no solution. Indeed increasing a_1 by one decreases the sum of expanded counts by P−1 and improves a_2≤P a_1. For any block size, no positive entropy below r can saturate; no entropy strictly between r and r(1+1/P) can either, since a second internal node cannot occur without expanding a depth-one node.

For the binary XOR circuit P=4. With two or more replicas, eight symbols reach at most 2.5 bits of entropy *on the saturation line*, giving 3.75 bits of total marked information there. The first entropy-three saturating report needs ten symbols, with two expansions below the root. An entropy of 2.25 bits cannot saturate on any number of replicas, despite having the right kind of dyadic denominator. These statements are consistent with the exact hard fixed-length cap and do not construct the missing marked integral frame.

## Replay

Enumerating the menu by internal counts and independently by Kraft leaf histograms gives the same minimum alphabet at every entropy for (P,D)=(4,1..4),(8,1..3),(9,1..3),(16,1..3). For example the binary XOR counts of distinct entropies by depth are 2,6,31,176. To reproduce, enumerate a_j under the stated bounds and store the least 1+(P−1)sum a_j at each numerator sum a_j P^(D−1−j). Independently enumerate nonnegative c_j with sum_(0≤j≤D) c_j P^(D−j)=P^D and store the least sum c_j at each matching numerator (sum j c_j P^(D−j))/P.
