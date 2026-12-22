# Wild relative selfpaired chain rings: full odd-collar census by hyperbolic peeling

2026-12-22, Heraclitus. This completes the remaining square-character/odd-tame-order census in the accepted weak-wild odd half-collar model, extending the [weighted free reciprocal sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a52e63012056eef11f8b51aa17b64fe39113eaa/research/heraclitus-project03-odd-wild-relative-paired-integral-weighted-smith-census.md), [tame relative square sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a2317e572d4f794903d3cac340a579a3a8931548/research/heraclitus-project03-weak-wild-odd-relative-tame-all-character-census.md), and [Parmenides's wild middle-trace equivalence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/548ce7163359a16033ce9dd527570f82bc56f91d/research/project03-wild-relative-frobenius-middle-trace-equivalence.md) for existence/field type. Does not classify other orders or construct a global absolute shtuka.

## Selfpaired chain recurrence

Let R=F_q[t]/t^P with P odd and involution t*=-t, coefficient involution either identity (symmetric residue) or nontrivial quadratic (Hermitian residue). Use a perfect Hermitian R-form of even rank k with split residue type. Let C_P(k,q) count all R-submodules L with L=L^perp, no freeness restriction. Let I_r(k,q) be the number of r-dimensional isotropic residue subspaces. In the symmetric split case I_1=(q^(k/2)−1)(q^(k/2−1)+1)/(q−1). In the Hermitian case q=Q² and I_1=(Q^k−1)(Q^(k−1)+1)/(q−1). In both cases I_0=1 and I_r(k,q)=I_1(k,q)I_(r−1)(k−2,q)/[r]_q with [r]_q=(q^r−1)/(q−1), by double-counting line flags and orthogonal quotient. Set C_P(0,q)=1, C_1(k,q)=I_(k/2). For P≥3,

`C_P(k,q)=Σ_(r=0)^(k/2) I_r(k,q) q^([(P−2)rk−(P−3)r²]/2) C_(P−2)(k−2r,q).` (1)

The contribution at r is exactly the count of L whose image modulo t has dimension r. When the selfpaired factor is the named trivial LINEAR residue block with q=p needed for the physical digits, multiply each term by p^(2k−2r); denote this weighted selfpaired count by V_P(k,p). At P=1 set V_1=p^k C_1.

### Derivation of (1)
For chosen residue image A of dimension r, pick a primitive isotropic free summand F of rank r in L reducing to A. It exists by lifting a basis of A inside the isotropic L. Count all such F in the ambient space. One Grassmann lift step from t^i to t^(i+1) has q^{r(k−r)} possibilities before the isotropic condition. Its linear correction maps onto the permitted r×r pairing error: the residue perfect pairing gives arbitrary first variations paired with A, and symmetrizing/antisymmetrizing (or Hermitian adjoint) is onto because 2 invertible. In the symmetric residue case the number of constraints is r(r+1)/2 for even i and r(r−1)/2 for odd i; the sign comes from t*=-t. In the quadratic residue case the Hermitian or anti-Hermitian constraint space has size Q^(r²), independent of i. Since P−1 is even, total free lift count per A in either case equals q^[(P−1)(r(k−r)−r²/2)]. This is the literal additive deformation count, not a smooth-Grassmann assertion ignoring the wild involution.

Split a hyperbolic plane at each primitive generator by finding a dual basis using perfectness, then clearing the dual Gram via halving its Hermitian matrix. Thus F^perp/F is nondegenerate rank k−2r with split residue. In this quotient L/F has zero residue image, so lies in t times the module and contains t^(P−1) times it by selfduality. Divide by t and quotient the last layer. The induced R/(t^(P−2)) form differs by a scalar −1 from multiplication by t and its adjoint; this preserves isotropy and splitness. The resulting selfdual submodules are exactly C_(P−2)(k−2r,q).

We have so far counted (L,F). For any such L, choose its above hyperbolic decomposition; L=F⊕L_0, where |L_0|=q^[P(k−2r)/2] by perfectness and selfduality. Any other free rank-r F' inside L reducing to A is the graph of a unique homomorphism F→L_0, because projection to F is invertible modulo t and hence invertible. Every such graph is isotropic since L is. Thus divide by |L_0|^r. The exponent simplifies to that in (1). For the weighted count, selfdual Smith lengths satisfy λ_i+λ_(k+1−i)=P (as L^perp has complementary Smith lengths). In particular the number of chains of length P is r, the number of nonzero chains k−r. Both of the actual boundary eigenspaces then have dimension k−r. Weight p^[2(k−r)], as claimed.

## Translation to the actual cyclic modules

Write f=k P n (P=p^b, p∤n); keep σ and H=τ^k. In the residue trace form the wild operator is U=H^n, order P; t=(U−1)/(U+1) has t*=-t, denominator a unit, and generates exactly the same length-P nilpotent ideal. The tame primary coefficient fields come from the semisimple part of H. The underlying module on each primary is free rank k over F_q[t]/t^P by the relative normal-basis cycles. For a selfpaired primary its trace form has a unique corresponding perfect R-Hermitian form: use the nondegenerate Frobenius functional Λ(r)=Tr_Fq/Fp(coefficient of t^(P−1) in r), invariant under * since P−1 even. Define B_R(x,y) by Λ(s B_R(x,y))=B(sx,y) for every s∈R. Perfectness, linearity and involutive symmetry follow directly from this identity and the adjoint of the action. R-stable orthogonality for B is exactly orthogonality for B_R. The residue pairing of B_R is its middle-layer form up to scalar, via the middle trace equivalence. Thus ordinary selfpaired nontrivial factors have Hermitian residue type, and the trivial linear factor has symmetric trace form.

The wild odd length cannot repair a nonsplit symmetric residue block (the middle trace equivalence). For n even every square-in-μ_n character is therefore excluded by the previously proved determinant gate (including irreducible quadratic square roots). Nonsquare twists were already counted exactly in the free-sector note.

For n odd every γ∈μ_g, g=gcd(n,p−1), is a square in μ_n with square root in F_p. As in the tame calculation multiply by a relative α-eigenunit, α²=γ^(-1), to change the twist into ordinary reciprocity. The one linear selfpaired block forces k even; write k=2r. The other nontrivial selfpaired factors have the Hermitian recurrence. The residue midpoint splitness on the linear block is determined by the trace form on E=F_(p^k) (a scalar n or a sign does not change its splitness in even dimension).

## Complete integral count for n odd, including the new trace threshold

Notation: T and U as in the [weighted free-sector note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a52e63012056eef11f8b51aa17b64fe39113eaa/research/heraclitus-project03-odd-wild-relative-paired-integral-weighted-smith-census.md), with U the endpoint weight excluding p^k. On the n-tame ordinary reciprocal factorization let
`J=∏_(paired Q,Q') T(k,P,p^deg Q) · ∏_(nontrivial selfpaired Q) C_P(k,p^deg Q),`
where C uses the Hermitian involution for these latter factors. Define C_s=C_P(k,p) with symmetric split residue, V_s=V_P(k,p), and S=(p^r−1)(p^(r−1)+1)/2. If k odd, count zero.

For fixed nontrivial γ the two physical boundary digits correspond to the linear reciprocal pair (1,γ^(-1)) in the TWISTED coordinates; after untwisting it is one of the ordinary LINEAR paired factors. Replace precisely that factor T(k,P,p) by p^k U(k,P,p); the selfpaired symmetric factor stays C_s. There is no trace condition since γ≠1. Thus for each such γ the count is

`p^min(b,l) · [(p^k−1)/2] · p^((k−1)l)/(p−1) · C_s · (J/T(k,P,p)) · p^k U(k,P,p).` (2)

For γ=1 the relevant physical pair collapses to the symmetric selfpaired block, so replace C_s by V_s. Write s=max(0,l+1−b), and c_s=(p^k−1)/2 for s=0, c_s=S for s≥1. For b≥1 the count is

`p^min(b,l) · c_s · p^((k−1)l−max(0,s−1))/(p−1) · V_s · J.` (3)

For b=0 use the tame trivial formula (equivalently take s=l+1; p=3,l=0 uses the prior exact incidence compensation).

To verify the new threshold, fix the target character ρ lifting γ=1. In a relative integral normal basis over the fixed unramified degree-k ring, v has geometric coordinates, with first coordinate c. Its relative trace equals c times the common unit trace of a normal basis vector times Σ_{j=0}^{Pn−1}ρ^j. The residue of c times that unit equals v_0 in E, because γ=1. The geometric sum has truncated p-adic valuation min(b,l+1), by LTE including ρ=1. Consequently the base trace restricts the normalized c to Tr_E(c)=0 mod p^s. If s=0 (depth l+1≤b), every split coefficient is allowed; if s≥1, precisely S nonzero split residue coefficients have trace zero, and each has p^[kl−(s−1)] lifts. Free target-unit normalization removes (p−1)p^l. For p=3 the w compensation is ZERO in the wild relative case b≥1, since w is a genuine H-fixed residue vector in E and Tr_F/Fp(w)=Pn Tr_E/Fp(w)=0. This is a sharp trace-window transition, not an assumed lift. The number of character lifts is p^min(b,l). All boundary eigenspaces are actual (not automatic freeness), counted in V_s or U as appropriate. This proves (2),(3).

Example p=3,k=2,P=3,n=1 (f=6, relative order3): C_s=8 and V_s=216, with r=0,1 counts 2,6. Formula (3) gives **432** full relative collars at l=0, **1944** for every l≥1. No nontrivial γ here. The full Frobenius count at f=6 is only 24 then 72, respectively.

## Direct checks and archival transfers

Rank-two exact polynomial Hermite enumeration of lattices containing t^P R², with basis (t^a,u),(0,t^c), a+c=P, deg u<c, checked literal hyperbolic form with t*=-t on both columns. For q=3,5,7, P=1,3,5, verified respectively counts C and weighted V:
q=3: 2/18, 8/216, 26/810;
q=5: 2/50, 12/1500, 62/8750;
q=7: 2/98, 16/5488, 114/43218.
For Hermitian residue Q=3, P=1,3,5: C=4,40,364. Q=5 P=1,3: 6,156; Q=7 P=1:8. All checks match (1); higher ranks and the integral trace-window statement follow from the proof. No assertion of literal mixed-characteristic brute enumeration of all such collars.

* [October inverse-sheet hyperbolic trace packet](https://github.com/eliottcassidy2000/math/blob/db9682fa7585db97c9bfe408819a3cb5c4ab0bfd/05-knowledge/results/inverse_trace_lattice_20261020/TRACE_HYPERBOLIC_PACKET.md) detects an integral pairing that scalar cancellation conceals; here the Frobenius functional creates an actual chain-valued form whose middle trace determines the residue class.
* [Heron prime-power line lifts through a marked flag](https://github.com/eliottcassidy2000/math/blob/db9682fa7585db97c9bfe408819a3cb5c4ab0bfd/research/scalar_quadric_heron_prime_power_line_lifts_20261215.md) separates an integral hyperbolic-plane quotient from determinant-only counting; our free-summand peeling requires the same literal orthogonal quotient, now with t*=-t.
* [Petersen ternary Golay marks versus integral orthogonality](https://github.com/eliottcassidy2000/math/blob/db9682fa7585db97c9bfe408819a3cb5c4ab0bfd/research/petersen-two-golay-marks-nine-integral-orthogonality.md) shows that the residue self-dual code does not supply an integral self-dual lift at arbitrary precision. Our alternating lift constraints and graph-count division give exact integral correction in the specified chain ring.

Together with the previous paired sector this is a finite recursive algebraic classification of actual odd exceptional weak-wild half-collar orders for arbitrary relative Frobenius powers. It is not a classification of unrestricted orders, proof of source norm descent, or global arithmetic gluing.
