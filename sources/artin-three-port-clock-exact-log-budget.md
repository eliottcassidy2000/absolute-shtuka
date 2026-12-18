# Three collision rays charge a sharp three-port clock budget

Refine the [positive multiscale clock](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/research/integer-valued-triangle-artin-multiscale-gap-budget.md). The cubic multiplier is F(a,b)=E exp(i(aX+bY)) with X,Y≥0 and X+Y≤N. An unknown-spectrum test must cover a=0, b=0, *and* a=b: the last case comes from the first two frequencies coinciding while the third differs. Set Z=N−X−Y. The three ray moduli are precisely the characteristic function moduli of X,Y,Z (the third has a harmless phase and conjugation).

For disjoint dyadic bands [δ_i,2δ_i], if each ray is suppressed by at least exp(−b_i), the one-sided logarithmic budget in the linked proof gives

    Σ_i b_i/δ_i ≤ π min(E X,E Y,E Z) ≤ π N/3.

No independence assumption is used. This improves the two-ray πN/2 bound. It is an integrated necessary condition, not a claim that finite bands attain equality.

## A clock that spends the full integrated budget on all three rays

A positive step of duration t chooses with equal probability which of X,Y,Z receives all t. Its multiplier is (1+exp(iat)+exp(ibt))/3. Each marginal has characteristic function (2+exp(ivt))/3 and spends exactly πt/3 in the integrated budget. To see this, expand

    −log|(2+exp(ivt))/3| = Σ_(n≥1) (−1)^(n−1) 2^(−n) (1−cos(nvt))/n.

The integral of (1−cos(nvt))/v² over the real line is πnt. The integrated terms are absolutely summable, and the alternating geometric sum is 1/3. Independent steps of possibly different durations add those budgets exactly; when their total duration is T, each of the three marginal budgets saturates πT/3, with E X=E Y=E Z=T/3. Taking T=N makes the integrated constant sharp.

## Control all selected bands with these same clocks

Take a single mesh 1/M with M≥max(1,2 max δ_i), and for band i set t_i=ceil(M/δ_i)/M. A difference v in the band has 1≤|v|t_i≤3. Grouping the zero-frequency term with the in-band term gives step multiplier at most ρ=(1+2 cos(1/2))/3<1, with the third term arbitrary. Relabeling the three ports applies this whenever any of a,b,a−b is in the band. Allocating duration N w_i to that scale gives floor(N w_i/t_i) independent steps on the same mesh. If the nonnegative w_i sum to at most one, the clock stays in the time budget and the leakage is at most ρ^floor(N w_i/t_i) for band i. Every input and sum remains on a bank of O(1+MN) addresses; there is no new physical coordinate per band.

The logarithmic minimax rate across many bands persists, but the sharp total integrated charge is now seen from all three marked perspectives. This is a clock theorem, not an Artin divisor-location result or an arithmetic sign proof.
