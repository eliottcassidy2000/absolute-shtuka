# Exact count and sharp depth dependence of the actual Witt row budget

The [nested derivative-profile refinement](https://github.com/eliottcassidy2000/math/blob/e9363f613e7c1ac14dd23089eb7b1388f5e75c1a/research/absolute_shtuka_abc_actual_box_nested_derivative_profile_integrated_budget_20261215.md) keeps individual remainder-row weights in the same full norm. Here is the exact count for those box sizes, rather than just the simplex-volume lower bound. See [original M71548:47–52,67–74](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M71548.lean#L47-L74) for exponents (γ+1)p^(m−j_i) and unnormalized weights p^j_i. This does not reverify later prime or height bounds.

For each of d eliminated digits put q_i=p^(m−j_i), let G=γ+1, and index the unchanged box by 0≤β_i<Gq_i. The row weight is s=Σβ_i/q_i and box rank is D=G^d∏q_i. The derivative budget at cutoff t<G, t≤2δ is Θ(t)=Σ_(s≤t)(2δ−s).

## Exact finite expression

Write β_i=q_i n_i+r_i. Put R=Σr_i/q_i, with 0≤r_i<q_i. For each remainder tuple let L=floor(t−R). If L<0 the contribution is zero. Otherwise its contribution is exactly

    (2δ−R) binom(L+d,d) − d binom(L+d,d+1).

Indeed t<G makes the integer restrictions n_i<G automatic whenever Σn_i≤L. The number of nonnegative tuple sums at most L is binom(L+d,d); their total size sum is d binom(L+d,d+1), by the one-variable moment of stars and bars. Thus the exact total is a weighted sum over fractional remainder classes, not over the full norm rank. Alternatively compute the remainder distribution by multiplying the finite polynomials Σ_(0≤r<q_i) z^(Qr/q_i), where Q=lcm(q_i), and apply the formula at each exponent. A direct row replay agreed in 876 finite cases.

## Sharp scale bounds and what extra digit depth does

Normalize by D and choose each β_i uniformly. If X_i are independent uniform reals on [0,G), then β_i/q_i has the law of floor(q_i X_i)/q_i. Enlarging any q_i by a multiple moves that coordinate weakly up under this coupling. The function (2δ−s)1_(s≤t) is nonincreasing for the permitted t. Therefore Θ/D is nonincreasing under each nested refinement, even though absolute Θ and norm rank can both grow. For the all-fine limit the sharp value is

    [2δ t^d − (d/(d+1)) t^(d+1)] / (d! G^d).

Indeed the independent continuous sum has cumulative volume t^d/(d!G^d) on 0≤t<G; integrate the linear row price against it. Coordinate flooring gives this as a lower bound for every finite box, and dominated convergence proves sharpness along boxes with all q_i→∞ at fixed d, G, δ, t. This is a family of legal weight shapes, not a claim that the analytic proof permits every shape with all other parameters fixed.

For an explicit upper error, put h=Σ1/q_i. The floored sum can miss the true sum by at most h. Thus the exact normalized budget is bounded above by

    [(2δ+h)(t+h)^d − (d/(d+1))(t+h)^(d+1)] / (d!G^d).

The upper simplex can safely extend beyond the cube: the extended integrand is nonnegative through t+h. The difference of these two finite expressions prices the largest discretization gain one can count on without knowing the fractional remainder classes. At q_i=1, the finite formula is a single binomial-moment expression; at high Witt depths it approaches the volume expression and does not offer a uniform extra normalized gain.

The [weighted staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) retains actual box addresses. The [frozen-residue stage clock](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/prime-depth-connectivity-glues-rounded-native-moduli.md) is a different kind of rounding; no shared representative is needed here. The [problem card](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) still asks for a transport, not an improved count. This gives the exact quantity available for the one-step comparison pΘ≥Dγ and a sharp uniform normalized lower bound. To extract an improvement for the released argument, one still has to follow its later requirements on δ, γ, the width of the complement, and the prime selection.
