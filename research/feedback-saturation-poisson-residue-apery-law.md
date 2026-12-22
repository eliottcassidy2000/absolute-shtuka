# Saturation-side feedback: a second Poisson residue law and an Apéry correction

This complements Gauss and [Shannon's dilute-reservoir crossovers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c60ae8ac672566a714a3150ea5471db558c7277/research/shannon-feedback-simultaneous-finite-reservoir-poisson-crossovers.md), but at the opposite end: almost every available return is taken. Only the Taylor expansion at zero matters, not the dominant pole.

Let N be the serial length, S the extra time, and B(z)=b0 C(z) with b0>0, C(z)=1+sum_(j>=d)c_j z^j, positive radius of convergence, nonnegative coefficients, c_d>0 and d>=1. Feedback weight e contributes one z^N. Write M=floor(S/N)+1, R=S mod N, w=e b0, tau=w^(-1/N). For h traversals let L=S-N(h-1)=R+N(M-h) be the time not spent on the return runway. Up to a factor independent of h its weight is
    tau^L [z^L] C(z)^h .
In particular all permissible L have residue R mod N. Assume M^(1/d) tau -> sigma in (0,infinity), with R fixed. This is the near-saturation balance w of order M^(N/d).

## General limit including a blocked residue

Put g=gcd(d,N), lambda=c_d sigma^d. A heavy pattern is a finite vector k_j>=0 over indices j>d with c_j>0. Its mass J=sum j k_j and charge D=sum (j-d)k_j. Let D_R be the least charge among patterns with J≡R mod g. If no pattern exists, the exact total coefficient is zero for all S of this residue. Otherwise D_R is a finite shortest-path distance on residues mod g, with steps j costing j-d. At each fixed charge only finitely many patterns exist.

The total rescaled weight satisfies
    sum_h tau^L [z^L] C(z)^h  ~  M^(-D_R/d) Z_R,
where
    Z_R = sum_(patterns with J≡R mod g, D=D_R)
      (prod_(j>d) (c_j sigma^j)^(k_j)/k_j!)
      * sum_(k>=0: J+dk≡R mod N) lambda^k/k! .
The full residence counts converge in total variation to the law assigning precisely the displayed weights, divided by Z_R, to each (heavy pattern,k). In particular, if g divides R, the heavy pattern is empty, and L=d times a Pois(lambda) count conditioned on d k≡R mod N. If d=1, this is a Poisson conditioned on L≡R mod N at the opposite end from the dilute result: the modulus is the runway N, not the pole order. The total weight normalization used here is after removing the common factor b0 w^(M-1+R/N).

### Proof
For fixed pattern and k of size-d terms, set L=J+dk and h=M-(L-R)/N. Assign these marks to distinct traversals. Their exact weight is
    (h falling (k+sum_j k_j)) * (c_d tau^d)^k/k!
       * prod_j (c_j tau^j)^(k_j)/k_j!.
For fixed L, h/M tends to 1, and multiplying by M^(D/d) gives precisely the stated product. The congruence and D_R are forced. For a summable uniform bound replace h by M in these nonnegative weights, then introduce a factor t^L y^D, t>1, y=epsilon M^(1/d). Total weights over all patterns are bounded by
    [1 + c_d(t tau)^d + sum_(j>d) c_j(t tau)^j y^(j-d)]^M = O(1)
for sufficiently small fixed epsilon>0, since M^(1/d) tau is bounded and C has positive radius. For each charge >=D_R+1 this gives total original mass O(M^(-(D_R+1)/d)); at minimal charge it gives a uniform exponentially decreasing bound in L after M^(D_R/d) renormalization. Pointwise convergence and these bounds give the result and total variation. If no heavy pattern can hit the residue mod g, size-d marks cannot change that obstruction.

Example: N=6 and C=1+c2 z^2+c3 z^3+c5 z^5. Odd R forces one size-three mark at minimum charge 1. The return coefficient loses a factor M^(-1/2) at this residue, and the remaining size-two count is Poisson conditioned by 3+2k≡R mod 6. A possible size-five mark does not contribute to that leading law. This is a discrete extra packet, not a correction to the pole order.

### Numeric check
For N=7, C=1+2z+4z^2+z^3, lambda=3 and R=0, the calculated TV distances to Poisson conditioned mod 7 were approximately .02612, .002920, .0002952 at M=100,1000,10000. With R=3 they were .001058,.0001141,.00001148. These are numerical coefficient checks (sum through five steps below maximum), not part of the proof.

### Three archive mechanisms
- [Keller depth-two residue saturation](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/keller-depth-two-newest-prime-residue-saturation-codex-20260816.md): the retained residue action matters even when an aggregate system looks saturated. Here it is exactly the gcd obstruction.
- [LRC14 AP84 tail clocks](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/lrc14-ap84-tail-component-phase-codex-20260629.md): two clocks coexist; here dilute arrivals and the saturated runoff use different moduli and local coefficients.
- [LRC14 aperture-comb trichotomy](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/lrc14-apex-aperture-comb-trichotomy-codex-s154.md): a surviving boundary slot changes the leading behavior. Here the minimum-charge heavy packet determines the first nonzero contribution to a forbidden residue.

A real-weight walk model at the saturation boundary, not a transfer to a pointwise Erdős problem.
