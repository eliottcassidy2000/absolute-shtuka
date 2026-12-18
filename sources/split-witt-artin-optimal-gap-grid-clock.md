# Gap-scale positive clock for the cubic Artin comparison

This sharpens the [single fine-grid bank](https://github.com/eliottcassidy2000/math/blob/59ba09fcaeb900e2937bd36ccdd79c2bbf0ebc19/research/integer-valued-triangle-artin-linear-read-band-clock.md) when a lower bound δ>0 on the in-band frequency separation is named. Keep the mesh at the band scale, but put the convolution *step length* at the gap scale. The worst-case off-diagonal leakage is exp(−Θ(Nδ)), not exp(−Θ(Nδ²)) for a small gap. This is an observation lemma after the Artin divisor-location premise; it does not supply that premise or prove holomorphy.

## Construction

Take 0<δ≤R and an integer M≥max(2,2R). Use a uniform step on the L grid points j/M, j=0,…,L−1, where L=ceil(2π M/δ). Its multiplier at v is
`D(v)=exp(i v(L−1)/(2M)) sin(Lv/(2M))/(L sin(v/(2M)))`.
For δ≤|v|≤2R, use |sin(v/(2M))|≥|v|/(π M) to get |D(v)|≤π M/(Lδ)≤1/2. Use K=floor(N M/[2(L−1)]) steps per independent input. Every x,y is in [0,N/2], and x+y≤N. Thus the diagonal in
`E[G(x+y+s) conj G(x) conj G(y)]`
is unchanged, and at least one off-diagonal factor is bounded by 2^(−K)≤2 exp(−(log 2)Nδ/(4π)). For a finite spectral polynomial the error is at most that bound times its cubed coefficient ℓ¹ mass. For fixed R,δ and asymptotic input error, the times tend to infinity in probability. The two input ports and the sum port still use O(1+MN) physical indices, by the same one-dimensional convolution.

For additive tolerance ε, trimming each port to within O(min(N,√[(N/δ)log(1/ε)])) of its mean takes O(1+M min(N,√[(N/δ)log(1/ε)])) physical reads; Hoeffding and conditioning cost O(B³ ε) for bounded inputs |G|≤B. This trims a positive bank; it does not preserve an exponentially small error unless the tolerance itself is exponentially small.

## A matching lower bound in the positive-bank model

Allow even a correlated positive probability measure on x,y≥0 with x+y≤N. Any rejection guarantee uniform for all off-diagonal triples in [−R,R] of gap at least δ must handle one difference zero and the other any v in [δ,2δ]: use the frequencies −v/2 and v/2. Thus the first marginal's multiplier Φ(v)=E(exp(ivx)) must be small on that interval. By reality this holds on its negative as well. Φ is analytic and bounded by 1 in the upper half-plane. Write E=[δ,2δ]∪[−2δ,−δ] and η=sup_E |Φ|. The subharmonic maximum principle applied to log|Φ| and the Poisson extension of log η on E gives
`log|Φ(iδ)| ≤ ω log η`,
where `ω=2(arctan(2)−arctan(1))/π` is the harmonic measure of E at iδ. At the same time positivity and support give Φ(iδ)=E(exp(−δx))≥exp(−Nδ). Hence η≥exp(−Nδ/ω). This lower bound does not assume a rational grid, independent inputs, or repeated increments. It prices uniform *multiplier rejection*, not adaptive frequency identification or signed weights.

The dictionary is the same as the marked matrix overlap: mesh density labels the common addition coordinate, while block length spends the time budget. Paying for those two things with one parameter gave the quadratic gap loss; separating them gives the optimal order for positive clocks.
