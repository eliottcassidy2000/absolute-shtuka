# Factor erasure separates full support from uniformity at index eleven

In the active [index-eleven Eisenstein orientation character](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7c31c566a41d841215d33cc516bd6eca35883cc/sources/eisenstein-index-eleven-split-factor-order-four-character.md), the obstruction group is C4. A split prime of exponent e contributes 0,c,…,ec. Erasing a factor here means freezing its orientation at an arbitrary available value, not dropping it from the integer norm. This translates the target by a constant and preserves both properties below. We ask for robustness to all erasures of a given size.

## Full support

Classify nontrivial factors as A: order-four step and e≥3; B: order-four step and e=2; C: order-four step and e=1; D: order-two step and e≥1. Use the same letters for the counts. Set r=max(min(C,2),1 if B>0 else 0).

The fewest erasures that can destroy full support is

    A + B + C + min(0, D−r).

If this is zero the initial bank already fails. Full support withstands j arbitrary erasures iff j is smaller than the displayed number.

**Proof.** Each A covers all four classes by itself. Once all A are frozen, each B or C is a consecutive interval of length three or two after translation (reverse the order for step −1). The sum of these intervals is all of C4 iff 2B+C≥3. A D adds {0,2}, which completes any interval with at least two points. Hence failure is achieved either by freezing every B and C, at cost B+C, or by freezing all D and leaving an interval of length at most three. To leave the maximum number of factors in the latter case retain at most two C or at most one B: exactly r. This proves both directions, including empty banks.

## Uniform counts

Now classify factors as U: order-four step and e≡3 mod 4; V: order-four step and e≡1 mod 4; W: order-two step and e odd. No other factors annihilate a nontrivial mode. The fewest erasures that destroy uniformity is

    U + min(V,W).

A U annihilates all nontrivial modes. A V annihilates mode 2, and a W both odd modes. These are the only ways to annihilate the modes by the geometric-series formula. Every U must therefore be frozen and one of the two remaining types frozen entirely.

For instance, three distinct exponent-one factors with order-four increment cover all four classes but have counts 1,3,3,1 up to translation; erasing any one breaks support. Conversely, one order-four and one order-two exponent-one factor make a uniform bank with no individually uniform factor. At index eleven, these are realizable residue types from the split-factor table (7 is order four and 31 order two); the model is a statement about their orientation contributions, not a claim that particular exponents occur together in a shifted norm at given depths.

This is an erasure calculation on orientation freedoms. It does not model a wrong complex argument or an erased arithmetic prime, and does not prove that a bare norm or marked shell exists. The [one-lie face-pool product example](https://github.com/eliottcassidy2000/math/blob/702cd3a1dac4d177a5cc67b134270e3af2186867/research/one-lie-omissions-direct-product-fast-certificate-defect.md) offers a parallel contrast: pointwise reachability and a bank robust under missing information have different invariants.
