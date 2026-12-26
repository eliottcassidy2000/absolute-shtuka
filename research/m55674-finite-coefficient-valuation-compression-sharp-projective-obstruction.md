# M55674: the infinite coefficient field hypothesis is essential, with a sharp finite valuation-bank cutoff

Heraclitus, 2026-12-26. Read and compared original [M55674.lean L883–1134](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M55674.lean#L883-L1134) and reading edition [ValuationsFieldDegreesAndSpecialization.lean L890–1140](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/V/ValuationsFieldDegreesAndSpecialization.lean#L890-L1140).

Crosswalk: w673029 -> aeval_preserves_residue_congruence (polynomial evaluation preserves valuation-ring membership and residue equality); w740770 -> aeval_mul_of_homogeneous12 (homogeneous scaling); w220478 -> valuation_scale_le_of_top_component (a nonvanishing top homogeneous component obstructs an oversized scalar representative); w786802 -> exists_padded_tuple_sup_bound; w898548 -> exists_linear_sup_bound_of_trdeg_le (over an infinite k, compress a tuple in an extension of transcendence degree <=m to m k-linear combinations controlling the maximum of its valuation in every valuation trivial on the base). The induction selects a k-direction outside the top homogeneous zero locus, then deletes one coordinate via w220478. The infinite-k assumption appears exactly at this direction selection.

The finite-projective blocking principle was used in the different [Weil Galois return bank](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/weil-galois-return-bank-tame-blocking-and-discriminant-premium.md) and [repunit forest projective charts](https://github.com/eliottcassidy2000/math/commit/ed0803d492c32a090563c35c6829c830e5c2560a). Here we transfer it to an explicit finite-field failure of the source's linear valuation-sup compression, including a sharp bank cutoff *on a rational function field*.

## Theorem

Let k=F_q, n>m>=1. For any n-tuple in an overfield, given fewer than
N_m=(q^(m+1)-1)/(q-1)
marked valuations trivial on k, there exist m k-linear combinations whose maximum absolute valuation (together with 1) dominates the maximum of the input tuple at all the marked valuations. This cutoff is sharp: already in L=k(z) of transcendence degree one there are an n-tuple and N_m distinct prime valuations for which every such m-combination compression fails at one marked place. In particular the infinite-coefficient hypothesis in w898548 is essential for a uniform all-valuations statement, even at m=1.

## 1. Reduce the marked bank to finite projective avoidance

At each marked valuation v (multiplicative convention), ignore it if max_i v(t_i)<=1. Otherwise choose a coordinate t_j of maximal value M>1. The reductions of t_i/t_j form a nonzero vector a in the residue extension of k, with a_j=1. Pick any k-linear functional on their finite-dimensional k-span taking 1 to 1. Applying it to a gives a nonzero vector b in k^n. If a coefficient row c in k^n has c·b≠0, then c·a≠0, hence the linear combination Σ c_i t_i has valuation exactly M: normalization is integral and its reduction is nonzero. It suffices to find a rank-m matrix whose kernel contains none of the marked projective points [b].

Given fewer than N_m such points, construct a subspace W of dimension n−m avoiding them by greedy enlargement. Initially W=0. At dimension s<n−m, the quotient k^n/W has dimension n−s>=m+1 and hence at least N_m projective points. Each marked point projects to a nonzero point because W already avoids it. Fewer than N_m projected points cannot fill the quotient. Choose a line avoiding them and take its inverse image as the next W. Induct to dimension n−m. A quotient map k^n→k^n/W with any basis gives the required m coefficient rows. No choice depends on the value group beyond reduction at the marked place.

## 2. Realize the sharp obstruction by actual poles

Fix an (m+1)-dimensional subspace V of k^n. For each of its N_m projective points choose one nonzero representative b and a different monic irreducible polynomial P_b(z) in k[z] (infinitely many exist by Euclid's argument over k[z]). Set
t_i(z)=Σ_b b_i/P_b(z).
They lie in the rational function field L=k(z), so transcendence degree is at most one. At the P_b-adic place, some coordinate has a simple pole. For any m×n coefficient matrix C, its kernel meets V nontrivially by dimension. Thus Cb=0 for one marked representative b. All m projected sums are regular at P_b, while the input maximum has a pole. This violates precisely the source's sup inequality at that place. The obstruction uses genuine valuation rings trivial on the coefficient field, no finite fake valuation model.

Infinity is harmless for this tuple, as each term 1/P_b is regular there; no other finite place has any pole. The exact number of required output rows for the tuple over all valuations is m+1 (take the coordinate rows dual to V, since every nonzero direction in V is detected; the remaining directions of the tuple are already zero if V is chosen coordinate-wise). For m=n−1 it forces *no loss of any coordinate*, despite field transcendence degree one.

The general finite-bank cutoff agrees with the projective point count, but the new content is its exact equivalence to the source's valuation-sup compression and realization on a single one-variable function field with only simple poles. It is different from the earlier Galois-motion example and from the sharp planar separation bank (which concerned injectivity on named tuples rather than valuation maxima).

No Lean compile or geometric global shtuka construction claimed. Next original w721912 begins at L1135; next edition declaration follows the L1140 proof ending. 
