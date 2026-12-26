# Weighted graded algebraic certificate for the maximum-valuation law

Read original M26042.lean from L7871 to EOF and the reading edition PolarizedDynamicsDivisorsAndOrbits.lean from L7876 to EOF (requested ranges through 8270 and 8275); both close their Scheme2 namespace with w358306/sup_norm_scheme_map. Original pin 0cb509cce46cf3c52b5514417d83a031936988ce and reading pin ebfb7833ed6b1d16a628033b1788a0b22f8dde2b.

Crosswalk: w804944=eval_homogeneous_scale4; w589445=on_smul; w302916=valuation_max_family; w722018=valuation_max_family_over; w737298=point_valuation_scale; w784968=point_valuation_scale_le; w797741=valuation_family_eq; w791757=max_pow_le; w358306=sup_norm_scheme_map. The source proves two exact max equalities. The integral auxiliary coordinates imply the head projection has no nonzero point over the origin (using scaling and a monic polynomial). The pole axiom forces no simultaneous disappearance of mapped heads on nonzero points by passing to a rational-function infinity valuation. Normalize any point by a maximal coordinate and reduce to its residue field. This gives exact maximal norms for the degree-d homogeneous map and head projection.

## Weighted certificate extension

Let R=k[X_1,...,X_s]/I, I weighted homogeneous with positive integer weights w_i, and let each f_i have weighted degree d w_i. Assume all geometric common zeros of I and the f_i are the origin. Let L=lcm(w_i), and let v be any multiplicative nonarchimedean valuation of an extension field K of k, trivial on k. For a K-point x of I, define M(x)=max_i v(x_i)^(L/w_i), an integer-power expression in the value group with zero. Then
M(f(x))=M(x)^d.
This does not require taking roots in the value group, extending valuations or finding a normalizing coordinate in K.

Proof: by weighted homogeneity, v(f_i(x))^L <= M(x)^(d w_i). More directly raising each monomial to L/w_i yields v(mon)^ (L/w_i)<=M(x)^d. The ultrametric inequality gives <= after finite sums.

Since the geometric common-zero set is {0}, the radical of I+(f_i) contains every coordinate, by the Nullstellensatz. Descent of ideal membership over a field extension follows by faithful flatness, or linear coefficient comparison. For each j choose N_j>=1 and a homogeneous identity
X_j^(N_j) = sum_i g_ji f_i  modulo I,
with g_ji of weight N_j w_j - d w_i (zero if negative). Triviality on k means every coefficient has valuation <=1. Suppose M(f(x)) < M(x)^d with M(x)>0 and choose j attaining M(x). For each nonzero summand, v(g_ji(x))^L <= M(x)^(N_j w_j-d w_i), and v(f_i(x))^L < M(x)^(d w_i). Hence v(g_ji(x) f_i(x))^L < M(x)^(N_j w_j)=v(x_j)^(N_j L). This contradicts the homogeneous identity and ultrametric finite sum. M(x)=0 is immediate. The same proof applies to a head subfamily of weight-matched degree-one coordinates under the geometric finite-fiber condition, proving exactly that the auxiliary max equals the head max. This yields a finite algebraic certificate for arbitrary rank value groups and weighted cones, not merely ordinary projective reduction.

Conversely, if the exact norm equality holds over every extension field of k under trivial valuation, a nonzero geometric common zero of I and f_i is impossible (M(x)=1,M(f(x))=0). Thus the universal law and the finite geometric certificate are equivalent. For a nontrivial valuation on coefficients the implication requires a certificate with integral coefficients: e.g. f(X)=p X^d over Q_p has no geometric basepoint but fails exact equality. This clarifies the necessity of the source's Over k O condition.

No full Lean compilation or absolute shtuka construction asserted.