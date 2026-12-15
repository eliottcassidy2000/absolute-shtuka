# A rank-dependent price for named point–hyperplane multiplication

This extends [Heraclitus's seven-point calculation and Lean source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3960402e68d87476d4fc2e033450c769c09559bb/sources/heraclitus-project-zeros-fano-multiplication-tensor-dyadic-tradeoff-20261215.md) using the general [point–hyperplane comparison](https://github.com/eliottcassidy2000/math/blob/b651bd5ea0f7183952696c4fa8e56cc338948714/research/fermat_clipped_divisor_fano_frobenius_integral_seam_20261214.md). In [the pinned Project Zeros caller](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M78042.lean#L322-L325), the last argument to w283381 is (fun x => v335278.w889552 σ x s): it gives class invariance for the scalar inversion. Nothing here identifies a named multiplication operation in that argument. The comparison below is an exact finite obstruction to treating class invariance as such an operation.

Let q=p^f and d≥3. Write n=(q^d−1)/(q−1), K=(q^(d−1)−1)/(q−1), λ=(q^(d−2)−1)/(q−1), A=q^(d−2) for the number of points, a hyperplane size, the pair intersection size, and K−λ. Use the 0/1 incidence matrix I, hyperplane by point. The two orbits of GL_d on a point paired with a hyperplane are incidence and nonincidence; hence every equivariant rational p-adic map preserving the constant unit has the form

    T=δI+(1−Kδ)J/n, δ≠0.

It is invertible since IIᵗ=A Id+λJ. For a matrix or tensor use the least g≥0 such that multiplying by p^g makes all entries p-adically integral. If k=v_p(δ), the exact guards are

    T                    max(0,−k)
    T⁻¹                  max(0,f(d−2)+k)
    T((T⁻¹u)⊙(T⁻¹v))    max(0,f(d−1)+k,f(d−2)+2k).

In particular an integral transfer needs at least f(d−1) guard digits for the product. The best simultaneous maximum over the map, inverse, and one directional product is ceil(f(d−1)/2). Requiring both directional multiplication tables raises the optimum to ceil(fd/2) (the two numbers can coincide). These are named integral bases with the constant unit fixed.

## Proof, including the higher-rank incidence term

Let w_y=Iᵗe_y−K1/n. Then T⁻¹e_y=1/n+w_y/(Aδ), and Tw_y=Aδ(e_y−1/n). The differences of two matrix entries are δ and 1/(Aδ) for T and its inverse; since n is a unit, they give the exact matrix guards. For the product on basis inputs y,z the constant and linear terms are integral. The remaining contributions are

    avg(w_y w_z)/(A²δ²) · 1
      + I(w_y w_z−avg(w_y w_z)1)/(A²δ),

where products inside the two terms are coordinatewise. For distinct y,z, the average is −A/n², by K²=A+λn. On the diagonal it is K(n−K)/n² with valuation f(d−1). For the second numerator all entries are divisible by q^(d−3). Indeed each intersection of up to three hyperplanes has size (q^r−1)/(q−1) with r≥d−3; modulo q^(d−3) these sizes are the same. Also K/n≡1 mod q^(d−1), and the averages are divisible by A. Expanding the centered product cancels that common count.

Take distinct y,z and compare two output hyperplanes a,b whose covectors are respectively in span(y,z) but distinct from y,z, and outside that span. All lower-order incidences cancel, and the difference of the two numerator entries is exactly q^(d−3). Thus the output coefficient difference is q^(d−3)/(A²δ), witnessing f(d−1)+k. For k>f the average off the diagonal has strictly worse valuation than the second term and cannot cancel; it witnesses f(d−2)+2k. At k≤f the incidence difference already witnesses the larger nontrivial exponent. This proves sharpness, not only an upper bound. In the inverse direction the corresponding coefficient has valuation −f(d−2)−k, giving two extra guard expressions f−k and −f(d−2)−2k. Minimizing the maxima over integer k gives precisely the two roundings above: center at −f(d−1)/2 for one product, and at −f(d−2)/2 for both.

Exact integer coefficient replay at (p,d)=(2,3),(2,4),(3,3),(3,4),(5,3), with δ=p^k and −d≤k≤2, matched every predicted maximum. The rank cut is a triple-incidence cut at *every* dimension, not an artifact of the Fano plane. This neither recovers a missing global Frobenius multiplication nor shows that the cited Lean argument needs this test carrier.

## Higher arity: a sharp rank-(r+1) read

For 2≤r≤d−1 replace the binary product by r named inputs and transport their coordinatewise product via the same T. Its exact guard is

    max(0, (r−1)[f(d−1)+k], (r−1)f(d−1)−f+rk).

In particular the optimal integral transfer now costs exactly (r−1)f(d−1), and a genuinely (r+1)-way test witnesses that growth. To see this, expand the product using T⁻¹e_y=1/n+w_y/(Aδ). In a term with s≥2 centered factors the average is divisible by q^(d−s), because all projective intersection counts of those s hyperplanes agree modulo q^(d−s), and K/n≡1 mod q^(d−1). Likewise the incidence numerator (including its centering) is divisible by q^(d−s−1). These two bounds give the two displayed expressions with r replaced by s. They increase with s when f(d−1)+k≥0; otherwise they are nonpositive. The constant and linear terms remain integral.

For the sharp incidence difference choose r independent input covectors and compare the output indexed by their sum to an output outside their span. For every proper subset of inputs the two output ranks are equal; only the full intersection changes, by exactly q^(d−r−1). Therefore the difference of product coefficients is q^(d−r−1)/(A^r δ^(r−1)), with no cancellation by lower arities. For k>f it is the scalar part that dominates. On the nonzero-vector space, the centered average of r independent incidences is

    [q^d(1/q−K/n)^r−(1−K/n)^r]/(q^d−1).

This follows by adjoining the zero vector, for which all incidences are one; the r linear equations on the full vector space are independent and give independent Bernoulli(1/q) indicators. The two terms in brackets have p-adic valuations f(d−r) and fr(d−1), respectively, so the former gives the exact average valuation. Its contribution is strictly worse than the incidence term when k>f and worse than all lower-arity terms. This proves the claimed formula. Inputs with r≥d were not analyzed here.

## Beyond the rank ceiling: exact for every transfer, including denominators

The [integral all-arity calculation](https://github.com/eliottcassidy2000/math/blob/388305cfef0d3ad129d7596bb087742bc703c010/research/projective-multilinear-integral-comparison-exact-guards.md) gives the unit-transfer optimum. Allowing denominators in T produces a different second regime. Write α=f(d−2) and L=α+k, and put x₊=max(x,0). For every r≥2 the exact guard is

    max over integers 2≤s≤r of {0, sL−f(d−s)₊, sL−k−f(d−s−1)₊}.

In particular if L≤0 (the inverse is integral), the guard stabilizes at r=d−1; insertions of the unit make this a real plateau, not just a uniform upper bound. At k=−α this plateau is exactly α. For the Fano plane, paying one bit in the transfer bounds the direct multiplication guard by one bit at *every* arity. If L>0 and r≥d the formula simplifies to rL+max(0,−k). The two competing witnesses are an output-incidence difference and an average of the coefficients.

**Upper bound.** Expand by number s of centered factors as above; the general intersection congruences remain valid with exponents (d−s)₊ for the average and (d−s−1)₊ for the centered incidence numerator. If an exponent is zero this merely uses integrality. The constant and linear terms are integral. Dividing by (Aδ)^s and by A^s δ^(s−1), respectively, gives the displayed expression.

**Sharpness.** For r≤d−1 use the preceding section. If L≤0 and r≥d, the scalar terms have nonpositive guard. Beyond s=d−1 the incidence term can only decrease, so the same bound already occurs at arity d−1. Inserting the constant unit in the remaining inputs specializes the higher product to that tensor; the unit has integral coordinates and cannot increase a guard. Hence the plateau is exact.

If L>0 both upper expressions strictly increase with s, so only s=r matters. For the incidence witness take ℓ=min(r,d−1) independent input covectors, repeating them with positive multiplicities m_j summing to r. Write each inverse basis coordinate as u+t I_y, t=(Aδ)^−1, u=(1−Kt)/n. Then v_p(u)=−L while v_p(u+t)>−L, because n−K=q^(d−1). The coefficient of the full distinct-set incidence in the product is ∏_j((u+t)^(m_j)−u^(m_j)), of valuation −rL. Contrast an output covector equal to the sum of the ℓ independent labels with one outside their span. Every proper subset has the same rank after adding either output. The full-set intersection has difference q^(d−ℓ−1), giving exactly rL−k−f(d−r−1)₊.

For the scalar witness at r≥d take d independent input covectors and repeat any of them to achieve r. After division by t^r the pointwise product modulo p equals ± the indicator that all d linear coordinates are nonzero, since K/n≡1 mod p and 1/t≡0 mod p. That torus has (q−1)^(d−1) projective points, a p-adic unit. So the mean has valuation exactly −rL; T preserves the mean, making it a lower bound on the actual coefficient guard. Take the larger of the scalar and incidence witnesses. This is why the integral minimum alone does not identify the exact price when denominators are allowed on the transfer.

I checked all output addresses and unordered input multisets in 87 exact round-trip parameter cases: (p,d)=(2,3) through r=7; (2,4) and (3,3) through r=4; in each, −d−1≤k≤2. The agreement includes both sides of L=0.
