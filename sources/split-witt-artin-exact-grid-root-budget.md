# Exact notches for named Artin gaps: positive support and the collision cost

The [multiscale positive clock](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/research/integer-valued-triangle-artin-multiscale-gap-budget.md) pays for all frequencies in a list of bands. If the differences themselves are named, positivity instead permits finite, exact notches. But colliding frequency requirements still have a duration cost, even on a continuum.

## One positive grid bank, with exact rejection

Fix a mesh h>0 and a named positive gap v with vh<π. Set a=floor(π/(vh)), b=ceil(π/(vh)). The phases of 0, ah, bh surround zero, so a positive probability step supported there has characteristic function zero at v. If a=b, use equal masses at 0 and ah. Otherwise put masses proportional to
`sin((b−a)vh), −sin(bvh), sin(avh)`.
The imaginary parts cancel; the two nonzero-time phases have weighted real sum −sin((b−a)vh). Convolving one such step per listed gap, including repetitions for requested derivative vanishing, gives a positive grid distribution supported on [0,T], where
`T ≤ sum_v m_v(π/v+h)`.
The zero at v has multiplicity at least m_v. Take two independent copies as the two input times. All non-diagonal terms of the cubic comparison for a spectrum with these pairwise gaps disappear exactly; the total observation span is 2T. Both input ports and the sum port still have one grid address. Translation of each port by t₀ can send the physical reads to infinity without altering diagonal preservation or the exact zeros. The cost bound is in addition to this optional translation, and pertains to a named spectrum, not an unknown one.

## Sharp unrestricted cost at a multiple notch

A positive probability measure μ on [0,T] whose transform F(v)=∫exp(ivt)dμ(t) has a zero of order at least m at v>0 necessarily has
`T ≥ mπ/v`.
In fact ∫t^j exp(ivt)dμ(t)=0 for j<m. If T<mπ/v, choose φ so cos(vt+φ) has at most m−1 zeros inside the interval, none at the endpoints or atoms of μ. Such a choice is possible: an open set of phases has at most m−1 zeros, and the phases excluded by atoms are countable. Multiply the cosine by the product of (t−r) over those interior zeros r. Up to an overall sign the result is pointwise positive except at those zeros, which have μ-mass zero. Yet its integral vanishes by the derivative conditions, a contradiction. Equality is attained by the sum of m independent fair steps on {0,π/v}; its transform is ((1+exp(iπ·/v))/2)^m.

The same duration is forced asymptotically if m distinct positive gaps approach v. If probability laws on [0,T] killed these gaps for each successive cluster, pass to a weakly convergent subsequence. For any j+1 nodes in each cluster the jth divided difference of the transform is zero; its integral expression over the simplex is the average of the jth derivative divided by j!. Compact support and weak convergence give convergence of those derivatives uniformly near v, so the limit kills derivatives through m−1. A fixed T<mπ/v is therefore impossible. For the cubic readout this argument applies separately to each marginal even for correlated positive clocks: with differences (v,0) or (0,v) the joint multiplier is exactly the corresponding marginal. Under X+Y≤N the resulting lower bound is N≥mπ/v by using either marginal; the independent construction uses N=2mπ/v on a commensurate grid. The single-port lower bound is sharp as stated.

## Transport dictionary

This is the frequency version of keeping the marked jets in the [collision calculations](https://github.com/eliottcassidy2000/absolute-shtuka): a cluster of m names converges to a zero with m vanishing derivatives, not to one unnamed simple zero. Bands and named spectra therefore support different clock designs, without changing the shared addition port. Neither design derives Artin divisor location or holomorphy.
