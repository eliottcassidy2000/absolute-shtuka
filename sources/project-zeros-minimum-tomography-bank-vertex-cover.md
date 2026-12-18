# The smallest phase-tomography bank is a vertex-cover optimization

The [prime-power cut criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a33b3504076bddacc79ff4c3f0ee2fa21cdc30e/sources/project-zeros-commensurate-moment-tomography-prime-power-cut-code.md) checks whether a given collection of pair reports identifies a commensurate grid chart. Finding a smallest such collection is different: it is NP-complete already for squarefree widths with every prime appearing on at most three widths. This statement counts one covariance-plus-oriented-cubic block as one pair report, as in that criterion.

## Exact carrier from a graph

Take any graph H=(U,E) with no isolated vertices and at least one edge. Make one width for each vertex and add one extra width r. Give each edge uv of H its own two distinct primes p_uv and q_uv. Assign p_uv to exactly the two widths u,v. Assign q_uv to exactly the three widths r,u,v. Each width is the product of its assigned primes, with no repetitions. Distinct small primes suffice: the first 2|E| primes have polynomial-size description and can be found in polynomial time. Therefore the constructed widths have polynomial total bit length.

Every probe bank must include each edge uv of H, because the two-point p_uv register has no other comparison. Given these forced edges, the q_uv register needs at least one of r–u and r–v. The selected star leaves are thus a vertex cover of H. Pairs between nonadjacent vertices in U cannot help any of these prime registers. Conversely the forced edges plus r–u for a vertex cover induce a connected graph on each prime triple. They also connect the full comparison graph: each component of H contains an edge and so contains a selected star leaf. The common fractional phase is therefore identified too. The exact minimum number of probes is
```
 |E| + τ(H),
```
where τ is the vertex cover number. For squarefree widths the verification graph can be formed from the supplied prime-incidence list; even without that list the fixed-bank test is polynomial by splitting the gcds into a coprime basis as explained below. Hardness in the promised factored-input model is already enough to separate the optimization from a spanning-tree check.

## Exact fault budget in the same carrier

Allow independent repeat reports, and let s=2t+1 for correction of t adversarial block errors. If z_u counts copies of r–u, the smallest number of probes is exactly
```
 s|E| + min { Σ_u z_u : z_u are nonnegative integers, z_u+z_v≥s for all uv∈E }.
```
Indeed each forced pair needs at least s copies, and the cut isolating r in each triple demands z_u+z_v≥s. Conversely take exactly s copies of each forced pair and the starred copies specified by a solution. Every cut in a triple either cuts the forced pair or isolates r. Every cut of the full graph either splits an H-component (and cuts a forced pair), or puts an entire component opposite r. The latter crosses at least s star copies by the constraint on any edge of that component. Thus all the required cut conditions attain s. The formula is not a replacement by a fractional vertex cover: the number of physical reports is integral.

In the noiseless case, adapting to earlier exact report values cannot improve the worst-case optimum (indeed it cannot improve the probe count on any feasible terminal transcript). Once a deterministic rule has followed its transcript, all charts agreeing on those queried edges follow the identical query sequence. Nonidentifying edges leave a nontrivial affine ambiguity around **every** feasible report vector: subtract two charts in the kernel, then add the difference to the current chart. Thus feedback cannot certify an edge set that fails the fixed-bank connectivity test. This argument does not address adaptive error correction.

## Verification does not require factoring large widths

For completeness use a gcd-free coprime basis for the input integers. Start with the widths; repeatedly split two unequal noncoprime factors by their gcd, recording their multiplicities in the original widths and identifying equal factors. In the squarefree promised case a split replaces intersecting sets of primes by their disjoint pieces, and each split or merge reduces the total multiplicity-free sum of bit lengths by at least a constant or splits a block into smaller disjoint blocks; an equivalent direct implementation maintains a disjoint factor basis, intersecting its elements with each new width by gcd and recording the residual new factor. This gives pairwise coprime composite blocks, whose constituent primes have identical support patterns over vertices. Test connectivity once per block and for the whole graph. Thus the squarefree recognition instances supplied with their factors, or promised squarefree without them, have a polynomial verification procedure.

The two-point registers enforce the graph's existing edges; the three-point registers price the choice of which additional endpoint to read. This is one place where genuine triangle checks for consistency do not turn the design problem into a tractable choice of a tree. Nothing in the reduction assigns such widths or a shared input law to the original mixed-characteristic proof.
