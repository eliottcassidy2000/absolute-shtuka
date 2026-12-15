# Exact safe disclosure for many exclusive carry colors, even under joint or randomized reports

This combines the [one-sided information optimum](https://github.com/eliottcassidy2000/math/blob/cb1f36edfa44da44cbe72b92b08332d6db5a7a21/research/witt_carry_safe_side_information_exact_entropy_20261215.md) with the [two-sided source-scale exposure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5f0a6790dc8223be5ebc0198f891660c1b374490/notes/two-sided-source-shear-maximal-safe-exposure-20261215.md). The result allows arbitrary joint reporting across coordinates and arbitrary many mutually exclusive named colors. It applies to the two opposite wraps in the finite selector model; it does not assert that the source is permitted to make the optimal disclosure.

A uniform address takes q values: M neutral and t_j of color j, j=1,…,m, with L=Σt_j=q−M. The D addresses are independent before any reporting. Model colors as one-hot bits. A report is safe when, after conditioning on every report value of positive probability, the joint law of the full one-hot bit vector is coordinatewise antitone. Smaller permitted shifts may turn any previously colored addresses neutral, with no new colors or changes to the types of existing colors. The report is fixed before which permitted shrink is chosen; in particular it must work for the largest tails.

## Exact optimum

Some safe report exists iff t_j≤M for all j; otherwise even the unconditioned largest-tail law fails. For deterministic reports the maximum number of output labels is M^D. For deterministic or stochastic reports the exact maximum mutual information in bits about the D raw addresses is
```
D [ log₂ q − ((M−a) h log₂ h + a(h+1) log₂(h+1))/q ],
h=1+floor(L/M),   a=L mod M.
```
One fixed deterministic report attains both extrema and remains safe under every allowed tail shrink.

Construct M cells, each containing one distinct neutral address. Allocate each color to distinct cells. To balance all occupancies, put the colors in consecutive blocks on a cyclic list of M cells, beginning each new color where the previous one left off. Each block length t_j≤M guarantees no duplicated color in any cell. This gives M−a cells of size h and a of size h+1. Report the product of the D cell labels. On each full report fiber the remaining addresses are independent and within one cell there is at most one outcome of each color, and at least one neutral. All zeroing inequalities persist after any shrink and hence after any joint event in the report labels. Conversely, every safe deterministic fiber contains an all-neutral raw vector at the largest tails: repeated zeroing increases point mass. That bounds the number of disjoint fibers by M^D.

## Joint entropy upper bound

For one coordinate, let probabilities (p_0,…,p_m) satisfy p_j≤p_0. This polytope is the convex hull of the uniform laws on {0}∪J: order the probabilities of the nonzero colors and subtract successive nested equal-mass layers, leaving possible excess at zero. A uniform law with j nonzero colors has colored mass s_j=j/(j+1) and entropy log₂(j+1). The polygonal function g through these points is convex, since −log₂(1−s) is strictly convex. For any allowed one-coordinate distribution, its entropy is ≥g(s) by concavity of entropy applied to the layer decomposition and convexity of g on the averaged colored mass.

Now fix a report and the earlier coordinates' colors in the chain rule. The antitone law on the full cube still forces p_j≤p_0 in the next coordinate: compare each continuation with that coordinate zeroed and sum over the untouched suffix. Hence the entropy of all colors conditional on reports is ≥D·g(L/q) by conditional entropy and Jensen. At the largest tails the color vector is determined by the raw addresses, so H(addresses|report) is at least this. The two neighboring breakpoints containing L/q correspond exactly to cells of sizes h and h+1; their interpolation weights are the fractions of *raw addresses*, not the fractions of cells. Thus this bound equals the exact entropy cost of the construction.

This distinguishes a safe quotient of the input product from sign cancellation on a fixed input, as in the [first-return matching coefficient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63c1438ffed6321043c722941ee4dc3032d86239/notes/project11-first-return-box-mixed-characteristic-matching-cost.md). The [measured shear translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/released-measured-shear-and-canonical-carry.md) still requires knowing whether the released marks factor through any safe partition; no such factorization is established by an optimal external report.
