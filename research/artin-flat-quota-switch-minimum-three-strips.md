# A flat wall-and-tick quota switch first needs three strips

The [four-strip switch](https://github.com/eliottcassidy2000/math/blob/db83cd966ca8107ade79e57b5b4d196147b412c9/research/artin-flat-wall-ticks-exact-fourth-term-quota-switch.md) is not minimal. Three strips suffice, and two never switch eventually on any fixed admissible rational phase. These are flat scalar costs, not the Artin arithmetic mesh.

## Two strips: no eventual switch

Write their masses α and 1−α with 0<α≤1/2. The left allocation offset is δ=r−Rα; the right offset is −δ. The continuous third-order objective is δ²/[α(1−α)]. The snapped objective is α L(δ/α)+(1−α)L(δ/(1−α)), where L is the piecewise-linear interpolant to the integer squares. Both are even and strictly increasing as |δ| grows. Thus the only possible discrepancy at large R is the half-integer tie δ=±1/2.

If α=1/2 the wall forces R even, so this tie does not occur. Otherwise the continuous fourth-order term −δ³(α^(-2)−(1−α)^(-2)) favors δ=+1/2. The snapped fourth-order term of one strip is −δ q(q+1), with q=floor(−δ/α). This follows by expanding the exact F_Q formula; even at an integral −δ/α the floor is this value for large R because Q/r=R−δ/α+δ²/[α(αR+δ)]. On the larger strip, both orientations have q(q+1)=0. The smaller strip has 1/(2α)>1, so the sum of its two q(q+1) values is strictly positive. Therefore snapping also favors δ=+1/2. Coercivity excludes divergent offsets, so these coefficient comparisons prove eventual agreement.

## A three-strip certificate

Take masses (2,22,57)/81 on the admissible phase R=81m+9. Write the quotas (2m,22m,57m)+z with the entries of z summing to 9. The unique continuous limiting choice is z=(0,3,6), while the unique snapped limiting choice is z=(0,2,7), which transfers one bin from the middle strip to the largest one.

Here is a certificate using only six integer comparisons in each model. Put a=(2,22,57), n_i=81z_i−9a_i, q_i=floor(−n_i/a_i). The continuous third coefficient scaled by 81·2·22·57 is sum n_i² times the product of the two other a's. The snapped coefficient scaled by 81 is −sum [(2q_i+1)n_i+a_i q_i(q_i+1)]. For moves 1→2,1→3,2→1,2→3,3→1,3→2, the continuous increases at (0,3,6) and the snapped increases at (0,2,7) are respectively

    continuous: 13463172, 11980386, 4487724, 13122, 5051970, 2060154
    snapped:        4768,     5018,    2386,   842,    1796,       2

Both objectives are separable convex, so if a quota vector differs by multiple moves, increasing steps away from this candidate cost at least the corresponding first moves. Thus positivity of these six comparisons proves unique global minimization. The strict gaps and bounded near-optimal offsets then give the eventual exact quotas in the original costs. The exact eventual snapped cost is 1/R+(280/81)/R³+(188/9)/R⁴. Direct finite checks show the switch can lie one order beyond the leading signal: m=1 selects the continuous quota, m=2 ties the two, and m=3 through 12 selects the switched quota.

For the finite check, use F_Q(r)=(2a'+1)Q−a'(a'+1)r with a'=floor(Q/r), or the [exact greedy solver](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa58b19aac2f38c1d25c5bf4fad3a7178299658f/research/artin-flat-wall-tick-interaction-sharp-quarter.md). The three-strip threshold is about number of strips, not minimization of the denominator 81.
