# Which old-product coefficients can be erased before the next multiplication?

The [dense-relation oracle](https://github.com/eliottcassidy2000/math/blob/e6ce6437779b566e823510690c5ab579d6af5218/research/project11-old-overflow-package-merge-dense-relations.md) compresses known monomial support, not the remaining coefficient subspaces. There is an exact criterion for compressing those subspaces *during* multiplication without losing later overflow terms.

Work in a fixed split Witt chart over a field, with a fixed stage and multiplier weight cap k. Let H be the common monomial subspace already paid for by the current relation products and the known old high-relation overflow. Work in the output polynomial ring; no stability under multiplication is assumed for H. Let L be the retained old coefficient space. The needed common contribution is the image of the span of mL for all multiplier monomials m of weight at most k in the quotient by H.

## The largest safe kernel at each budget

At spent weight t define
```
H_t = intersection over monomials m of weight ≤ k−t of {F : mF belongs to H}.
```
Then H_t is exactly the kernel of the collection of all remaining named product reads F ↦ (mF mod H)_m. In particular H_t⊂H because m=1 is among the tests. Since each monomial shift is injective on monomials and H is monomial, **H_t is monomial**: erase an address e exactly when every legal descendant address e+exp(m) is paid for by H. A witness to unsafe erasure is one specific legal descendant outside H, and a coefficient difference on that address remains visible there. This necessity applies to a quotient supposed to preserve every remaining named product separately; preserving only the final span may admit further identifications.

For a variable X_i of normalized weight w_i, X_i H_t⊂H_(t+w_i) whenever t+w_i≤k, by composing each remaining monomial with X_i. Thus multiplication induces well-defined maps between these budget-indexed quotients. Begin with the image of L at t=0, propagate coefficient spaces by these maps and take spans at each spent weight, then project each resulting space to the final quotient by H. Their sum is exactly the image of all legal old products. One can row-reduce at every spent weight without retaining separate columns for products that are equal in the **safe** quotient. This is an exact state-space reduction, not a claimed polynomial bound on the number of spent weights, addresses, or coefficient-space types. In the [fixed-input Presburger compression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1775255d37e8768ce18d4fee86e08de2a83b685/sources/project11-split-fixed-input-presburger-head-types.md), the extra safe-address predicate is itself Presburger when H is given by the affine monomial support rules; one need not identify coefficient spaces just because their supports match.

## A closed safe region and a literal counterexample to early erasure

When the old high-relation overflow is empty, H is the current relation-product span. Write d for relation weight and y for free weight. Its exact weight conditions are d≥1, y≤k, d+y≤2k. Suppose there is a free variable and the remaining cap b=k−t is a multiple of the smallest free digit weight (as in the equal-depth head chart). Then the safe test is precisely
```
d ≥ 1,   y + b ≤ k,   d + y + b ≤ 2k.
```
Sufficiency holds because every remaining multiplier has total weight ≤b and no negative weights. Necessity follows by spending all b on that smallest free digit; also use the empty multiplier.

At depth one take p=7, k=4, one free variable X and one relation coordinate D. Take weights τ_X=1/32, τ_D=1/4 and earlier cap Γ=1/8. A fixed factor (cX)^4 with c a p-unit gives old output X⁴; the previous cap accepts it but excludes every monomial containing D, hence the old high-relation overflow is empty. At the point X=7,D=0 its scalar vanishes mod 7. The factor can satisfy the source height margins: choose log(c·7) near J/8 for large J, with ordinary factor exponent g=4 and Q=1. Then g log(c·7)/J is near 1/2, strictly above Γ+1/k=3/8, and the point and coefficients fit their stated bounds. The relation D vanishes exactly. After spending one unit on D, the product D X⁴ lies in H. But one more legal multiplication by X produces D X⁵, which is **not** in H. So erasing a paid-for coordinate at the intermediate step can remove a real coefficient equation above the final output cut. This example shows a loss in the product span, not necessarily an altered final scalar for every next factor.

The same logic is a controlled analogy to the finite Gilbreath reflection register: a history can be erased before future folds only when every allowed continuation gives the same marked read. No consecutive-prime claim follows.

## Archive and atlas
The [guarded allocation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) keeps the block mark that makes carries reversible. In this case the new mark is remaining multiplier budget.
- [Coverage–clearing duality](https://github.com/eliottcassidy2000/math/blob/a8b07d367e7356cb47c8acdb2d19f06c9b31ab15/07-reflections/the-coverage-clearing-duality-one-dichotomy-governs-both-endgame-sides-macmini-S65cont47.md): one uncovered admissible residue certifies a different obstruction than its aggregate density. Here one reachable unpaid address is enough.
- [Cyclotomic Prym hidden lattice](https://github.com/eliottcassidy2000/math/blob/979d6d116464fd4f3af61652e8c5905b020b2eb5/01-canon/theorems/THM-4230-exact-weight-twelve-cyclotomic-prym-planar-jacobian-squeeze.md): the marked special sublattice is not its unexamined saturation. Likewise H is not its continuation-safe subspace.
- [Literal blue-period metagraph](https://github.com/eliottcassidy2000/math/blob/b45a037b74c2e33a8a0f8e3428c8553b284befef/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/blue_period.py): converse folding is explicit, not an automatic identification of two named boards. Here quotient only by the tested kernels of future reads.
