# Four binary traces are already necessary at degree 40

The [four-trace degree bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/499b7387acfc4191d0c0b06b4811928f1126282d/sources/project04-binary-four-trace-numerator-degree-30-42.md) improves to **30–40**. The degree lower bound is unchanged. A new primitive four-tuple over F₂ has decimal coefficient masks

    616789078359, 705166184562, 1990031396250, 928813061247.

The four degrees are 39,39,40,39. As before, use irreducible masks

    2,3,7,11,13,19,25,31,37,41,47,55,59,61,67

with the respective nonzero normal masks

    9,11,2,8,10,13,5,3,4,1,12,14,15,7,6.

The nonzero residue multiplier vector in this ordering is

    1,1,1,5,3,6,3,8,19,25,22,24,24,19,4.

To replay, substitute these coordinate and normal masks in the previous witness verifier, changing the maximum expected degree from 42 to 40. Each normal annihilates all trace rows perpendicular to it, so every three traces acquire a false common factor; the actual four coordinates have gcd 1. The construction is a local numerator witness only.
