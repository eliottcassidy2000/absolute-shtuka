# Inhomogeneous multistage descent with one free variable

This extends the [homogeneous free-factor multistage theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a36750e731be051bcc4ba530b7cbc6dc06c72c69/notes/project11-homogeneous-multistage-sector-descent.md) and uses the same [filtered split Witt chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/faf90f06ccaa2bdbd92f45bec6b75d24621ec44b/notes/project11-triangular-witt-relation-menu.md). The factors must still depend only on the free variables. If there is **one free variable**, the ordinary free-variable recursion gives the exact terminal scalar test at every depth and all stages, even for inhomogeneous factors. No degree estimate on the individual summands of an accepted output, before cancellation, is needed.

Let q=p^(n−1), let the free head powers be T_i=X_(i,0)^q, and write the residue address of a monomial as r_i in [0,q−1], retaining higher free digits as separate labels. In a split chart, set all relation digits to zero. This kills each relation product without affecting evaluation. Factors, being head polynomials in the free variables, do not move sector residues. The issue is multiplication of a previous output sector with a legal weight-≤k multiplier.

## Pay for the carry from the multiplier's own cut

For an old residue vector r and a multiplier residue vector b, let c_i=floor((r_i+b_i)/q). The multiplier's coefficient in the head ring has ordinary degree t, with
```
t + sum_i b_i/q + (weight of higher free digits) ≤ k.
```
Multiplying the sectors changes its head multiplier to T^c times that coefficient. In one free variable, if c=1 then b>0; since k,t are integers, t≤k−1. Thus t+c≤k in both cases. The paid carry depends on the multiplier, so the estimate survives cancellations among other terms and applies to every summand separately.

Induct on stages, keeping that every projected sector coefficient lies in the ordinary recursion, and every ordinary output lifts as the identical polynomial in the head variables. Start at zero. In each named branch the fixed factor terms give exactly the corresponding ordinary factor multiples; old terms become ordinary prior coefficients times legal head multipliers by the bound above. The relation terms vanish. Membership is thus an ordinary branch-by-branch assertion on exactly the same sector coefficient, not a choice of separate projected polynomials. The upper cuts remain true for that coefficient since its removed sector weights are nonnegative. The converse head lift uses the identical branch witness polynomials and cut weights, with no relation terms needed. Evaluating sector-by-sector proves the claimed equivalence even if the original factors or old outputs are inhomogeneous.

## More free variables: a sharp monomial toll and another exact regime

In v free variables the adjusted degree is bounded by
```
t + |c| ≤ k + floor(v(1−1/q)).
```
Indeed |c|≤sum_i(r_i+b_i)/q, so subtracting the consumed multiplier weight bounds t+|c| by k+sum_i r_i/q. This also shows no extra cost whenever every old sector has sum_i r_i/q<1. For example this is ensured at a stage when the maximum of the earlier tau thresholds is <min_i tau_i on the free variables. This bound concerns free head residues only; higher free digits cannot create a head carry. For the upper comparison in arbitrary v one can run an ordinary recursion whose **old-space** multiplier budget is increased by floor(v(1−1/q)), keeping the original output caps and factor-multiplier budget. Stagewise induction gives a genuine upper comparison, while the original ordinary recursion still lifts. The two comparisons need not coincide.

The carry bound is sharp as a monomial statement: choose every old residue q−1 and every multiplier residue 1, and give the multiplier head coefficient ordinary degree k−ceil(v/q) (when nonnegative). All v carries occur, adding exactly v−ceil(v/q) beyond k. Already at v=2, q≥3, an allowed weight-k multiplier can become an ordinary multiplier of degree k+1 after carrying. This alone is not a counterexample to the full two-variable comparison; its branch relations may still repair that term. Pivot-dependent factors are outside this proof. In particular the [old relation-layer overflow example](https://github.com/eliottcassidy2000/math/blob/c8dd38737206cf5fab49d8c3957409e3dfa6ea4f/research/project11-old-stage-overflow-exact-split-recurrence.md) cannot be discarded in that larger setting.

## Atlas and archive
The [head-projection card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/witt-head-projection-and-three-line-vanishing.md) distinguishes multiplication-adapted charts from an unregistered shear. Here the multiplier's own residue supplies the mark that pays for the carry.
- [Delayed handoff](https://github.com/eliottcassidy2000/math/blob/cdb96209b0c0b2fadb3b53c819393e33c10e16c5/01-canon/theorems/THM-2478-delayed-owner-handoff-graft-and-deep-sheet-rebase-boundary.md): a retained mark can survive a delayed operation without making every rebase legal.
- [Critical injectivity and monodromy](https://github.com/eliottcassidy2000/math/blob/b82507b10ea79994446275a9051962aa89de3c96/05-knowledge/results/polynomial_critical_injectivity_incidence_tree_20261019.md): branch-cycle data classifies the generic target but does not automatically survive arbitrary substitution; compare retaining a filtered split chart as a hypothesis.
- [Two-cover packing law](https://github.com/eliottcassidy2000/math/blob/557a67f0990478206285b8acd1bd39b274ee1807/05-knowledge/results/compose_alphabet_twocover_20261116/TWOCOVER.md): low-order cover counts can hide a delayed choice. In the present test, a discarded common sector can likewise misprice what is read at a later stage.
