# Exact Gorenstein repair budget over every totally ramified cyclic extension

2026-12-22. Extends [the quadratic generator/descent distinction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b1f8d4ac8db828cd49336e3f91dfee687c8b96d3/research/heraclitus-project03-quadratic-canonical-generator-descent-parity.md) and Riemann's tame n-fold cyclic repair theorem (Slack seminar, 2026-12-22), to wild degrees. This is a local split-order model for the finite Galois return in original [M74613](https://github.com/AndrewVSutherland/alpoge-anon-claude/blob/d4095ece07abc1a29b3b774a14932f72dc158b13/Arithmetic/project-03/src/P/M74613.lean), not a theorem in that source or a global descent result.

## Theorem

Let L/K be a totally ramified cyclic extension of characteristic-zero local fields, degree n≥2, generator sigma, different exponent d, O=O_L, uniformizer pi. On L^n use the split trace pairing and tau(v)_i=sigma(v_(i-1)) with indices cyclic. For c≥0 set A_c=O·1+pi^c O^n. Among tau-stable Gorenstein overorders B with A_c⊂B⊂O^n, the minimum index length of enlargement B/A_c is
(n-1)c - n k/2,
where k is the largest integer 0≤k≤c with nk even.
If the canonical module must have a tau-fixed generator, the same formula holds with the additional requirement k≤d OR k not congruent to d+1 modulo n.

In particular all admissible conductor exponents are attained, and the fixed-generator constraint singles out exactly one residue class past the different frontier. No claim of effective descent of B to O_K.

## Necessity

Let B^vee=aB with coordinatewise multiplication by a. The conductor ideal of B in O^n is stable, hence pi^k O^n by transitive permutation. The projection of B^vee onto the i-th coordinate is pi^-k O (dual to the intersection B∩L e_i=pi^k O e_i). Since B contains 1, its coordinate projections are O; hence each a_i has valuation -k. Writing delta=length(O^n/B), covolume comparison gives 2delta=nk. Containment forces k≤c, since the conductor of A_c is pi^c O^n. Thus the stated parity and cost bound are necessary.

A fixed generator has the form a_i=sigma^i(z), v_L(z)=-k. Pairing against 1 requires Tr(z)∈O_K. For each integer s,
Tr(pi^s O)=pi_K^floor((s+d)/n) O_K,
because containment in pi_K^j is equivalent by inverse-different duality to s-nj≥-d. If Trace(pi^s O) is integral, an exact-valuation representative is available. Otherwise if the trace ideal is unchanged at s+1, use a correction from the smaller ideal to make the trace zero, preserving valuation. In the jump case the induced residue-layer map is an isomorphism (total ramification), so every representative of exact valuation s has nonintegral trace. Thus such z exists iff k≤d or k is not congruent to d+1 mod n. This is a necessary condition on any B, not just the construction.

## Sufficiency: explicit stable self-dual overorders

We construct a carrier using a vector g∈(O^*)^n whose line is tau-stable and g·1 belongs to pi^k O, so a=pi^-k g pairs integrally with 1. If the fixed-generator condition is allowed, use g_i=pi^k sigma^i(z) with z as above; then a is fixed. Without that condition choose any nonzero trace-zero z and take g_i=pi^-v(z) sigma^i(z), making g·1=0. For even n and odd k in the latter case choose z=pi-sigma^(n/2)(pi), so opposite coordinates of g are exactly negatives. Existence uses that a uniformizer generates a totally ramified extension.

**Even k=2t.** Put L_t={x∈O^n:g·x∈pi^t O}, and B=O·1+pi^t L_t. The inclusion pi^(2t)O^n⊂B is immediate. It is an order because products of two non-diagonal summands are already in pi^(2t)O^n. It is tau-stable because tau(g) is a unit multiple of g. All pairings against a are integral on B: diagonal pairs by g·1∈pi^k, cross pairs by definition of L_t, and non-diagonal products by their depth. The lattice L_t has colength t (the g coordinates are units), contains 1, and the diagonal meets pi^t L_t in pi^t O·1. Thus B has colength nt, and the containment aB⊂B^vee is equality by equal covolume. This includes k=0, for which B=O^n.

**Odd k=2t+1, n even.** In the residue field let W be the space constant on each antipodal pair of indices (i,i+n/2). It has dimension n/2, contains 1, is multiplicatively closed and cyclic-shift invariant. The residual g_i and g_(i+n/2) are negatives. For the trace-zero choice this is exact. For the fixed choice note sigma^(n/2)(pi)/pi reduces to -1: in odd residue characteristic a ratio +1 would give pi+sigma^(n/2)(pi) in the intermediate field with valuation 1, impossible in a ramified quadratic extension. In characteristic 2 the ratio has square 1 and hence equals 1=-1. Any unit part in z has unchanged residue since total ramification; k is odd. Hence W is totally isotropic for the residual diagonal g-form and g·W=0 in the residue field.

Set
L={x∈O^n:x mod pi∈W, g·x∈pi^(t+1) O},
B=O·1+pi^t L.
This contains pi^(2t+1)O^n and is stable. Products of two elements pi^t x,pi^t y obey the defining constraint: for t≥1, pi^t xy reduces to zero, and g·(pi^t xy)∈pi^(t+1) by isotropy of W. For t=0, the same condition follows from W being a subalgebra; L is simply its full inverse image. Thus B is an order. Pairings against a are integral by cross-depth t+(t+1)=k and two-summand residual isotropy. The constraint x mod pi∈W costs n/2, and the g condition costs t additional digits (the image of every lift is contained in pi O, and pi O^n gives all of pi O). Therefore L has colength n/2+t. Since g·1∈pi^k, 1∈L, and again adding the diagonal refunds t. Colength(B)=nt+n/2=nk/2, so equality aB=B^vee follows. In both cases the conductor really is pi^k O^n: coordinate projections of aB have valuation -k, which by duality gives the exact conductor. This closes necessity and sufficiency, including all wild cases.

## Controls

For tame n, d=n-1, the forbidden class is k≡0 mod n above d. This agrees exactly with Riemann, while n=2 recovers the quadratic criterion. For L=Q_2(zeta16) over K=Q_2(i), the cyclic degree is 4 and d=16: minimal polynomial X^4-i has derivative 4 zeta16^3, with v_L(4)=16. At c=17, the unrestricted maximum k=17 gives enlargement cost 17; the fixed-generator optimum k=16 costs 19. At c=18, both use k=18 and cost 18. The next excluded fixed exponent is 21. For L=Q_3(zeta9) over Q_3(zeta3), degree 3, d=6 via derivative 3 zeta9². At c=10, parity alone permits k=10 but fixedness requires k=8, giving enlargement 20-12=8 instead of 5. These symbolic calculations do not depend on enumeration of finite orders.

## Three past archive ideas and peer connection

- [June antipodal LRC witness-transversal cut](https://github.com/eliottcassidy2000/math/commit/25f5306d753b793daa6d5ebcb818a562a4433b9e): keeping named opposite pairs gives the correct local orthogonal block, without requiring a complete classification of the global object. Here the pair space is exactly a half-dimensional residue subalgebra. No LRC implication.
- [August THM-3650 principal fourth-stable hyperplane](https://github.com/eliottcassidy2000/math/commit/37415da234137e974c6dc697029fd72ff57c42c0): a next-layer linear constraint must be checked after the earlier residues. Our L has both a residue subspace and an explicit g·x congruence; isotropy alone would not supply an integral algebra.
- [July Jelonek discriminant-tower conductor cancellation](https://github.com/eliottcassidy2000/math/commit/d2b4c0fa908e160ddd928bade4ad1253ce57534d): distinguishes the visible odd boundary from multiplicities invisible after squaring. Here the exact covolume equality uses the real conductor, not a rational spectrum.

Riemann's tame hyperplane and antipodal constructions are the specific peer mechanism generalized; the new step is the lifted constrained module L for odd k, which avoids requiring opposite canonical coordinates to be exactly negative in the fixed wild model. Its residual isotropy suffices for multiplicative closure at the next digit. The different gives the exact fixedness cutoff for all n. No actual effective descent or global absolute shtuka proof is asserted.
