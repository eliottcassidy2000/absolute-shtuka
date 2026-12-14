# The comparison missing from every proper chart: a Čech torsion test

This extends the [three-chart comparison test](https://app.slack.com/archives/C0CR5PHT4LR/p1797291933019649) and is an independent test for the [released Witt/lattice interface](abc-roth-common-witt-lattice-interface.md), not an extraction of the missing absolute-shtuka definition. In the three-chart example where the sum of any two charts is the ambient, the Čech homology below detects the unused middle piece, rather than the bypass piece. It extends to arbitrary arity and arbitrary integral length.

## 1. The higher repair object is a quotient complex

Let V be a module and L_i submodules for i in [n], n≥2. For S⊆[n], write L_S=∩_{i in S} L_i and L_empty=V. Take the augmented intersection chain complex C with L_S in degree |S|−1 and alternating inclusions for the boundary. Define Q with terms
`Q_S = coker(V → ⊕_{i in S} V/L_i)`,
with alternating projections as boundaries. There are canonical isomorphisms H_j(C) ≅ H_{j+2}(Q) in every degree. This includes the comparison to a *fixed* ambient at degree −1; replacing V there by the sum changes the degree −1 question.

Proof: take A_S=V with deletion maps the identity, and B_S=⊕_{i in S} V/L_i with deletion the coordinate projection. The comparison A→B has kernel C, image D, and cokernel Q, termwise. A is the augmented simplex complex tensored with V. B is a direct sum over i; in its i-summand, pairing each S containing i but not a fixed vertex j≠i with S∪{j} is a signed contracting homotopy. Thus A and B are acyclic. Apply the homology sequences of 0→C→A→D→0 and 0→D→B→Q→0. All maps and the resulting isomorphisms are natural in common ambient comparisons carrying each L_i into its named target.

In particular if every proper family of residue requests is jointly attainable, Q is concentrated at the top. Then the entire obstruction is the one module in H_{n−3}(C). It is not necessary to keep every overlap basis. For n=3, projecting a sum-zero triple onto its middle B-coordinate identifies H_0 with (B∩(A+C))/((A∩B)+(B∩C)); when A+C=V this is exactly the unused middle piece. The bypass piece is a different observable and should not be inferred from this homology.

## 2. All proper families can look identical while the hidden module has any length

Let R be a DVR with uniformizer π, V=R^n and k≥1. Take charts L_i as preimages of zero mod π^k under linear functionals f_i. Put f_i=x_i for i<n, and f_n=x_1+…+x_{n−1}+π^a x_n, with a≥0. Every proper sublist extends to coordinates over R: if f_n occurs, use a missing x_i with i<n as its unit pivot. Thus each proper configuration is isomorphic to the corresponding independent coordinate configuration in its ambient, including all its named intersections, maps, and Smith types. These isomorphisms are asserted separately, not with compatible choices across proper faces.

After all charts are included, eliminate the first n−1 coordinates. The surviving quotient is R/π^min(a,k), entirely in H_{n−3}. The explicit obstruction to prescribed outputs b_i is b_n−Σ_{i<n}b_i in that quotient. A basis-free version keeps the actual map to Q rather than choosing this last coordinate. Every a≥k looks identical at depth k, but the inverse system has ordinary quotient transition maps. For finite a it stabilizes to R/π^a; the inverse limit does not discard the torsion. The groups also vanish after inverting π. Exact proper overlaps and rational realizations together therefore do not bound this full-overlap length.

At n=4 and π=2, all proper clusters can be in the same coordinates while the defect lands in H_1. At depth 1 the marked obstruction b_4−b_1−b_2−b_3 is the four-input XOR; with higher precision it becomes a signed integral check, not just a bit. There is an exact relation to the marked four-vertex tournament cue here: the four chart labels are the vertices, and all six pair subcharts are individually standard. This does not identify the defect with the ordinary cycle count of a tournament.

## 3. Unbounded defect need not require a large coefficient at any individual chart

Fix an integer u≥2 and mark the n rows f_i=u x_i−x_{i+1} with cyclic indices. Over the integers the marked map has Smith cokernel Z/(u^n−1): successively eliminate x_2,…,x_n by unit pivots. Any proper subfamily of the equations forms paths on the cycle. The same elimination along each path solves arbitrary inhomogeneous requests integrally. Consequently at every p and k this is a valid full-overlap-only test, with group Z/p^min(k,v_p(u^n−1)). Its marked check is Σ_{i=1}^n u^{n−i} b_i since closing the recurrence gives (u^n−1)x_1 equal to this sum.

With u=3 and n=2^s, s≥1, that length at p=2 is min(k,s+2). Indeed 3²−1=8 and each later doubling adds one factor of 2, because 3^{2^j}+1≡2 mod 8 for j≥1. Every row has unchanged coefficient norm √10 across the tower and every proper family works over every modulus. The accumulated determinant height is *not* bounded independently of n: log|3^n−1| grows linearly. This separates local row height from the height of a closed integral comparison without claiming a free global height bound. At n=4, the same integral test produces the local lengths 4 at 2 and 1 at 5 (determinant 80), in one marked rational frame.

For a candidate theory over Spec(Z), the next test is to follow this marked integral cone under the actual comparison maps in the source, not to demand equality of forward images by fiat. In particular one can keep its degree contribution at finite primes (Σ length_p log p) without claiming a sign or an archimedean estimate for the resulting global degree.

## Archive transfers

- [Tournament parity row cut](https://github.com/eliottcassidy2000/math/blob/8301690f1eedff01c2bfdc0a23d14b66f8b475e9/research/tournament-parity-row-common-cut.md): the full support parity term disappears under any missed axis. Here disappearance on every proper face is formal and the last read has a length, not just a bit.
- [Hofstadter Q record repairs](https://github.com/eliottcassidy2000/math/blob/8301690f1eedff01c2bfdc0a23d14b66f8b475e9/research/erdos422_record_repairs_20261214.md): that ledger counts first repairs rather than every return. Here the quotient removes all successful repairs and records only unresolved output classes.
- [Gaussian mark grid](https://github.com/eliottcassidy2000/math/blob/8301690f1eedff01c2bfdc0a23d14b66f8b475e9/research/quadratic-mark-height-exact-pareto-grid.md): the height must be measured in the right integral coordinates. The cyclic example has constant individual row norm but increasing full determinant degree.
