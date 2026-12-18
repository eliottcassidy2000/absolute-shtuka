# Common unequal caps for products of the weight-115 and 116 orbits

The [weight-115 orbit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de0d3455803d4d6e83d5c8b4ef0317011fc61f8c/sources/witt-weight115-orbit-product-balanced-chart-budget.md) has slot profiles (76,76),(76,77),(77,76). The [weight-116 orbit](https://github.com/eliottcassidy2000/abstract-structures/blob/690bdaef0136ee880681d18fcbbceb4872fa7967/abstract-concepts/witt-order75-one-tail-invariant-module-and-weight116-orbit.md) has the same profiles with the extra unit replaced by two. Index each orbit by its exceptional chart label so that a weight-115 and a weight-116 factor of the same label have their surcharge in the same chart readings. This is possible because the two generators are both swap-fixed, and in the original chart their two named conjugates raise opposite slots in the same order.

Take any product of a factors from the first orbit and b from the second, and let a_i,b_i be their label counts. Its total Witt weight is 115a+116b and it passes raw cut 75(a+b). Its exact common equal-slot cap across all charts is

    76(a+b)+max_i(a_i+2b_i).

Weighted degrees add, and each chart's two slots read the surcharges from two distinct labels, so all three combined surcharges are tested. The minimum over such products is

    76(a+b)+max(ceil((a+2b)/3), 2ceil(b/3)).

For the lower bound, average the combined surcharge and separately put the b weight-two charges in three buckets. For the upper bound, distribute the b charges as evenly as possible, so each bucket starts at most 2ceil(b/3). For cap K equal to the displayed maximum, the remaining bucket capacities are nonnegative and sum to 3K−2b≥a. Allocate all a unit charges. This proves exactness, including the parity cases where the naive average is too low.

For example, four weight-116 factors and one weight-115 factor have overload at least four even though their average is three. Three weight-116 factors and three weight-115 factors attain overload three with one factor of each kind per label. Requiring the product construction itself to use every label equally would miss the first case. Each product comparison is over the same chart, not a sum of separate optimum witnesses.

This is an exact result for products of the named orbits only. Linear combinations can be strictly cheaper in the full generated algebra, as the [conic cancellation](https://github.com/eliottcassidy2000/math/blob/c4b3a1040db10474018a2615056feeaa8d21a604/research/witt-order75-conic-cancellation-exact-all-product-caps.md) already shows at weight 115. Nor does this extend the global cap-76 theorem to other raw cuts.
