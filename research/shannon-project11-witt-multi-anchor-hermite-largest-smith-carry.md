# Exact highest Smith loss of arbitrary multi-copy Hermite observations

This extends [Neményi's value-only spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b1f45eadd9210e77eb3f20cd2cfc4acbbf1586e/research/nemenyi-project11-witt-cross-copy-vandermonde-smith.md) and [Erdos's single-anchor jet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31a8cbd8c19d51bcb94b3047cda01025894d273b/research/erdos-project11-witt-anchored-hermite-smith-precision.md). It also imports the [ordinary BSD factorial carry analysis](https://github.com/eliottcassidy2000/math/blob/6adc445f50306c34521db7252c84a72af7efffa0/research/shannon-bsd-short-jet-all-powers-shifted-ferrers-diagonal.md) into the scalar Witt observation bank. We compute the largest Smith exponent, hence the exact uniform read precision, even with multiple marked derivatives at multiple charts. We do not assert that derivatives are available in the original restricted observer.

Let x_0,...,x_(n-1) be distinct scalar chart nodes (all aligned at the same depth or all limiting), with nested valuation law v_p(x_j-x_i)=J_i for i<j, J_i strictly increasing. Read Hasse orders 0,...,k_i-1 at each node, where k_i>=1, sum k_i=N. Recover a polynomial of degree <N. Let
    Q_i(T)=product_(j!=i)(T-x_j)^(k_j),
    D_i=v_p(Q_i(x_i))=sum_(j!=i) k_j J_min(i,j).
Let b_(i,l) be the coefficient of u^l in 1/Q_i(x_i+u).

**Exact general rule.** The largest Smith exponent of the full N by N Hermite evaluation matrix is
    S=max_i max_(0<=l<k_i) (-v_p(b_(i,l))).
For any desired coefficient precision p^h, the least uniform read precision is p^(h+S). This first formula needs no separation beyond distinct integral nodes.

**Closed nested rule.** For i<n-1 put M_i=J_i and K_i=sum_(j>i) k_j. At the last node put M_(n-1)=J_(n-2) and K_(n-1)=k_(n-2). Set B=floor(log_p(N−1)). If J_0>B and every gap J_(j+1)−J_j>B, then
[
 S=\max_i\left(D_i+(k_i-1)M_i-v_p\binom{K_i+k_i-2}{k_i-1}\right).
]
The carry term is now exactly a binomial valuation of the total nearest-neighbor multiplicity, not separate charges from the individual later nodes. In particular with n>=3 and fixed N, assigning every extra Hasse read to the earliest copy node uniquely minimizes the required precision among all positive multiplicity allocations. The optimum is
    S*=sum_(i<n-1)J_i+(N−n)J_0.

## Proof of exact recovery cost

The inverse evaluation matrix has the standard Hermite fundamental columns
[
 H_{i,r}(T)=Q_i(T)(T-x_i)^r\sum_{l=0}^{k_i-r-1} b_{i,l}(T-x_i)^l,
 \qquad 0\le r<k_i .
]
At other nodes Q_i vanishes to the corresponding required multiplicities; at x_i, multiplication by the truncated inverse gives the correct Hasse-coordinate identity. Hence these are literally the inverse columns. The minimum valuation of the polynomial coefficients is unchanged by translating the variable by integral x_i. Multiplication by monic integral Q_i also preserves the minimum coefficient valuation: after scaling to a primitive polynomial, its product with the reduction of Q_i is nonzero over F_p[T]. Therefore the minimum entry valuation in that inverse column is exactly min_(l<k_i-r) v_p(b_(i,l)). Taking all columns yields the largest Smith exponent (by an integral unimodular Smith decomposition of the original matrix). This proves the first rule and sharpness for precision.

## Why the nearest multiplicities combine

Write b_(i,l)=Q_i(x_i)^(-1) times the coefficient in
    product_(j!=i) (1+u/(x_i-x_j))^(-k_j).
Choose nearest difference delta_i=x_i-x_(i+1) if i<n-1, or x_i-x_(i-1) at the last node. Then v_p(delta_i)=M_i. For i<n-1 each later normalized ratio delta_i/(x_i-x_j) is congruent to 1 modulo p^G, with G the minimum adjacent gap of the J sequence, because x_j-x_(i+1) has strictly greater valuation. Every earlier normalized ratio is divisible by p^G. For the last node only the nearest predecessor survives modulo p^G; all other earlier ratios are divisible by p^G. Consequently after substituting u=delta_i z, the coefficient of z^l in the normalized product agrees mod p^G with
    (-1)^l binom(K_i+l-1,l).
The binomial valuation is at most floor(log_p(K_i+l−1))<=B (the base-p carry count). Since G>B, this congruence gives the exact valuation. It follows that
    -v_p(b_(i,l))=D_i+l M_i-v_p binom(K_i+l−1,l).
Because M_i>B, the maximum over l<k_i is attained at l=k_i−1: any smaller l loses at least M_i while the top binomial correction costs at most B. This proves the closed rule. For n=2 no separation condition on gaps is needed and the exact inverse-series expression has just one binomial factor for all l, even if J_0 is small.

At the last node the closed rule gives the lower bound
    S >= sum_(i<n-1) k_i J_i+(k_(n-1)−1)J_(n-2)−B.
Relative to the earliest allocation, each extra read away from the earliest node raises the main sum by at least J_1−J_0>B (n>=3). Thus any other allocation costs strictly more than the exact earliest-anchor worst loss S* from Erdos's theorem. This proves the optimum even though multiple-anchor carry savings can occur. For n=2 the separation argument cannot distinguish anchors; the largest carry can favor splitting the derivatives between the two nodes.

## A concrete two-node carry optimum

For n=2 and fixed total N with both multiplicities positive, assume J_0>B. Then the formula specializes to
    S=J_0(N−1)−v_p binom(N−2,k_0−1).
Both nodes give the same binomial valuation by symmetry. The maximal possible valuation over k_0 is floor(log_p(N−1))−v_p(N−1), by the carry interpretation (borrow digits in N−2; the suffix of p−1 digits cannot generate a borrow, but every higher digit below the top can). Thus the best two-node allocation has a precise factorial discount. For binary J_0=8,N=4 the split (2,2) costs 23, whereas (3,1) costs 24. This shows why the earlier-anchor rule for at least three well-separated charts should not be mechanically transferred to a two-chart menu.

For the binary nodes at 4,8,16 copies, J_0=8,J_1=13. Any N<=32 meets B<5. At N=6 the earliest allocation (4,1,1) has S=45; the balanced (2,2,2) has S=54. The difference is the precise multi-arm recovery cost, not a conjectural local chart identification.

Archive connections: [normal-phase divided-power recovery](https://github.com/eliottcassidy2000/math/blob/0935c0f78df8fba6f9ce519c4d16afff2af7c27c/research/shannon-bsd-unramified-normal-phase-divided-power-lattice.md) keeps higher factorial digits as named operators; [ordinary short-jet shifted Ferrers diagonal](https://github.com/eliottcassidy2000/math/blob/6adc445f50306c34521db7252c84a72af7efffa0/research/shannon-bsd-short-jet-all-powers-shifted-ferrers-diagonal.md) shows exactly how one shared carry changes precision; [the residue gluing hierarchy](https://github.com/eliottcassidy2000/abstract-structures/blob/09e47ed9eaa911a897121699d2829d7c212e8e50/abstract-concepts/residue-chart-greedy-flow-hypergraph-transition.md) motivates combining named nearest-node groups before pricing them. Here the nested geometry supplies the required congruence explicitly, with no claimed transfer to the unpublished global object.
