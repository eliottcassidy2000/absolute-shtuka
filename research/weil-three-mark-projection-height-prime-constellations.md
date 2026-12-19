# Height of the three-mark integral projection: linear obstruction, quadratic upper bound

Use the fixed columns e₁,e₂,(1,4) from the [finite-prime Smith gluing example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eff837da2f6283347ee32eef0591f6239fd9e3d6/research/common-idempotent-finite-prime-smith-lift-and-all-prime-obstruction.md). Let H(B) be the least entrywise maximum of an integral rank-one idempotent preserving these three Smith factors at all primes ≤B.

1. H(B)>B for B≥5.
2. Unconditionally, limsup H(B)/B²≤1/2.
3. For integer B≥11, the regime H(B)<2B occurs exactly when one of the following tests succeeds:
   * a prime B<q<2B has one of 4q−1,4q+1 prime;
   * a prime B<q<2B has one of q−4,q+4 prime and greater than B.
   In that regime H(B) is exactly the smallest q passing either test. In particular liminf H(B)/B=1 is equivalent to the infinitude of at least one of the three families (gap-four prime pairs, (q,4q−1), or (q,4q+1)). This is a reformulation, not a proof of infinitude.

## Exact reduction

An integral rank-one idempotent is v(a,b), with primitive integral column v=(u,w) and ua+wb=1. Its height is max(|u|,|w|) max(|a|,|b|). The three local Smith conditions say that a,b,a+4b are nonzero and none has a prime factor ≤B, because v is primitive. If both |a| and |b| are one, the third has magnitude 3 or 5, which is impossible for B≥5. Hence max(|a|,|b|)>B. Both a,b are odd. If the height is <2B, v has entries in {−1,0,1} and u+w is odd, so v is a signed coordinate vector. Reversing both factors, reduce to v=e₁ or e₂.

For v=e₁, a=1 and q=|b|; for v=e₂, b=1 and q=|a|. All reads have magnitude <10B<B² for B≥11, and a nonunit with no prime divisor ≤B in that interval must have prime magnitude. For e₁ the third read has magnitude 4q±1, automatically >B. For e₂ it is q±4 and must be >B. Conversely every displayed prime configuration gives a projection, with the sign of its nonunit entry selected to match the third prime. This proves the exact test. Infinitely many passing prime pairs allow B just below the smaller prime in the gap-four case, or just below q in the two other cases; conversely a subsequence with H(B)/B→1 supplies an unbounded set of q inside this regime.

## Quadratic upper bound

Fix ε>0. Apply the complexity-one case of [Green–Tao, *Linear equations in primes*](https://annals.math.princeton.edu/2010/171-3/p08) to (a,b,a+4b), with a,b in (B,(1+ε)B). The directions of the three forms are pairwise nonparallel. The local admissibility test passes at 2 by odd a,b; at each odd prime choose b=1 and a avoiding 0,−4. The asymptotic gives a simultaneous prime triple for all sufficiently large B, with a≠b (the diagonal contributes O(B)). Normalize the inverse u of a modulo b to |u|≤b/2 and put w=(1−au)/b. Then |w|≤a/2+1/b, and the resulting projection has height at most ((1+ε)B/2+1)((1+ε)B). Send ε down to zero.

## Archive roles and scope

The [marked-lattice dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/493fc9c8e1ccd431125261b7dacc4839f689abcd/concepts/marked-integral-lattice/paired-projection-spreads-and-smith-gluing.md) names the retained primitive image and covector; lowering height forces actual coordinate information, not just an equivalent residue chart. The [first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42-structural-cross-index.md) has an opposite use for prime masks: all-place residue bits can be compressed on a fixed squarefree support, whereas here the support of a nonunit must escape the growing cutoff. The [Pollock local-menu obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) is a parallel only at the quantifier level: locally feasible choices need not give a single global chart. Here the three fixed lines suffice, with an exact height obstruction. Nothing constructs an absolute shtuka or gives a general height bound for higher-rank common projections.
