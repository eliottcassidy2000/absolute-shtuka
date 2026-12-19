# A continuous parity trade gives the exact odd-dimensional rigidity interval

For r>=3 uniform [0,1) weights, require that every proper marginal have the independent product law. The [sharp atom bound](https://github.com/eliottcassidy2000/abstract-structures/blob/1c16615a6f2529b02cae760b62d89857e03c2893/abstract-concepts/filtration-sum-sharp-atom-invisible-to-all-proper-ranks.md) is attained by the modulo-one coupling with S=sum x_i congruent to c modulo 1. [Euclid's tail-polynomial argument](https://github.com/eliottcassidy2000/abstract-structures/blob/e0a72a26383540a3ba4e26cb0d7eccd862308ec2/abstract-concepts/filtration-sum-all-dimension-central-rigidity.md) proves uniqueness on the central interval [floor(r/2),ceil(r/2)] for odd r and at c=r/2 for even r. Here the odd interval is shown **exact**: outside it the modular law is not unique. For even r the construction proves nonuniqueness when |c-r/2|>1/2, leaving the intermediate shoulders undecided.

## An exact trade away from the atom

Assume 0<c<(r-1)/2 and put s0=c+1/2. Choose a small open patch on the hyperplane sum z_i=s0 entirely inside (0,1/2)^r; such a patch exists since 0<s0<r/2. Parameterize it by the first r-1 coordinates, take Lebesgue measure over a small positive-measure parameter set, and call the resulting finite graph measure eta. For each subset J of [r], let eta_J be its translate by 1/2 in coordinates J. All translates remain in [0,1)^r and are supported on disjoint low/high coordinate boxes.

Let mu be the canonical modular extremizer. If |J| is odd, every translated sample has total

    s0+|J|/2 = c+(|J|+1)/2,

so it lies on the modular graph, with projection on the first r-1 coordinates having density one on its projected patch. These odd translates are disjoint and their sum is dominated by mu. In particular we can remove them. If |J| is even, a translated sample instead has sum c+1/2+|J|/2, never on the modular graph. Define

    mu_theta = mu + theta * sum_J (-1)^|J| eta_J,       0<=theta<=1.

This is a nonnegative probability measure. After deleting any one coordinate i the terms indexed by J and by J symmetric-difference {i} cancel, since those two pushes differ only in the deleted coordinate. Every proper marginal is therefore unchanged exactly. No support in the trade meets S=c: the removed layers are at least c+1 and even the lowest added layer is c+1/2. Thus every mu_theta attains the same sharp atom and the family contains genuinely different laws. Reflect all coordinates to cover c>(r+1)/2. At c=0,r the atom is necessarily zero and nonuniqueness is immediate.

Combining with the central uniqueness result gives an iff at odd dimension r for c in (0,r). For example, all proper marginals pin the optimizer exactly when 2<=c<=3 in the five-variable problem; below 2 or above 3 this explicit family moves diffuse mass without changing the optimum. In the even case c within one half of the center but not at it remains open in this argument.

This is the continuous analogue of the named binary half-cube: parity hides the trade in every proper view, while the offset of the whole translated cube preserves the designated atom. It concerns measure-algebra rank laws and does not require or supply cross-prime descent or compatible finite flags.
