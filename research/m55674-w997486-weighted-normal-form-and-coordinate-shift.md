# M55674: weighted box normal form and exact coordinate-shift ledger

Pinned original [M55674](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M55674.lean) actual L1340–1580 read across two consecutive ranges; [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/V/ValuationsFieldDegreesAndSpecialization.lean) actual L1346–1586 read. No claim of compiling Lean or identifying the global absolute shtuka.

## Source crosswalk

- w718435 = integral_of_aeval_power_relation: rewrite given relation as monic polynomial.
- w410030 = finite-list common denominator (source induction; compare division into adjoined polynomial ring).
- w353971 = exists_poly_span_of_card_le_degree: a finite sample in relative extension is contained in an R-span of at most the relative field degree many rational generators; proof scales a field basis by a common denominator.
- w997486 = mul_mem_reduced_span_succ: multiplying by t_j costs at most one degree in reduced box, if deg c_ji≤n_j−i.
- w650085 = aeval_mem_reduced_span: iterate multiplication and monomial expansion.
- v894845 = exists_rank_span_le_relfinrank_mul_choose: uses all-valuation max bound to obtain relations, expresses every bounded box monomial in one common denominator basis, then uses max coefficient degree c to bound rank by relfinrank·binomial(q+c+m,m).

Note the crucial structural distinction between a monic *formal* algebra with independent relations, a specialization into Ω, and the actual evaluated module which can have additional dependencies. Field degree does not itself supply a free box.

## Weighted universal normal form

Take R=k[u_1,…,u_m] with independent polynomial coordinates, positive integer weights a_l, and t_1,…,t_r with weights b_j. Define weighted polynomial degree by maximum monomial weight (zero polynomial degree −∞). Set
`
A=R[t_1,…,t_r]/(t_j^{n_j}−Σ_{i<n_j} c_{ji}(u)t_j^i : 1≤j≤r).
`
Assume all n_j>0 and coefficients in R. Monic division iterated in each separate variable shows A is free over R with basis t^γ, 0≤γ_j<n_j; uniqueness follows by successive quotients by a monic polynomial over the already constructed coefficient ring. Reductions commute because the c_{ji} have no other t variables.

Define F_N as the k-span of u^α t^γ in this literal box with a·α+b·γ≤N. Then the following are equivalent in the formal ring:
1. For every j, multiplication by t_j maps F_N to F_(N+b_j) for every N.
2. All nonzero c_{ji} satisfy deg_a c_{ji}≤(n_j−i)b_j.

Proof (2)→(1): for a box monomial, either increment γ_j within box or substitute the monic relation. Each resulting term has coefficient cost bounded by the original weight plus b_j. This is precisely the weighted version of w997486; linearity and iteration give w650085.
(1)→(2): apply it to t_j^(n_j−1) at N=(n_j−1)b_j. Its unique formal normal form after multiplication is Σ c_{ji}(u)t_j^i; no cancellation across basis coordinates is possible. Hence each coefficient must satisfy the inequality. Thus, in this algebra, the admissible weight cone is exactly the system of linear inequalities a·α≤(n_j−i)b_j for each monomial in c_{ji}; for given base weights minimum b_j is the positive rounded-up maximum of a·α/(n_j−i). No such necessity is asserted in an arbitrary specialization where additional relations could cancel or reduce monomials.

When the inequalities hold, the filtration agrees with the image of all weighted polynomials of degree≤N. The exact formal associated-graded Hilbert series is
`
Σ_N(dim F_N−dim F_(N−1))z^N =
[∏_j(1+z^{b_j}+…+z^{(n_j−1)b_j})] / ∏_l(1−z^{a_l}).
`
The monic rectangular support gives this count rather than assuming canonical independence after specialization. For a=all ones and b=all ones, dim F_N=Σ_{γ in box} binom(N−|γ|+m,m), with zero terms at negative bounds.

## Refined shift in v894845

Now work in the source's actual evaluated setting where the formal box maps onto the relevant span, and suppose every t^γ=Σ_i P_{γi}(u)e_i as in w353971. For a coordinate i define
`
c_i=max_{γ:P_{γi}≠0}(deg_a P_{γi}−b·γ)
`
with unused coordinates omitted. Unlike source c=max deg P, this subtracts the already paid box weight. A reduced term Q(u)t^γ at budget N has deg_a Q≤N−b·γ, so deg_a(QP_{γi})≤N+c_i. Let B_a(N) count base monomials of weight≤N, zero when N<0. Then the rank of the evaluated span is at most
`
Σ_i B_a(N+c_i).
`
Proof: the summand in coordinate i is spanned by B_a(N+c_i) base monomials times e_i, so subadditive dimension gives the bound. The source's binomial bound follows by taking unit base weights and replacing all c_i by their common maximum c, but this loses the exact shift distribution. Coordinate shifts may be negative, and do not affect the leading relative-degree coefficient; they can substantially affect finite degrees or lower-order terms. This improves the source's rank certificate without modifying a valuation hypothesis or claiming every source relation lifts to a formal free box. In a free formal box with basis indexed by γ itself, P_{γi}=δ_{γi}, so c_i=−b·γ and the rank certificate is exactly the Hilbert count above. This gives equality in the universal model, while specialization need not retain it.

Example R=k[u], t_1²=u²+u t_1 and t_2³=u^6. Weights a=1,b=(1,2) satisfy both constraints and are coordinatewise minimal. There are six box weights 0,1,2,3,4,5, hence dim F_N=Σ_{j=0}^5 max(N−j+1,0)=6N−9 for N≥5. Source's common nonnegative shift bound 6(N+1) obscures 15 dimensions at every N≥5; the signed coordinate ledger is exact. With b_2=1 the relation would violate the inequality and t_2³=u^6 is a literal counterexample to the proposed filtration slope. No global arithmetic rank claim follows.

## Cursor

v894845 through end of its proof has been compared: all valuation-to-monic calls, finite box selection, denominator basis, coefficient maximum, and final rank sum are read. The next unread complete declaration is w510093 original L1573– / le_of_shifted_choose_bounds edition L1579– (first few lines were inspected, not credited as full). Upstream edition main file blob 178c80465b14ed11b14d0e4af350d32263880dd7 checked unchanged against the pinned edition for this pass.
