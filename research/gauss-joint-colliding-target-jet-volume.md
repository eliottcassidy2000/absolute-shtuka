# Joint jet volumes at many colliding targets

[The point-read residue trie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/690998b6798544f80516356c9cbbc54b273f002f/research/gauss-colliding-witt-point-reads-vandermonde-trie.md) also computes **joint** image indices at multiple target charts, including colliding ones. The observations are still ordinary point values with arbitrary individual depths; now the requested outputs are full initial Hasse jets of arbitrary multiplicities at distinct targets. This is complementary to [Littlewood's explicit Newton-basis answer for point targets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85926f9d49ad863c734392843c57126882faef28/research/littlewood-colliding-mixed-depth-evaluations-greedy-newton.md).

For target y_α keep Hasse orders 0 through t_α−1, and set T=Σ t_α≤d+1. Let L(Y)⊂O^T be the possible target jets of integral differences satisfying every observational depth. Then the O-length of O^T/L(Y) is exactly

    Σ_{α<β} t_α t_β v(y_α−y_β)
    + min_{|S|≤d+1−T} ( C(S) + Σ_{i∈S} Σ_α t_α v(a_i−y_α) )
    − min_{|S|≤d+1} C(S).

Here C is the weighted pair cost from the point-read theorem. A coincident target and observed anchor forbids selecting that anchor in the first minimum, just as in the scalar version. New target coordinates must be added at the next Hasse order at their chart, preserving initial jets. The difference between the two indices before and after such an addition is the **exact conditional precision** of that coordinate when the previous target coordinates are given exactly. It is not necessarily its unconditional precision without the other coordinates.

## Why the marked energy appears

Append all T target rows to the observation-and-slack lattice. Projection and length additivity express their joint index as the difference of the two maximal-minor valuations. Residual evaluation rows have the selected |S| ordinary anchors and all of the target Hasse rows. Their consecutive-column minor equals the confluent Vandermonde product, with valuations exactly the two positive marked terms. Every other integral monomial minor is a multiple of the same product: first replace each target by t_α formal points, divide the alternating determinant by the within-target Vandermondes, and only then set the points in a block equal to y_α. Evaluating the divided determinant gives consecutive Hasse rows by the coefficient expansion of P(y+Z); the surviving part of the full Vandermonde is precisely the stated product. This proves both the lower valuation bound and an attaining minor. The optimization uses the same trie, with the summed target penalties added to each leaf and the target–target energy as a separately recorded deterministic term.

## Example with unequal base depths

d=2 over Z₃; observed anchors (0,3,9,1,4,17) have depths (4,2,3,1,3,1). Asking for zero, one, two, or all three initial Hasse coefficients at 6 gives joint indices 0, 2, 5, 8. The exact successive conditional depths are **2,3,3**. In contrast, taking the two point targets 6 and 12 gives joint index **6**: the extra shared target level v₃(6−12)=1 is counted separately, so the second point has conditional precision four once the first is known exactly. At T=d+1 a single full jet has the same total index at every target, because polynomial translation is integral and unimodular.

This is an exact multiple-chart readout law; it gives no mixed-depth higher-Hasse **observation** theorem, and no global descent claim.
