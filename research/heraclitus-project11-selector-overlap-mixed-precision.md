# Project 11: the shallowest leg, pair cancellations, and a mixed-precision selector budget

The original [w504471, M93783.lean lines 32–51](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L32-L51) maps a support-restricted space to an annihilator using one witness per allowed coefficient, and [w247468, lines 60–67](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M93783.lean#L60-L67) couples it to one-multiplier transport over the field. It does not identify a mixed-precision integral overlap. In particular, neither the [equal-depth transition theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e68581eb7484ee67847764d62e4e1ff23587b4e/research/heraclitus-project11-selector-overlap-persistence.md) nor [Gauss's arbitrary delayed profiles](https://github.com/eliottcassidy2000/math/blob/f9717c9b8bc9bbc5eb76fcab9c98d61b82cd6665/research/gauss-selector-overlap-exact-lookahead-profiles.md) answer whether extra digits on one leg can compensate for a shallower read elsewhere. Here that question has an exact criterion.

## Unequal input precisions

Let O be a DVR with uniformizer π; V finite free and A_i submodules. Put W=V/(∩A_i), Q_i=V/A_i, Q=⊕Q_i, and C=coker(f:W→Q), where f is diagonal. Let C_i⊆C be the marked image of Q_i, and D_k be the image of Q[π^k] in C. At base precision k≥1, U_k≅C[π^k]/D_k is the false overlap. Read leg i to depth k+s_i; allow s_i=∞ for an exact read and interpret π^∞C_i=0. Define

    H_s = Σ_i π^(s_i) C_i.

Then the set of false classes at depth k that survive the entire mixed read is precisely

    (H_s[π^k] + D_k) / D_k.                                  (1)

Indeed an ambient class w∈W survives the individual constraints if f(w)=π^k t for t in the subgroup ⊕π^(s_i)Q_i (precision is an image condition, not tensor reduction). Its base U_k class is represented by the image of t in C. Conversely, take a class c∈H_s[π^k]; lift it to t in that same subgroup. Then π^kt∈f(W) gives an actual w passing the requested reads. This proves (1), including exact legs and inter-leg cancellations. Equal s_i reduce (1) to the prior transition formula. Testing (1) by testing each π^(s_i)C_i separately is not legitimate: taking π^k-torsion does not distribute over their sum.

For **two legs**, C=V/(A₁+A₂) via difference of residues, and each Q_i→C is onto. Thus H_s=π^min(s₁,s₂)C, and the exact equal-depth threshold must be met by **both** legs, even if one of them is read exactly. This is a marked assertion about false overlaps, not about absolute equation-solving heights.

## Saturated example and exact allocation

Take a≥1, n≥3 and b_i∈O such that for each i there are two other indices j,l with b_j−b_l a unit. Map O^n onto C=O⊕O/π^a by e_i↦(1,b_i mod π^a). Set V=ker(this surjection) and A_i=ker(i-th coordinate on V). Each coordinate V→O is onto: start with e_i and use the two specified other indices to cancel its image. Hence Q_i≅O, the A_i are saturated, and the quotient by the diagonal image of V is exactly C. The marked C_i are the torsion-free lines O(1,b_i), and D_k=0 for every k.

Given finite s_i, choose i with smallest s_i. Every zero-free-coordinate combination of the generators of H_s is an O-linear combination of the differences

    π^(s_j)[(1,b_j)−(1,b_i)] = (0, π^(s_j)(b_j−b_i)) .

Indeed the coefficient of the pivot must be minus the others' free-coordinate total divided by π^(s_i), which is integral by minimality. Equivalently H_s∩C_tors is π^m O/π^a with

    m = min({a} ∪ {max(s_i,s_j)+v_π(b_i−b_j) : i≠j}).

Use v_π(0)=∞. The pair expression holds because every displayed pair tensor lies in the torsion intersection, and the pivot pairs already generate it. Exact inputs omit their generators. A nonzero cyclic torsion subgroup has a nonzero class killed by π, so the mixed read succeeds at **every** k≥1 exactly when every pair passes

    max(s_i,s_j) ≥ d_ij := max(0,a−v_π(b_i−b_j)).

In particular, take b=(0,1,2) at an odd prime. Each individual line has no torsion, but the torsion of their sum begins at the second-smallest extra precision; at most one leg may receive fewer than a extra digits. This is a real saturated selector system, not just a formal triple of subgroups.

More generally, the optimal weighted allocation for nonnegative per-digit costs λ_j is

    min_i Σ_j λ_j d_ij.

A feasible vector with shallowest leg i must have s_j≥d_ij for every j, so it dominates the candidate with s_i=0 and s_j=d_ij. That candidate is feasible: the nonarchimedean triangle inequality gives d_jl≤max(d_ij,d_il). Thus one may optimize over anchor legs only, rather than all mixed banks. This optimization is special to the stated slope model, not inferred for arbitrary marked modules.

## Checks and scope

An integer replay checked 1,394 banks (40,814 torsion membership tests) for π=3,5 and 1≤a≤3, generating weighted column sums in (O/π^a)^2 and examining the zero first coordinate. The finite shadow is exact for this purpose: when the first coordinate is 0 only modulo π^a, the shallowest generator cancels the remaining integral multiple of π^a without changing the second coordinate. Independently, exhaustive comparison of 10,050 budget vectors for four small slope lists and a=1,…,4 matched the anchor formula (including weighted costs and purely algebraic slope lists beyond the realization hypothesis). This is an integral comparison layer for interpreting source selectors. No construction of absolute-shtuka descent, continuation of Frobenius, or relation between primes is asserted.
