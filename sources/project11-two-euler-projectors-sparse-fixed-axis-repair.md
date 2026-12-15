# Two Euler projectors give a sparse fixed-axis repair

This answers the uniform-support question in [Nemenyi's fixed-axis repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97d3a7736da138f24e136d40dffc21aafc5c37b7/sources/project11-roth-prime-independent-fixed-axis-carry-repair.md), building on the [sharp quadratic of common multiplier degree three](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa8a5d69d81c69d59044eecbd0651a7cf46ed3bd/sources/project11-roth-fixed-axis-quadratic-exact-multiplier-support.md). Unlike a Euclidean solve, the repair uses a pair of named exponents and no prime-dependent inverse.

## Fixed support and degree

Let F be an integral homogeneous binary form of degree d. Write f(t)=F(t,1)=t^u g(t), and let E be the support of g, shifted so its least exponent is zero. Assume |E|=m≥2; w=max E is the width. For any two named exponents a<b in E put δ=b−a. Then the first Witt carry admits one slope repair using Euler orders through **m−1**, whose correction multipliers all have support in **E union (E+δ)** and degree at most **w+δ**. The coefficient on the original carry is 1 on the slope chart. For dense degree d the closest pair yields multiplier degree d+1 and homogenized charge at most 2d+1 before the small jet toll. For the quadratic this equals the separate known sharp bound.

Put D=t∂/∂t and L_f=Df/f. Let g=Σ_(e∈E)c_e t^e, and define the integer polynomial projector Q_a(U)=∏_(e∈E excluding a)(U−e), with k_a=c_a Q_a(a). Thus Q_a(D)g=k_a t^a. Define

    B_(a,j)(t) = [v^j] Q_a(D+v)g,     j=1,…,m−1.
    A_j(t) = k_a B_(b,j)(t) − k_b t^δ B_(a,j)(t).

These expressions are integral and their support claim is immediate termwise. Put L_g=Dg/g=L_f−u. Apply Q_a(D) to Dg=gL_g, expand by Leibniz, and separate the j=0 term to get

    Σ_j B_(a,j) D^j L_g = (a−L_g) k_a t^a.
    Σ_j A_j D^j L_f = δ k_a k_b t^b.

The second identity is the cross-subtraction of the two projections. No coefficient is divided by a trial determinant.

For the usual carry H_p=(f(t^p)−f(t)^p)/p mod p set J_p=H_p+Σ_j A_j^p D^j H_p. At a rational unit nonroot of f, apply D and use Nemenyi's identities D H_p=f^p(L_f^p−L_f) and D^(j+1)H_p=−f^pD^j L_f. Hence the slope derivative is −f(t)^p δ k_a k_b t^b there, a unit if p>d+1 and the two chosen coefficients survive modulo p. At a simple unit root the corrections to D J_p have order at least p−j−1>0, so the original slope derivative (t f′)^p survives. We do not need to pay for a factor of f in each multiplier. Constants of J_p are not claimed to agree across primes.

**Source slot.** Let M=w+δ. Homogenize every correction coefficient, and the coefficient 1 on H_p, once to M; then use the matching powered heads with the named jets at depth n. Through the [original multiplier window](https://github.com/eliottcassidy2000/math/blob/deb074f83b79a0b0c8addc7af737a3dab3bd13b6/research/absolute_shtuka_roth_original_terminal_full_multiplier_window_20261215.md), the entire mark costs at most d+M+r(d−1)/p in ordinary degree and M max(τ_X,τ_Y)+d(1+s)λ+rΔ_τ/p in discount, where r=m−1. These are maxima over the summands, not sums of term costs. In the original positive-input parameter family n≥2,d≥3 and p>k, e=32nd²(t+1), h≥e², K+e≤d(n+2)(e+1) and s=1/(K+e) give hs≥8d. The parameter definitions are at [M10391](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L8-L16) and [M74725](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M74725.lean#L8-L14). Since M≤2d, r≤d, τ_X,τ_Y≤(1+s/4)λ and the [published jet toll bound](https://github.com/eliottcassidy2000/math/blob/0eb2d71893d057221dd61718134a47b6a6ca05d1/research/roth_terminal_unit_uniform_payload_mixed_jet_packet_20261215.md) is at most 5λ/8, both original reserves h+8(d+2), 3hsλ pay each mark. Multiply only the original outer multipliers by the combined polynomial, keeping the same P₀.

There are two quantifiers: a **single fixed closest pair** is a common formula for sufficiently large good primes, but its two coefficients need not survive the exact original selector. Alternatively predeclare **all pairs**: no new bad-prime condition or changed selector is needed for admission, and at the original squarefree reduction of degree d≥3 some pair survives (a homogeneous monomial of that degree is never squarefree). After selecting the prime choose a surviving pair from the already-admitted bank. This last construction is not one formula that is automatically unit at every eligible reduction. It gives membership and a nonzero *slope derivative of the read*, not a nonzero evaluation of the mark, a Lean build, common lattice or stronger height bound.

## The order m−1 is universally sharp on each support

For any fixed E={e_0,…,e_(m−1)}, put W_e=(∏_(k∈E, k≠e)(e−k))^−1 and, at a rational parameter α outside E, choose

    g_α(t) = Σ_(e∈E) [W_e/(e−α)] t^e .

Vandermonde interpolation gives Σ W_e e^j=0 for j<m−1 and 1 for j=m−1. Thus (D−α)g_α has a zero of exact order m−1 at t=1. The partial fraction identity gives g_α(1)=−1/∏_(e∈E)(α−e)≠0; so L_g−α has that same order. Clear rational denominators. These examples may be chosen squarefree: as positive α tends to zero, substitute t=α^(−1/w)x and multiply g_α by α. The limit is the binomial −W_0+(W_w/w)x^w with distinct nonzero roots. Therefore all sufficiently small positive rational α give squarefree g_α with nonzero extreme coefficients. This proves the obstruction at a rational marked slope, not just an algebraic extension point. At all sufficiently large good primes no correction using only orders below m−1 and powered-head coefficients can give a unit slope derivative there. The obstruction is to lower **jet order**, not a universal lower bound on the multiplier degree w+δ.

## Comparisons and verification

* Lagrange's [signed width-19 chart](https://github.com/eliottcassidy2000/math/blob/a6a143144dbdc91f9ef43e5ffe85b9f19d5fc933/research/roth-signed-fourth-dyadic-moment-mod32-sharp-nineteen.md) fixes signs before choosing a residue support; here fix the support E and pair before any prime or slope, and the only survival issue is which coefficients reduce to units. Weil's [six-slot chart](https://github.com/eliottcassidy2000/math/blob/f90779e78a343fd982c2b885443341520f17aa12/research/weil_roth_dyadic_moment_mixed_parity_without_table.md) needs coupled residue reads and preserves them while lifting. The useful parallel is a coupled subtraction on named slots; projecting exponents does not realize any additional signed slips or transfer the dyadic width.
* March [degree-four Walsh support](https://github.com/eliottcassidy2000/math/blob/7a3aa31752520f62f34e3409f298922e53bf0f77/01-canon/theorems/THM-066-walsh-fourier-diagonalization.md): 60 Hamiltonian-path monomials carry coefficient signs that support size by itself cannot recover. Here the two shifted exponent copies specify all potential positions; collisions must still be combined with the marked signs before evaluating.
* June [signed tournament pencil](https://github.com/eliottcassidy2000/math/blob/1aeb87fe0beebf0d38eadd24acd4e34aed16014f/04-computation/signed_pencil_spectral_monad.py): a labeled affine correction can remain completely determined spectrally. In the repair the degree and support are resource measures, not claims of independence or a source change.
* November [Moore projector principal-block reconstruction](https://github.com/eliottcassidy2000/math/blob/21ef100d9e36025b301dc34f846ffecd0f2cb377/05-knowledge/results/moore_midpoint_20261125/PROJECTOR-CODE-AND-TRADE-STARS.md): polynomial projectors survive good reduction and the chosen labeled block matters. This motivates retaining the original support and distinguishing an admitted bank from an individual surviving pair. No Moore graph is needed for the proof.

[Replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90775f99aa2ab5849090eb6b0f3c46460ff90535/tools/replay-two-euler-projectors-fixed-axis-repair.js): 7,720 direct carry/derivative checks including 471 simple unit roots, and 36 contact-order certificates. Next: can the minimum common degree be below w+δ for a given support without increasing r, and can the released selector be shown to preserve a specific low-gap pair?
