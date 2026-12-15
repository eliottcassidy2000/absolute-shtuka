# Compress the common-mark certificate to the socle, not the length

[Euler's bulk maximally-deep cut](https://app.slack.com/archives/C0CR5PHT4LR/p1797295318862979) can test a proposed lower submodule in one [valuated-matroid call](deterministic-valuated-matroid-decoder-for-the-common-lower-mark.md). After the common submodule is known, there is an exact residue-field reduction for how many graphs are needed to *certify* it. It can be far smaller than the length bound on the computation. We give a sharp worst-case bound, a greedy approximation, and an exact formula for equal-length chain blocks.

Let T be the proposed lower module. Let J_f=T∩d(W_f) for each optimal graph chart, and let U=∩_f J_f, already computed by the deterministic decoder. Put `S=(T/U)[π]`, with residue-field dimension d₀. Let `S_f=(J_f/U)∩S`. For any chosen graph list, its intersection on T is exactly U **iff the intersection of its S_f is zero**. Indeed any nonzero submodule of the finite π-power torsion module T/U contains a nonzero vector killed by π. This is an exact equivalence for every subfamily, including a smallest possible certificate.

## A sharp general bound and a greedy certificate

If the current socle intersection S' is nonzero, some chart cuts it strictly; otherwise a nonzero vector would lie in every S_f. Thus at most d₀ graphs suffice. The charts can be found constructively: lift S' to its inverse image in T, then use the bulk Smith optimizer to maximally decrease that layer. Its measured loss is exactly the residue dimension removed from S'. This uses one bulk call per step, and not one call per generator or per discarded uniformizer digit. It is a post-computation certificate compression; it does not bound the number of earlier operations used to discover U.

Let c_* be the least number of graphs whose intersection gives U. On the residual socle, the c_* cuts have zero intersection, so their codimensions sum to at least the residual dimension. The greedy cut therefore removes at least a 1/c_* fraction of it, and removes at least one until zero. The resulting list uses at most c_*(1+log d₀), up to rounding, as well as at most d₀. In dual language it is a greedy basis cover: a chart contributes the annihilator of S_f and all these subspaces must span S*.

The bound d₀ is necessary in general. Take P=(R/π²)^d₀, B=R/π², K=B[π] contained in B, and T=P in the zero graph. Every graph reduces to one linear functional on P/πP and retains its kernel in T. The common part is πP, so d₀ independent tests are necessary and sufficient. No multiplicity of higher digits changes this residue-field certificate rank.

## Exact certificate size for two uniform chain blocks

More generally suppose P is a sum of chains all of length M, B is a sum of b chains all of length N, K=B[π] and T⊂P in the zero graph. Put l=min(M,N)−1. The reduced graph maps are *all* linear maps between the corresponding free modules over R/π^l: factor through P/π^lP and view the image in π^max(N−M,0)B/K, of length l per chain. The matrices are arbitrary since each allowed π-power entry is an independent generator. The common part is U=T∩π^lP.

Now S=(T/U)[π] embeds as a residue subspace of the socle of the free source over R/π^l. On it, each graph realizes an arbitrary linear map into the b-dimensional target socle: extend any such residue matrix to the full free source and lift the entries. Hence with d₀=dim S the **exact** minimum certificate size is ceil(d₀/b). Necessity is the rank bound, and sufficiency is achieved by splitting a dual basis of S into groups of at most b per chart. If l=0 or d₀=0 no chart is needed for this target. This exact formula uses the two uniform chain lengths and the zero-graph target hypothesis; more general kernels can constrain the available residues.

## Archive transfers

- [The odd-chain even-return ledger](https://github.com/eliottcassidy2000/math/blob/9a384e37eb1399be8e642ad358baf3d852979375/research/gilbreath-odd-chain-even-return-ledger.md): the controlling register is the actual set of returns, not the height of the entire triangle. Here the socle is the complete control for whether an extra surviving layer remains.
- [The weighted nonagon branch table](https://github.com/eliottcassidy2000/math/blob/9a384e37eb1399be8e642ad358baf3d852979375/research/weighted-nonagon-critical-group-at-three.md): a p-primary module's number of independent cyclic factors is distinct from its length and controls different operations. Here it is exactly the certificate dimension.
- [The frozen-apex cactus link](https://github.com/eliottcassidy2000/math/blob/9a384e37eb1399be8e642ad358baf3d852979375/research/erdos151-frozen-apex-cactus-links.md): keep the old admissible structure fixed and repair only the new link conditions. Here the known common module is fixed and only its residual socle must be cut away.
