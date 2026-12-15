# Read the quadratic selector as a native symmetric row

In the [quadratic selection rule](https://github.com/eliottcassidy2000/math/blob/32af648beee69e14a62d962f80d389f12f2e7670/research/project11-quadratic-selector-for-marked-coset-order.md), let N_i be the three named coset means, S their sum, and t the smallest pairwise collision order. The required predicate is whether −(E−S²/3)/p^(2t) is a nonzero square mod p. There are two concrete implementations in the split fixture.

**Use the existing symmetric polynomial row if its degree permits:** the integral identity

    Q = 3 Σ N_i² − S² = Σ_(i<j) (N_i−N_j)² = −6(E−S²/3)

over p>3 implies that Q/p^(2t) carries the desired class after multiplication by the known unit 1/6. This uses only the mandatory collision factor p^(2t), no additional nonunit divisor. At a zero class retain the zero digit; no division by the norm itself is performed. The formula using differences makes translation invariance and the factor p^(2t) term-by-term, even when the centered quadratic is isotropic.

**Implement the same row on literal complete cosets:** on an h-element Teichmüller coset the average of the (2h)-th powers is N_i². Thus

    Σ N_i² = (1/h) Σ over the unpadded bank (label)^(2h).

This row is fully symmetric in the coset order, can be summed before naming individual cosets, and uses only the unit h in the fixture h|p−1. Subtract any known common padding contributions before forming Q. Even the separately marked rows N_i need not be squared within the coefficient menu if the bank already permits this raw power-sum row. The direct row can be pulled back through a supplied split comparison without changing the equalizer equations.

**Minimal precision for the character on this row when t is given:** modulo p^(2t) the row is zero for both square and nonsquare normalized inputs (take the failure shapes of the first row and a nonsquare backup from the cited theorem, rescale by p^t, and translate to a unit). At p^(2t+1) the class is determined exactly. At p=7 use the analogous zero/square pair and keep t as a mark. Thus the collision loss 2t is sharp for this unnormalized symmetric row.

A different answer applies if the only available scalar is the Bernoulli-weighted erasure coefficient: it is a nonunit multiple of the same quadratic difference at the irregular prime. A square class can be read from that scalar given its leading digit, with the known valuation and unit removed; to detect the *first normalized digit* it still costs ν additional input digits when ν>0. An integral polynomial map of such a scalar cannot recover information erased mod p^(ν+2t). This is why the direct symmetric row matters. No source-level degree allowance or extra output in the released Project 11 scalar is asserted.
