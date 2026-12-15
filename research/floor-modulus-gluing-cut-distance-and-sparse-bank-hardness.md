# Marked floor-modulus overlaps: cut distance and optimal-bank complexity

This models the numerical floor moduli, not the measured labels in the MIT release. [Source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e30875dd77ddb0aa2a98d23eba7d4f0e218e824/notes/hardy_one_address_comparison_and_nonlocal_floor_moduli_20261215.md): M17243.v105279 changes the selected address and bounds a readout, not transporting the old residue. The [structural atlas](https://github.com/eliottcassidy2000/abstract-structures) suggests separating the marked comparison board from this source operation.

## Exact distance and reconstruction

At vertices i with moduli m_i, choose comparisons B, each testing equality modulo gcd(m_i,m_j). Put V_q={i:q divides m_i} for each prime power q=p^a. Ignore singleton and empty layers. The minimum count of failed comparisons over incompatible tuples is exactly the minimum edge connectivity of B[V_q] (zero for disconnected, infinity if no layers). Hence one common integer exists exactly when all comparisons pass, uniformly in the input, iff every layer is connected. Robust detection with f flagged erasures requires distance f+1; distinguishing valid from invalid under f adversarial pass/fail faults requires distance 2f+1. These count faults on tests, not on the residue inputs.

For the lower bound, any incompatibility partitions some layer into at least two residue values, and the cut separating one such value consists of failing comparisons. For equality, on a minimum cut S in the minimizing p^a layer use p-primary reading p^(a−1) on S and zero elsewhere; all other prime readings are zero. Vertexwise CRT makes this a tuple. Lower layers are blind, and higher layers add no failures outside the cut. Thus the tuple fails precisely the cut edges. In tournament language, orient each comparison along its arc, mark it by the gcd and read the antisymmetric difference; the arithmetic layer, not the raw arrow, determines which cut is detectable.

One star rooted at a maximum-valuation vertex for each prime supplies a sufficient bank. Once certified, only that root reading per prime is needed to reconstruct one class modulo M=lcm(m_i). The centered representative gives the exact least absolute height (at most M/2). Compatibility does not prove a stronger height bound.

## Optimizing the number of comparisons

Given a graph G add a vertex a. For each graph edge uv assign two private primes: one on {u,v}, forcing uv, and one on {a,u,v}, forcing au or av after uv is present. Therefore the optimum equals |E(G)| plus the vertex-cover number. This is a polynomial reduction from [Karp's node-cover problem](https://dspace.mit.edu/entities/publication/a4ce4ea8-5ff5-4aae-8d61-128365060d85). The decision problem on factorized inputs is in NP by the layer test. This holds for squarefree moduli with prime supports of size at most three.

In contrast, the optimum with up to two primes is computable by [weighted matroid intersection](https://www.sciencedirect.com/science/article/pii/S0167506008708173), including for repeated powers and nonnegative prices. For each prime, separate edges by the minimum of their endpoint valuations. In each positive tier contract the higher-valuation vertices to one vertex, if any. The direct sum of the tier graphic matroids, with ineligible edges loops, has spanning sets exactly the sufficient banks for this prime (induct descending on the tiers). The bank complement is then independent in the dual matroid. Maximize the price of the complement common to both duals.

## Fixed radix can realize arbitrary selected-stage incidences

Fix Γ≥2. Build the selected stage values backwards. After choosing u, take the next earlier value u'=Γ^B u+b with 0≤b<Γ^B. Require prescribed valuations at all marked primes and u'≡1 mod each unmarked prime dividing any later selected value. Choose B so Γ^B is at least the CRT modulus; the block interval contains a legal b. Repeat, then use q=G times the earliest value. The resulting selected stages of G floor(q/(GΓ^j)) have exactly the prescribed marked incidence after removing the common G. No unmarked prime is shared. This construction is for selected stages, not all intermediate stages or analytic source admissibility, and no complexity bound on its output is asserted.

A private prime for each pair forces all pairs, even in a fixed-radix floor subsequence. This distinguishes the bank that certifies one compatible representative from the small collection of readings that finally determines it.

The companion replay checks 216 comparison banks by enumerating 155,744 bank/residue combinations over six modulus lists.
