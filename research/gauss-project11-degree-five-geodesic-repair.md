# Degree-five endpoints preserve the sharp staged repair budgets

The [staged repair frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/13438668daa47b0d3199bd58faae4e92ffe18def/research/cauchy-project11-staged-radial-translation-repair.md) allows a 500-edit route over F32 at first-stage cap 450 with the direction known, or 470 with the direction adversarially revealed. The [degree-five endpoint test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8dedcecf680e11f9630dcfd2a2e726f7188c80f2/research/gauss-project11-radial-nearest-repair-boolean-degree.md) retains both sharp caps, but cuts their feasible families:

| Test for a 500-edit route with Frobenius | Palettes with unrestricted endpoint | Palettes with degree-five endpoint | Ordered (palette, degree-five endpoint) pairs |
|---|---:|---:|---:|
| Fixed direction 2, first-stage cap 450 | 8 | 4 | 32 |
| Every direction, first-stage cap 470 | 54 | 30 | 240 |

In the second line a single endpoint can be fixed in advance, not merely a palette: only the intermediate repair has to adapt to the chosen direction. This calculation puts no Boolean degree cap on the intermediate repair.

## Why the two constraints separate

Let a be the endpoint label on a translated square, after subtracting the trace baseline. To reach a along a label-Hamming geodesic, each bad pair in the first matching must be set directly to a: changing to anything else and then to a would repeat an edit. A good pair may wait for the second stage. The smallest first-stage charge is therefore one for each bad pair with an endpoint labeled a, and two for each bad pair without such an endpoint. With a restricted to a majority label, this charge is independent of a. In a 4-way tie every a is absent from exactly one bad pair; in a 2+2 tie either both pairs are good or both are bad and contain both possible labels. The other types have unique majority. This proves separation, and shows that at the smallest possible cap for a specified palette and direction each final endpoint determines a unique intermediate.

For exact replay, follow the 480-palette quotient-orbit enumeration in the degree-five note. On each orbit of size w, for each direction e and one arbitrary majority label a, add w times the sum over bad matching pairs of 1+[neither endpoint equals a]. Keep only the direct-cost-500 palettes. Filter by direction-2 budget 450 or maximum across the three directions 470. Solve the same pinned degree-five majority equations, summing two to the nullity on each consistent palette. In the first line the four palettes are (1,3,2,3,3,0), (1,3,1,2,0,1), (3,1,0,1,1,2), (3,1,3,0,2,3); each has nullity three. In the second line all 30 qualifying palettes also have nullity three. The counts are ordered endpoint pairs, not numbers of distinct endpoint functions. In the fixed direction at cap 450 they also count ordered geodesic triples, by the uniqueness above.

This finite result combines an endpoint Boolean degree bound with a staged point-edit budget. It makes no claim about the degree of the intermediate repair or integral descent.
