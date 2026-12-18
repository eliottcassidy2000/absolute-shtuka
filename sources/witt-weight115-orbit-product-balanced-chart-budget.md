# Balanced multiplication lowers the common Witt chart budget

At weight 115 and raw cut 75, the [three rotated cap-76 lines](https://github.com/eliottcassidy2000/abstract-structures/blob/9c707bb5cfe89b3b8ee578d06b884f4a9f666d14/abstract-concepts/witt-order75-weight115-rotated-cap-and-s3-module.md) do not share a single vector. Multiplying their three distinguished generators does give an invariant witness with **common cap 229**, not the 231 cost of cubing the invariant weight-115 witness.

Let H=(xy(x−y))^38. Write F₀=F, F₁=F+3yH, F₂=F+3xH for the three generators. The original cap-76 generator is symmetric under swapping slots, and its head term reaches the cap in both slots. The head term reaches weight 76 in both slots (it has nonzero x^76 y^39 and x^39 y^76 terms). Thus the individual X/Y maximal degrees are exactly:

    F₀: (76,76),   F₁: (76,77),   F₂: (77,76).

Indeed yH and xH have the indicated raised degree, which cannot cancel against F₀. In any other pair chart the three generators permute, so the same list of profiles holds there. The product F₀F₁F₂ is invariant because the action on these named generators is a literal permutation. It has weight 345 and passes raw cut 225 in every source sector, since the substitutions are ring homomorphisms and valuations are additive for nonzero products. Individual weighted degrees add under products in a polynomial ring over a field, so its cap is exactly 229 in every chart.

More generally, for a product F₀^a F₁^b F₂^c with m=a+b+c, its common equal-slot cap over the three charts is exactly 76m+max(a,b,c). Each slot in each chart adds one extra digit to just one generator, and rotating the charts tests every generator. The best cap **among these products** is 76m+ceil(m/3); balanced multiplicities attain it. In particular the per-factor overhead can approach one third, even though one nonzero factor by itself incurs the full extra digit. This does not assert that products are optimal in the entire source-filtered polynomial space.

The three directions are still distinct at readout; the improvement comes from placing their expensive slot degrees in different slots before multiplying. This is a concrete multiplicative way to transport a family without identifying its individual lines.
