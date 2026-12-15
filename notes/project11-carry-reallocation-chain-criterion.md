# When can one carry allocation serve several weight cuts?

[Erdős’s unpadded descent](https://github.com/eliottcassidy2000/math/blob/4bcd857c83c3ed39b2591bf544d9826f13f92f32/research/project11-tail-dominance-unpadded-all-stage-free-factor-descent.md) uses one ordered bank of weight thresholds. There is a sharp limit to extending that reallocation to several independently weighted cuts. This is a statement about the reallocation step, not about failure of a full vanishing equivalence.

Fix a bank B of subsets of the variable labels, including the full set. For addresses a,b,c (nonnegative measures on labels) and an ordinary head carry monomial C suppose a+b=c+C, recording multiplicities as measures. As in the source, ordinary multipliers of address b have a budget reserving ceil(b(all)) ordinary degrees. For a proposed monomial P with P(S)≤c(S) for every S in B, try to split PC into old contribution L and multiplier contribution R such that
```
  L(S)≤a(S) for every S in B,
  degree R ≤ ceil(b(all)).
```

**Exact universal criterion.** For genuine head wraps at any scale δ≥2, this allocation works for all inputs if and only if B is a chain under inclusion.

If B is a chain, arrange labels in an order making all S terminal intervals. Put the cheapest max(0,deg(PC)−ceil(b(all))) factors into L. For each S the number retained there is max(0,(PC)(S)−ceil(b(all))) if any factors must be retained, and zero otherwise. Since (PC)(S)≤a(S)+b(S), this is at most a(S). This is the same allocation that proves unpadded descent.

If S,T are incomparable, choose i∈S minus T and j∈T minus S. At these two head slots set the old residues to δ−1, the multiplier residues to 1, and let all other slots be zero. The target address is zero and C=T_i T_j. Take P=1. The reserved multiplier capacity is ceil(2/δ)=1, so L must take at least one of the two head factors. But a(S)=a(T)=(δ−1)/δ<1. Choosing T_i or T_j fails its corresponding cut. The old address and multiplier both fit the source total budget whenever k≥2, and this includes legitimate primes p>k at positive Witt depth. No previous-stage realization of the chosen old address is asserted.

For several families of nonnegative weights, use the bank of all their upper threshold sets. If those sets together form a chain, equivalently one ordering of labels makes all the weight vectors weakly increasing, the free-factor proof works verbatim with any number of such output cuts and the same multiplier cap k. If they do not, no allocation satisfying this **tail invariant** can work universally, even for two labels and a single two-carry product. For example the two independently marked cuts with weights (1,0) and (0,1) disagree on which factor can be kept. This isolates why a common order is a genuine hypothesis of this proof method. The [Ferrers interval menu](https://github.com/eliottcassidy2000/math/blob/b7d1c737d9565898d71d03aa3401d932b86aea3e/07-reflections/lrc-fixed-n-ferrers-interval-menu-s525.md) is a parallel use of one order to make all inequalities simultaneously nested.
