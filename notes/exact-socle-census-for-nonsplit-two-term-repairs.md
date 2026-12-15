# The filtered socle counts every nonsplit two-term repair type

[Euler's optimum socle formula](https://app.slack.com/archives/C0CR5PHT4LR/p1797294728110699) replaces the homology-only cost in the [nonsplit countermodel](https://github.com/eliottcassidy2000/absolute-shtuka/blob/577f977d1e1aaee2a20f27491f43569ea3bf99a5/notes/scalar-extension-does-not-force-chart-complements.md). It can be strengthened from one optimal dimension to a **complete count of exact trims of each module type**, and it survives passage to mixed-characteristic finite DVR quotients. This is a finite model, not a construction inside the released carrier.

Let R be a finite DVR quotient with uniformizer π, residue size q, and π^m=0. Take an R-linear differential d:U→V between finite R-modules, with marked kernel K. An exact subcomplex is W→d(W) with W∩K=0. For 1≤j≤m put
`S_j = ker(π|U) ∩ π^{j−1}U,quad b_j=dim_(R/π) S_j/(S_j∩K),quad a_j=length_R U[π^j].`
For a desired cyclic type λ=(l₁≥…≥l_t≥1) put `P_λ=⊕ R/(π^{l_i})`. Then **the number of exact trims of type λ is**
`∏_{i=1}^t [ q^{a_{l_i}−b_{l_i}}(q^{b_{l_i}}−q^{i−1}) ] / |Aut_R(P_λ)|.`
Interpret the count as zero if any factor has b_{l_i}<i. The denominator is computable by the identical product with U=P_λ and K=0. In particular the achievable types are exactly those with `#{i:l_i≥j} ≤ b_j` for every j, so every intrinsic layer cap is attained simultaneously, not merely their sum.

## Proof by generator lifts in decreasing order

A map f:P_λ→U sends generator i to some u_i∈U[π^{l_i}]. Its socle image is π^{l_i−1}u_i∈S_{l_i}; every element of S_{l_i} is obtained by such a lift, since a vector killed by π with this form is the image of an element killed by π^{l_i}. After projection modulo S∩K the available space has size q^{b_{l_i}}. Each projected vector has exactly q^{a_{l_i}−b_{l_i}} generator lifts, by the size of the kernel of this homomorphism.

The condition on f is exactly independence of its socle images after that projection. Indeed a nonzero kernel of f composed with U→U/K is a nonzero finite π-power torsion module and hence has nonzero socle inside the domain. Conversely independence makes that composite injective and forces both injectivity and disjointness. Because the lengths are decreasing, all previously chosen projected socle vectors lie in the current projection of S_{l_i}. They span q^{i−1} vectors, so subtract that size before counting the lifts of generator i. This yields the numerator. Every image of the prescribed type has |Aut_R(P_λ)| parameterizations. The same argument counts the latter by taking the domain itself as the target and using K=0, since an injection of a finite module into itself is onto.

The maximal available intrinsic profile is λ with column lengths b_j. In fact its total length is Σ b_j and each individual filtration-layer term is maximal. This explains why just the old homology dimension or even the total optimal repair dimension loses information relevant to future length-weighted tests.

## Marked lower lifts and a closed example

Suppose a prescribed upper submodule A₀⊂U already has A₀∩K=0. All exact trims retaining A₀ are counted by the same theorem in the quotient U/A₀, using kernel (K+A₀)/A₀; the counted type is that of W/A₀. The quotient correspondence is exact, since A₀ lies in W, and a lower marked target already contained in d(A₀) is then kept automatically. This does not solve arbitrary lower target constraints when no marked lift is supplied.

If U=R^n is free of length m per generator and the socle of K has dimension a, then b_j=n−a for every j. The optimal upper trim has free rank n−a and there are exactly `q^{m a(n−a)}` such trims: the independent-vector factors cancel against those for its automorphisms. Thus equal numbers of safe socle directions do not mean one canonical repair, and the number of equally good choices can be large even for a fixed optimal length.

An exhaustive finite check enumerated the 15 invariant subspaces of (F₂[ε]/ε²)² and compared all 15 kernels with each of the five nonzero cyclic profiles possible in rank two. All 75 counts match.

## Archive transfers

- [The exact pair-overlap law](https://github.com/eliottcassidy2000/math/blob/75cde8fb2a9c1b1b8d533ee638e2c3e0b7396caa/01-canon/theorems/LEM-042-pair-overlap-law.md): even when a coarse mean agrees, intersection at the marked level changes the actual tally. Here the filtered kernel socle is precisely that intersection record.
- [Mode-B tower fibers](https://github.com/eliottcassidy2000/math/blob/75cde8fb2a9c1b1b8d533ee638e2c3e0b7396caa/01-canon/theorems/THM-793-mode-b-line-tower.md): quotienting parameterizations is different from counting objects. Here dividing by the automorphism group converts generator selections to actual trimmed charts.
- [Minimum Type-II embeddings](https://github.com/eliottcassidy2000/math/blob/75cde8fb2a9c1b1b8d533ee638e2c3e0b7396caa/01-canon/theorems/THM-006-f3-min-typeii.md): a minimum constrained pattern is not determined by its scalar count. Here the intrinsic chain-length profile and the full number of minimizers are additional records.
