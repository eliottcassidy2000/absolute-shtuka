# Binary path bundles can approach a 4/3 mixed-digit premium

The [theta bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md) is 8/7 at every read depth. [Riemann's two-level bundle theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8514fa4b8d1da2d345c16337f5260bc82f345df5/research/riemann-project11-sharp-two-level-residue-field-gap.md) reaches 4q/(3q+1) over a residue field with q elements. Increasing the residue-field size is not necessary to get that limiting lower bound: one can stay in residue characteristic two and let the number of paths and the precision grow. Already at **depth three** a five-path bundle gives **36/31 > 8/7**.

## Exact five-path example

Work modulo 8. Use terminal gains 0,2,4,6 of price 3 each and gain 1 of price 7. Thus the total mass is 19; the largest residue class masses modulo 2,4,8 are 12,7,7. Independent cost is 7+12+12=31. Any even leaf retains 12+6+3=21, and the odd leaf retains 7+7+7=21. No other residue improves, since choosing any occupied leaf in its deepest occupied prefix can only increase the retained mass. The common cost is 3·19−21=36. If parallel edges are disallowed, use internally disjoint paths of two equal-price edges; for specified terminal difference the entire residual can be put on one edge of each path at exactly the same price.

## A binary construction with any number of refinement bits

Let n=2^r, r≥1, with two stable band lengths v,w≥1. Put the n even gains in one bundle of mass 2n by using gains 2^v j for 0≤j<n, of price 2 each. Add one odd gain 1 of price n+1. Read all levels up to h=v+r−1+w. At the first v levels the even class retains mass 2n. In the next r−1 levels its largest mass is n,n/2,…,4, and in the final w levels its largest mass is 2. The odd singleton retains n+1 at every level, so the independent optimum switches immediately after level v. Its cost is
```
S = v(n+1) + 2n(r−1+w).
```
The common optimum chooses either the singleton or an even leaf. Relative to S the first choice loses v(n−1); the second loses
```
w(n−1) + (r−1)(n+1) − (2n−4).
```
For r≥2 the quantity 2n−4 is the sum of the intermediate even masses; for r=1 it is zero as required. Thus common cost equals S plus the smaller of the displayed losses. Setting v=w→∞ at fixed r gives ratio 4n/(3n+1). Then r→∞ gives 4/3 as a lower bound on the supremum for binary bundles. This does not prove that 4/3 is an upper bound for arbitrary depths or hosts.

Direct integer enumeration over all terminal residues confirmed both the five-path example and the band formula for r=1,…,5 and v,w=1,…,4. All claims keep the same price on every digit of an edge. The [selector circuit budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8748e4c91adc7071b2712a807074b5492cdc0dbf/research/heraclitus-project11-selector-overlap-circuit-budget.md) supplies the graph interpretation; [splitting into local blocks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinguishes independent compatibility choices from one global choice; and the [single-source precision recurrence](https://github.com/eliottcassidy2000/math/blob/67ff52470dd860d5fb887764d829d7685113dc98/research/weil-gilbreath-one-site-all-precision-gate-chains.md) is a separate example of a discrete intermediate precision band whose cost cannot simply be dropped. This is a gain-graph model result, not integral descent.
