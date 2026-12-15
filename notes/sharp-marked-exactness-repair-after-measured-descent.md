# The exact distance to an acyclic chart, with marked subcomplexes retained

[Euler's filling and trimming steps](https://app.slack.com/archives/C0CR5PHT4LR/p1797294557438369) repair exactness after [marked incidence descent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/42749ecebc0a7d3237355f007720c2d6fe4f8caa/notes/simultaneous-measured-descent-with-prescribed-incidence.md). There is a sharp metric bound and an exact criterion for preserving a lower marked subcomplex even when it is *not* exact. The required complements and, for the mixed repair, the ambient contracting sections are genuine extra chart operations. They are not implied by the released rank field alone.

Use a finite graded chain complex of measured subobjects with dimension s, modular metric d, and the usual image/kernel size laws. In particular intersection is nonexpansive, and d_i on inclusions satisfies s(d_i U)−s(d_i V)≤s(U)−s(V) for V⊂U. Write Z_i(C)=ker d_i∩C_i, B_i(C)=d_{i+1} C_{i+1}, h(C)=Σ_i[s(Z_i(C))−s(B_i(C))]. Distances of tuples are sums of coordinate modular distances. An exact chart is one with all these cycle and boundary subobjects equal.

## The sharp distance lower bound uses the common intersection

For any exact W, put J_i=C_i∩W_i. It is already a subcomplex. Comparing cycles inside C to those inside J and dropping the larger boundary term gives
`h_i(C) ≤ h_i(J)+s(C_i)−s(J_i)`.
Indeed Z_i(C)∩J_i=Z_i(J); the dimension difference of these cycle spaces is at most the full coordinate difference, by modularity. On the other hand Z_i(J)⊂Z_i(W)=B_i(W), so
`h_i(J) ≤ s(B_i(W))−s(B_i(J)) ≤ s(W_{i+1})−s(J_{i+1})`.
Summing gives **h(C)≤d(C,W)**, not twice that distance. The bound also holds when W is only a completed exact object.

With relative complements inside chart subobjects, it is attained by Euler’s trim (B_i(C)⊕U_i), where (U_i) complements (Z_i(C)) in (C_i). Thus h(C) is the exact distance to exactness; no split-acyclic ambient is needed for this unmarked trim. If W was the exact invariant target at which C approximates, the resulting exact chart is at distance at most 2d(C,W) from W.

## Keep even a nonexact marked subcomplex A⊂C

A downward repair keeping A exists **iff** (Z_i(A)⊂B_i(C)) for all i. Necessity follows because a retained cycle must become a boundary and the repair lies in C. For sufficiency, choose U_i complementary to (A_i+Z_i(C)) inside C_i and take
`C'_i=B_i(C)+A_i+U_i`.
It contains A and its differential image is still B_{i−1}(C), because (C_i=C'_i+Z_i(C)). Its cycles are exactly (B_i(C)+Z_i(A)=B_i(C)): the complement contributes no cycle and the equality for (A_i+B_i(C)) follows by the modular law. Thus this constrained trim attains h(C) as well. In particular **any marked exact A can be retained without enlarging**, because its cycles are boundaries already in A. Coordinate upper bounds are automatically preserved.

## If filling is needed, fill just the marked classes

In an ambient split acyclic chart with specified contracting sections s_i on cycles, put
`e_i=s(Z_i(A))−s(Z_i(A)∩B_i(C))`.
Every exact D retaining A must add dimension at least Σe_i outside C: in degree i+1 its image must contain (Z_i(A)), and passing from the common input (D_{i+1}∩C_{i+1}) to (D_{i+1}) must supply at least the indicated image quotient.

Choose a chart complement E_i to (Z_i(A)∩B_i(C)) in (Z_i(A)), and adjoin (s_i(E_i)) in degree i+1. Its image is disjoint from the old boundaries B_i(C), so this creates no new cycles and adds exactly e_i dimensions. The enlarged complex has homology size (h(C)−Σe_i), and the marked cycles now lie in its boundaries. The constrained trim above therefore removes only (h(C)−Σe_i) dimensions while keeping A. Triangle inequality gives a total distance ≤h(C); the sharp lower bound forces equality, and the unavoidable mark quotient shows the added dimension is exactly Σe_i. This is a closest repair with the **minimum possible additions**, balancing the two operations without paying for an unmarked homology class twice.

The proof uses actual chart complements and, for dictated new boundaries, a contracting section; it does not manufacture those operators from the source. It gives an exact target for testing which subset of the measured geometry supports this form of descent.

## Archive transfers

- [Mixed decagon arm payments](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/decagon-seam-all-mixed-arm-payment-law.md): distinguish a deficit from how it is paid. Here homology determines total cost and marked cycles determine which part must be filled rather than cut.
- [The 73–151 rectangle](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/satake_schur_rectangle_73_151_20261214.md): an overlap can be charged once in the common part. Intersecting C and W before estimating avoids paying independently for all cycle and image errors.
- [Frankl's no-lift ideal face](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/research/frankl161-k3k2-upper-ideal-exclusion.md): compatibility of a projected object with a fixed lower witness is a separate test. Here the test is exact containment in the existing boundary space.
