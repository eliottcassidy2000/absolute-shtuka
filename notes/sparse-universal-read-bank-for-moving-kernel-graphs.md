# A residue-size-independent sparse bank for universal lower marks

[Euler’s dual decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1797295106455359) trades enumeration of graph maps for enumeration of target functionals. There is also a sparse **primal** bank with number of reads independent of both the residue size and the nilpotent depth. It works for arbitrary mixed chain lengths and skew kernels, including the [mixed counterexample](universal-lower-marks-for-moving-kernels-on-equal-chains.md).

Let R=O/π^m be a finite DVR quotient. In an optimal-graph split U=P⊕B let K[π]=B[π], and let P have s cyclic source summands of lengths l_j and B have b cyclic output summands of lengths e_i. The optimum upper trims are all graphs of f:P→B. For each output row i allow **only**:
- the zero row; or
- one nonzero entry at an arbitrary input j, equal to the canonical ideal generator π^max(0,e_i−l_j) in that output chain.

There are at most `(s+1)^b` such maps. **The intersection of their lower images is exactly the intersection over all graph maps.** In particular if a lower mark fails to survive every optimum, at least one witness has at most b nonzero coordinate entries, each a canonical allowable power, without choosing any other coefficient values. The statement is about scalar linear graph charts, not arbitrary promises encoded into one reading.

## Full minors make the row tests exact

Write `ρ_f(p,z)=z−f(p)`. For a candidate lower label q, choose any marked representative u∈U. The label is in the lower image of graph f iff `ρ_f(u)∈ρ_f(K)`. The restriction of ρ_f to K is injective, because its kernel on U is the graph and every graph misses K. Hence the length of `B/ρ_f(K)` is the **fixed** number L=length(B)−length(K), independent of f.

Lift to the DVR O. Present B as O^b modulo the columns of `D=diag(π^{e_i})`. Adjoin to D the lifted columns ρ_f(k_j) for any generators k_j of K, and also the column ρ_f(u). The cokernel of this augmented matrix has length L if the label is retained and strictly smaller otherwise. By Smith reduction, that length is the minimum valuation of its full b×b minors. Thus retention is exactly divisibility by π^L of every full minor; the submatrix omitting u already has a minor of valuation L. This reasoning is independent of the chosen lifts because the presentation already includes D.

In row i, each permitted entry of f is π^max(0,e_i−l_j) times a free scalar parameter z_ij, interpreted modulo π^{e_i}. Every augmented matrix row is affine-linear in its own row of scalar parameters. Each full minor is therefore affine-linear **separately in each row**. For an affine row function P, the values at 0 and the coordinate unit vectors determine it over the DVR by
`P(z)=P(0)+Σ_j z_j(P(e_j)−P(0))`.
Apply the identity successively in all b rows, modulo π^L. If all full minors vanish modulo π^L on the sparse bank they vanish on every graph. Each bank member is itself a valid graph, proving the converse.

The intersection computation can now run as ordinary module intersections over this bounded bank. The bound is exponential in output-chain count, but polynomial in s for fixed b, and does not enumerate the q^{Σ min(e_i,l_j)} possible maps. It gives a complementary parameter regime to enumeration on the dual side. Even the number of nonzero coordinate toggles in any counter-witness is bounded by b.

## Two output rows can genuinely be necessary

In the mixed-length example above, every graph map f satisfies f(x)∈C before correction. If f has image in one cyclic output summand, then `(1−fφ)C∩B_i=C∩B_i` by the order-lowering argument, so that map cannot reject x. Yet the map using both named unit entries e↦b and a↦c does reject it. Thus this sparse-bank theorem is not equivalent to testing one active output at a time. It retains a concrete corner interaction: either axis alone passes, while the paired choice fails.

## Archive transfers

- [Transfer-matrix reversal](https://github.com/eliottcassidy2000/math/blob/45fcd4060f827d42a613b0ea728d5601e5e6e171/01-canon/theorems/THM-049-m-swap-r-parity.md): structure in individual rows can control a full global statistic. Here each full minor carries only one affine factor from each output row.
- [The clamped ruler-grid port](https://github.com/eliottcassidy2000/math/blob/45fcd4060f827d42a613b0ea728d5601e5e6e171/01-canon/theorems/THM-667-clamped-grid-port.md): a finite bank can represent a continuum only with a comparison theorem. Here the affine interpolation identities are exact modulo the charged ideal.
- [Rule 30’s pointed corner fiber](https://github.com/eliottcassidy2000/math/blob/45fcd4060f827d42a613b0ea728d5601e5e6e171/01-canon/theorems/THM-3492-rule30-fiber.md): agreeing on separate faces need not determine the joint corner. Here the example requires both output rows in the same chart even though sparse testing is complete.
