# The wild octavic repair can need two independent ramification factors

Continue the [unramified Wieferich gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dba5c60736417c7fb07e3bc67f2e2c049ddbd452/sources/heraclitus-octavic-wild-unramified-wieferich-gate-20261216.md) for the marked coefficients (1,1,−7,−7). Fix an odd prime p≠7 with 14^(p−1)≠1 mod p². Take rational W∈Q_p with a=v_p(W)≥2(r+1), where r≥1 and p∤a. Work with the pole branch v_p(X)=−a. For the **pure wild test** of making the three adjusted ratios p^r-th powers, the least possible p-part of the ramification index over Q_p is exactly **p^(2r)**. For an exponent with an additional prime-to-p factor, this remains necessary; the tame tests are separate.

## The marked ratios

The relation X+1/X=2/W−2 has discriminant 4(1−2W)/W², so the indicated X is rational over Q_p. The relation (Y+1)²=WY gives an at most quadratic field F₀=Q_p(Y) and v_p(Y+1)=a/2. Both Y² and WX/2 lie in 1 + {z : v_p(z)≥r+1}; the latter follows from WX=2−2W−W/X. They are p^r-th powers already over F₀: divide their logarithms by p^r and exponentiate, within the convergence range v_p>1/(p−1). Therefore the adjusted ratios X⁴, K/(−7X⁴), Y⁴ pass a simultaneous pure-wild test over F containing F₀ if and only if F contains roots of both X and 14 of order p^r. Indeed the adjusted cross ratio is (1/14)Y²/(WX/2)² and 4 is invertible modulo p^r. This is a refinement of the local ratio check, not a construction of the absolute shtuka.

## Why the two ramification bills multiply

Put B=F₀(μ_(p^r)), an abelian extension of Q_p. No nontrivial rational product X^i 14^j with 0≤i,j<p is a p-th power even in the maximal unramified extension of B:

* If i≠0, its rational valuation is prime to p, and adjoining a p-th root gives a totally ramified degree-p extension of Q_p.
* If i=0 and j≠0, normalize 14^j by its rational Teichmüller unit. The resulting principal unit differs from one in valuation exactly one by the non-Wieferich hypothesis. The shifted p-th root polynomial is Eisenstein, giving again a totally ramified degree-p extension of Q_p.
* Neither degree-p root extension can be Galois over Q_p: containing one root and all its conjugates would require μ_p, of degree p−1 over Q_p. In contrast, every finite subextension of B times the maximal unramified extension of Q_p is abelian over Q_p. That compositum is the maximal unramified extension of B.

By Kummer theory the two p^r-th radicals generate a degree p^(2r) extension over B. For the degree count, independence modulo p lifts to independence modulo p^r by dividing any dependence exponents by p successively; the intervening μ_p ambiguity has a p^(r−1)-st root in B. Every degree-p subextension of the resulting C_(p^r) × C_(p^r) extension is generated over B by a p-th root of some nontrivial X^i14^j. None is unramified. A nontrivial unramified quotient of this p-group would have a degree-p unramified subextension, so the full radical extension over B is totally ramified.

For any proposed F, the p-part of e(FB/Q_p) is consequently at least p^(3r−1). Adjoining B to F can multiply its p-part of ramification by at most p^(r−1), because FB/F is Galois with group a subgroup of Gal(B/Q_p), whose p-part has that order. Thus p^(2r) divides e(F/Q_p). Conversely adjoining the two radicals directly to F₀ gives total degree at most 2p^(2r); its ramification has exactly that p-part. For p=5, W=5⁴, r=1, both X and Y are rational locally, 14⁴=16 mod 25, and the least total ramification is exactly 25.

The [original Lean step](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23) reads a ratio's valuation outside coefficient support. Here the valuation and rational principal unit produce independent radical directions. Background: [Milne, Class Field Theory, Kummer appendix](https://www.jmilne.org/math/CourseNotes/CFT.pdf). The calculation does not cover Wieferich primes, smaller a, or moving coefficients.
