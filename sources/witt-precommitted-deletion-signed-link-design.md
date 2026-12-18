# Signed link laws for integral precommitted erasure banks

The [integral Paley construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10d309043c1b947924023018ee3cfb6096f108f4/sources/hardy-witt-integral-paley-seven-precommitted-two-erasure-split.md) survives two erasures. For three, the [girth obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77d5fc82d94b7089b89c99f184ff35b746b53b11/sources/witt-three-precommitted-erasures-rank-four-impossible.md) puts the first possible binary rank at eight. This note supplies an exact **integral signed-incidence test** for proposed lifts. It does not claim existence or nonexistence at rank eight.

Let A,C be the fixed integral factors with AC=I_r and n named columns, and put Q=I−CA, an idempotent of rank c=n−r. For each deleted set E let d(E)=det Q[E,E], with d(∅)=1. The determinant lemma identifies d(E) with the survival determinant of the original coefficients after those losses. Thus the promise is d(E)∈{−1,+1} for |E|≤f.

**Every link has a prescribed signed degree.** For any erased prefix T of size t and k≥t,
    
    sum over E⊇T, |E|=k of d(E) = binom(c−t,k−t) d(T),

using the natural zero convention when k>c (if t>c both sides vanish). For t≤k≤f this forces the number of negative k-extensions of T to be exactly

    [binom(n−t,k−t) − d(T) binom(c−t,k−t)] / 2.

In particular, for n=15 and r=8 the necessary counts are 4 negative singleton determinants, 42 negative pair determinants, and 210 negative triple determinants. The negative-pair graph has degree 4 at each positive singleton and degree 10 at each negative singleton. The negative-triple hypergraph has codegree 4 at each positive pair and 9 at each negative pair. Its vertex degrees are respectively 38 and 53, determined by the singleton signs. These constraints couple the signs a binary projection forgets, even though all its surviving determinants reduce to the same residue.

## One polynomial proof

For a diagonal matrix Z with named diagonal variables, its principal-minor generating function is det(I+ZQ). Substitute Z=tI+D, where D has named variables only on T, and compare the coefficient of their squarefree monomial. By idempotency,

    det(I+(tI+D)Q) = (1+t)^c det(I+(1+t)^−1 DQ).

Indeed det(I+tQ)=(1+t)^c and Q(I+tQ)^−1=Q/(1+t). On the left the coefficient equals the sum of d(E)t^(|E|−|T|) over E⊇T. On the right it is d(T)(1+t)^(c−|T|). This proves the identity and each signed-link count.

## Conditioning on a successful deletion is integral

If d(T) is a unit, write the block of Q on T as M. The Schur complement on the remaining names is an integral idempotent of rank c−|T|. Its principal determinant on E disjoint from T is d(T∪E)/d(T). Thus after deliberately consuming one successful deletion, the remaining signs are normalized by that particular deletion's sign, not by an arbitrary choice of global sign.

For a direct proof factor Q=UV through the free direct summand im Q, so VU=I_c. Write U_T,V_T for the corresponding row/column restrictions and R=I_c−V_T M^−1 U_T. Then R is an idempotent with rank c−|T|, kills V_T on the right and is killed by U_T on the left. The Schur complement is U_J R V_J for the complement J. Since V_J U_J=I_c−V_T U_T, one has R V_J U_J R=R, proving idempotency and the rank claim. All these identities hold over Z; no choice of a new frame at each prime is hidden in the conditioning.

## Proven scope and archive comparisons

The [concept index](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md) and [marked lattice card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice) motivate retaining named signs. Three related archive mechanisms were compared: the [Witt tap principal-minor encoding](https://github.com/eliottcassidy2000/math/commit/d16fb2540adf452840a2b03bbc84234bbbeffc71) shows why subsets are multilinear coefficient labels; the [June signed correlation obstruction](https://github.com/eliottcassidy2000/math/commit/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93) warns that signs can invalidate unsigned Gram heuristics; the [October three-branch Gale observation](https://github.com/eliottcassidy2000/math/commit/e02f4f5b137eda4c1cd7b15d995d8fcbcf5a6965) separates complementary sectors. The link equalities above use idempotency, not positivity or a modular cycle test. These are necessary design constraints on supplied A,C, not a common frame extracted from the original Lean witness.

As an independent arithmetic check, all 576 link sums on the seven-name integral Paley fixture matched the polynomial formula, including links beyond its two protected erasures.
