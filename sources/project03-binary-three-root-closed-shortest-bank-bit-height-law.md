# Closed total-bit and height law for the shortest binary three-root banks

Let three known distinct odd roots share one mod-4 class. For distance d=2e+h+1, the shortest possible bank has N=d+2 times. Put k=floor(log₂ N), m=N−2^k, and L=(k+2)N−2^(k+1). The exact **minimum total precision over the clean precision at all N reads** is

    2L − 2 floor(N/2) − 3N.

Among banks attaining this bit minimum, the smallest possible maximum time is

    2^k−1,                             m=0;
    2^k,                               m=1;
    2^k + 2^(k−1) + floor(m/2) − 1,     m≥2.

For N=6 this is eight extra bits by time six, agreeing with the [nonconsecutive example](https://github.com/eliottcassidy2000/math/blob/0ccdb9c7315bfb3a08e9c5977d2fb3f9c4498bcb/research/project03-geometric-singleton-banks-heterogeneous-tree-optimization.md). For N=10 it is 28 extra bits by time twelve; the 0–9 bank uses 30.

## Proof

With N=d+2, every triple must recover the target. For roots in a single mod-4 class, the [inverse-column formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b02f14e4c17ee6cc50732ad8993a96da54ddeabe/sources/project03-binary-five-read-global-minimum-bit-budget.md) on any triple gives the digits required at time i beyond clean as v₂(n_i−n_j)+v₂(n_i−n_l)−1. Thus the fixed bank price at i is the sum of its top two collision depths minus one.

Build the binary tree of low time digits, stopping branches at singleton leaves. An occupied node with a≥2 times, at positive depth, contributes a min(2,a−1): each time can count at most two colliding partners. A node of size two costs half the usual 2a. Contracting unary nodes strictly improves the total cost (it removes a positive contribution and preserves an abstract binary leaf arrangement), so every minimizer is full. For a full binary tree with total external path length L_T and C_T cherries (pairs of sibling leaves), the extra-digit price is exactly 2L_T−2C_T−3N: the excluded root costs 2N, and the minus one per time costs N.

The minimum external path length is L: in a minimizing full tree, any deepest sibling pair and a leaf at least two levels shallower could be exchanged with a shallower pair and a deeper singleton, strictly decreasing total depth. Thus leaf depths must be k or k+1, with exactly m of the 2^k depth-k cells split. Also C_T≤floor(N/2). Both bounds can hold together: split adjacent sibling pairs of depth-k cells, and one additional cell if m is odd. The expanded cells contribute m cherries, and unsplit shallow leaves contribute floor((2^k−m)/2); their sum is floor(N/2). Equality in the bit minimum forces both separate bounds.

To attain the minimum physical deadline, use the least representatives of the leaf classes. All 2^k depth-k cells need at least their least representative r, and a split cell also needs r+2^k. Depth-k sibling pairs differ by 2^(k−1) in their representatives. For the optimal cherry count, all but at most one split cell must be paired with its depth-k sibling (equivalently, all but at most one unsplit cell must be paired). If m≥2, the first floor(m/2) possible higher members of the required pairs are 2^(k−1) through 2^(k−1)+floor(m/2)−1. Choose precisely those pairs, and if needed a new unpaired lower member, proving both the deadline lower bound and attainment. For m≤1 the first two cases follow directly. This argument applies to arbitrary same-mod-4 triples, not just geometric triples, and only to the finite-precision noisy sampling model.
