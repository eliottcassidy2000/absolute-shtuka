# Each dyadic fold rescales the entire pure-block degree filtration

The [iterated norm quotient](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/project11-hyperbola-iterated-dyadic-norm-quotient.md) gives the first terminal detection degree. The same fold actually identifies **every filtered rank** with a shorter circle. In the pure shared block, let the original clock be rotation by d in g positions, with d dividing g. After j successive folds, put b=2^j, n=g/b and

    R_b = (2^g−1)/(2^n−1).

The quotient at degree cap D is the invariant complement complex of the n-position pure block at cap floor(D/R_b), with clock rotation by d modulo n. The inherited ordinary boundary is zero for j≥1. Thus no separate higher-degree quotient computation is needed.

## Proof: the cap, not just the set of positions, folds

A face fixed by the order-b subgroup repeats its n-position mask b times at spacings n. If the shorter binary mask has value v, the original mask has value v R_b, by the geometric series. Rotation commutes with repeating the mask, and original rotations realize every shorter rotation. The maximal rotated sum of the two equal exponent masks is therefore exactly R_b times its shorter maximum. The line-even restriction excludes the full mask on both sides, so it also descends exactly. Finally the residual H-action on the n positions is rotation by d, of order (g/d)/b. The [fold theorem](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/project11-hyperbola-iterated-dyadic-norm-quotient.md) identifies complement through each quotient. Together these facts give the entire filtered isomorphism.

This transports every shorter mechanical carry gate and its visibility result for the constant parameter, not merely the first singleton gate. At terminal odd clock order the [simplicial conjugacy and homology formula](https://github.com/eliottcassidy2000/math/blob/fa3eb33add616103d627fef9310989f9f06fffb9/research/project11-hyperbola-complement-filtered-simplicial-homology.md) apply to this rescaled complex, even when n itself is even.

## The full order-12 clock

Two folds give b=4, n=3 and R_b=585. The three-position pure block admits the empty face at the bottom, singleton orbit at cap 8, and pair orbit at cap 12. The full three-position mask is forbidden. Complement sends the singleton orbit to the empty face. On the pair orbit each vertex occurs in two boundaries and cancels, but the empty face occurs three times and survives. Thus the terminal invariant complex has:

| Original cap | Chain dimension | Complement rank | Homology dimension |
| --- | ---: | ---: | ---: |
| D<4680 | 1 | 0 | 1 |
| 4680≤D<7020 | 2 | 1 | 0 |
| D≥7020 | 3 | 1 | 1 |

So the second terminal gate does not add a new read; it restores a one-dimensional homology class. Ordinary boundary inherited from the original block is still identically zero. This is an exact finite filtration statement, not an integral descent claim.
