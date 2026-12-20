# Eight quadratic reads distinguish every quotient state but cannot optimize the repair

In the [radial Witt two-translation problem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md), work over K=F₃₂ and require the repair to keep Frobenius and the four pins. Unrestricted, the best whole-label edit cost is 500. [Additive repairs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a2c3b774f16c07dd60d2a15268652898d9dc4a76/research/euclid-project11-radial-translation-additive-repair-penalty.md) cost at least 740. The exact optimum when the correcting bits have binary algebraic degree at most two is **620**, attained by 24 radial inputs.

Write R(x)=Tr(x)+Q([x]) with trace taken coordinatewise. Here [x] is the class in V=K²/F₂². This form characterizes repairs commuting with both unit translations. The pins require Q(0)=0. Frobenius must fix Q, and its action on V has order five. The assigned degree is Boolean degree on the eight-dimensional binary quotient, **not** the reduced polynomial degree over K.

## Projected monomial basis and separating reads

In K=F₂[t]/(t⁵+t²+1) encode t as 2. Take an even encoding in each lane as quotient representative and read its four upper bits, low first. Enumerate the 36 monomials z_i z_j for 0≤i≤j≤7 (diagonal gives a linear monomial). Project each to Frobenius invariants by XOR over the five powers. This is a projection since five is odd and does not raise degree because Frobenius acts linearly. Elimination on their evaluation vectors gives an eight-dimensional space, with basis the projected monomials at

    (0,2), (0,3), (0,4), (0,5), (0,6), (0,7), (4,6), (4,7).

Their joint signature takes 52 distinct values. These are exactly all quotient Frobenius orbits: only 0 is fixed and the remaining 255 points form 51 orbits of size five. Thus observation using these quadratics loses **no** orbit information. What limits the repair is that each output may take only a *linear* combination of the eight reads, not an arbitrary function of them. This is a direct instance of the [atlas separation of observation from gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md).

## Three character scores, one joint optimum

For each actual x∈K², let s(x) be the eight-bit signature and put y=P(x)+Tr(x). Build three arrays indexed by signatures, adding (-1)^(y₁), (-1)^(y₂), (-1)^(y₁+y₂) at that index. Take their Walsh transforms W₁,W₂,W₃. A pair of bit coefficient masks a,b keeps exactly

    (1024 + W₁(a) + W₂(b) + W₃(a XOR b))/4

labels, by the two-bit equality indicator. Enumerating the 256² pairs for each radial input is exact. Independently optimizing the three arrays would omit the constraint a XOR b.

| Unrestricted cost | Additive cost | Quadratic cost | Radial inputs |
| ---: | ---: | ---: | ---: |
| 500 | 740 | 620 | 24 |
| 500 | 740 | 640 | 312 |
| 500 | 740 | 660 | 24 |
| 510 | 750 | 630 | 18 |
| 510 | 750 | 650 | 100 |
| 510 | 750 | 670 | 2 |

Thus quadratic rules recover 80, 100 or 120 of the 240-edit additive penalty, never more than half. For a concrete optimum, the six slope-orbit colors in least-representative order 2,3,6,7,8,9 are (2,1,3,1,1,0), and hexadecimal masks 0x13 and 0xB3 in the displayed basis keep 404 labels. Continue by testing the smallest Boolean degree that reaches the unrestricted cost. This finite result neither bounds unrestricted field-polynomial cost nor gives an integral Witt lift.
