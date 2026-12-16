# Project 04 cyclic charts: exact local precision and pooled distance

This combines the [marked spaces realizing cyclic character masks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/612409d8ad998c816536db562619a95ed3e2eca3/sources/project04-marked-cyclic-covers-any-character-mask-one-step-lag.md) and the [unknown-scale decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbeff8d30870641933e1d60cdf196dc1098170c0/sources/project04-cyclic-projective-phase-erasure-and-error-sharp.md). It keeps a single named sheet across all charts. At a local chart, the common reference scale is a unit, and the chosen section entries have calibrated unit amplitudes. A nonunit or a missing entry cannot be divided out; the claims below are for the unit sector.

## A prime-power digit only returns at its exact cyclotomic threshold

Let O be a mixed-characteristic DVR containing a primitive dth root ζ, with residual prime p, uniformizer π, and v_π(p)=E. Write d=p^a m with p∤m. At precision L≥1 let b₀ be the largest b from 1 to a with E/(p^(b−1)(p−1))≥L, or 0 if none. Then the order visible for ζ modulo π^L is exactly

    D(L) = m · p^(a−b₀).

Prime-to-p roots retain their order by separability (or the geometric sum at a root reducing to 1). For a primitive p^b-root η, the factors 1−η^j for p∤j all have the same valuation: divide by 1−η and reduce the geometric sum to j. Their product is Φ_(p^b)(1)=p. This yields E/φ(p^b) and the cutoff, including equality. The kernel is precisely the p^b₀ subgroup; there is no choice of mask or reference that can recover those labels at that precision.

For d=63 at the 3-adic cyclotomic chart with E=6, the visible orders are 7 at L=1, 21 at L=2,3, and 63 at L≥4. These are successive quotients of the *same* original labels, not independently chosen roots or independently relabeled sheets.

## One marked sheet, many charts, one pooled fault budget

Chart i uses a fixed named mask S_i, size N_i, and sees order D_i dividing d, computed above when it is a reduction chart. Its unknown multiplicative scale is allowed to vary independently across charts. Use raw label counts in each residue class, even if different original labels coincide in the quotient. The minimum number of substitutions needed to change one sheet to another, optimally aligned by the allowed chart scales, is exactly

    Δ_pool = min over primes q|d of
        Σ over i with v_q(D_i)=v_q(d)
              [N_i − max over r mod q #{j in S_i : j≡r mod q}].

In fact a displacement δ sees order h_i in chart i, so at that chart the largest possible agreement bucket is one residue class mod h_i. For any nonzero δ, some power of the translation (equivalently an integer multiple of δ) is a nonzero prime-order displacement. In every chart, its order divides h_i. This can only enlarge a maximum agreement bucket. Therefore the minimum of the sum is obtained already on a global prime-order displacement. An order-q displacement is killed in chart i unless the quotient retains the entire q-power of d; if that power is retained its local buckets are exactly the classes mod q. That proves the formula, including Δ_pool=0 when some prime power is absent from every chart. Thus noiseless pooling recovers the sheet iff lcm_i D_i=d, but noisy pooling needs the displayed sum, not that scalar LCM.

For fixed counts N_i≤d, consecutive character labels in every chart maximize this sum simultaneously for each q. The resulting exact distance is min_q Σ_{i:q fully visible} floor(N_i(q−1)/q). Allowing e erasures and t wrong reports anywhere in the pool, unique correction is possible iff e+2t<Δ_pool, with sharp necessity by erasing disagreements and splitting remaining differences between two closest scaled lists. If the scaling is constrained to arise from one height-bounded global scalar, the independent-scale model gives a lower bound on the true distance but need not give equality. The theorem does not reconstruct that global scalar.

For the 21-clock using first-digit reductions at 3 and 7, the visible orders are 7 and 3. One wrong report anywhere needs four labels at the order-7 chart and five at the order-3 chart, exactly nine in total; a single full-order unit chart needs five. For the 63-clock, a 3-adic precision-two chart and a 7-adic residue chart have visible orders 21 and 9, so noiseless pooling recovers 63. But the order-3 displacement is seen only in the latter chart and the order-7 displacement only in the former. The pooled fault criterion knows which chart can actually pay for each displacement.

This is a local comparison theorem for marked characteristic-zero sheets and their unit reductions, including wild cyclotomic collapse. It does not assert smooth reduction in wild characteristic, control arithmetic heights, or construct a global shtuka.
