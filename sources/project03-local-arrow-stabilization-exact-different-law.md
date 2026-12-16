# Project 03: the different is the exact stabilization lag for local arrows

This extends [the recovered different](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2a41a37d44a39974dfc3895cc0c649b9fbf72a7/sources/project03-bad-prime-norm-sharp-different-depth.md) and [the dyadic quadratic arrow calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9eb962c56529a75c2eb47fbb9a54962cee85dec/sources/project03-dyadic-quadratic-truncation-automorphism-images.md). It is a local theorem about the same integral completions, not an object over Spec Z or a global Frobenius lift.

Let K,L be finite extensions of Q_p, with the same residue degree f and ramification index e, and fix a residue isomorphism. Identify their maximal unramified bases U using that map. Write O_K=O_U[α] with α a uniformizer and F its Eisenstein polynomial. Use v(p)=1, put d=e·v(F'(α)), and set κ=max_{α'≠α} v(α−α') over U-conjugates. For e=1 take κ=0. Write R_n(K)=O_K/𝔭_K^n. These maps are over O_U (equivalently, they induce the specified residue map, since Teichmüller lifts in the truncated ring are uniquely determined by the residue).

**Exact arrow theorem.** Suppose n>eκ and N≥n with N>d+eκ. Then:
* If there is no genuine isomorphism K→L over the specified residue map, there are no isomorphisms at depth N.
* Otherwise the images at depth n of the isomorphisms at depth N are disjoint balls around the genuine arrows, indexed by the image of α. Each ball has exactly **q^max(0,d−(N−n))** elements, q=p^f.
* In particular at all sufficiently deep n the optimal extra **uniformizer-depth** lag is **d**. For reduction modulo powers of p the optimal extra lag is **ceil(d/e)**, and the count per genuine arrow after k extra p-digits is **q^max(0,d−ek)**.

The statement counts the image of a reduction map, not the total number of isomorphisms at both depths. In the quadratic subfamily its stable-depth formula recovers 8→4→2 for d=2 and 16→8→4→2 for d=3 over the residue field of size two. Group multiplication need not be identified with addition on these balls.

## Why the minimum distance becomes an exact radius

An isomorphism at depth N sends α to a class represented by a uniformizer β in L. Its relation gives v(F(β))≥N/e. Let γ be a closest conjugate root, with t=v(β−γ). For any other root γ' we have v(β−γ')≤v(γ−γ'): if t is larger than the right side there is equality by the ultrametric inequality; otherwise the desired inequality follows from maximality of t. Hence
```
t >= N/e − d/e > κ .
```
If β is itself a root the same conclusion is immediate. Otherwise γ lies in L by the usual closest-root proof of Krasner's lemma: every automorphism of a normal overfield fixing L fixes β and must take the unique root this close to β to itself. The bound t>κ now also gives *equality* for every off-root distance, so v(F(β))=t+d/e. Therefore β differs from the genuine arrow image γ by an element of 𝔭_L^(N−d).

Conversely, any perturbation of γ by an element of 𝔭_L^(N−d) gives that same exact factorization and v(F(β))≥N/e. It remains a uniformizer (N−d>eκ≥1 in the ramified case), so substitution defines an isomorphism of truncated rings. To see surjectivity, the image contains the residue representatives from O_U and the uniformizer class; these generate the target by the finite uniformizer expansion. Finite source and target have the same cardinality. Reducing a ball modulo 𝔭_L^n gives exactly the asserted count. Different center roots cannot yield the same reduced class, since n>eκ and N−d>eκ. This also proves sharpness directly: if N−n<d at a sufficiently deep n, every genuine arrow has nontrivial distinct lifts in its reduced ball. In the unramified case take the unique arrow for a chosen residue map, with d=0.

## A full-object depth bound too

When e>1 the Eisenstein relation gives
```
κ <= 1/e + 1/(p−1).
```
Indeed write F(α(1+T))=Σ h_i T^i, h_0=0 and h_1=αF'(α). The nonzero terms j a_j α^j in h_1 have pairwise distinct valuations mod 1 (j=1,…,e). Thus its valuation is their minimum. For h_i use binom(j,i)=(j/i)binom(j−1,i−1), giving v(h_i)≥v(h_1)−v_p(i). A nonzero T with v(T)>1/(p−1) would make h_1 T strictly smaller in valuation than all h_i T^i, since (i−1)/(p−1)≥v_p(i); it cannot be a root. In the tame case all h_i have valuation at least v(h_1)=1, so κ≤1/e there.

Combine this with d≤ev_p(e)+e−1. An isomorphism modulo p^m determines the **full local field with its specified residue identification** once m≥v_p(e)+2 at odd p, and m≥v_2(e)+3 at p=2. For nontrivial tame e the sharper uniform choice is m=2. In these comparisons the depths are already >e in uniformizer units, so the finite ring itself determines e (the position of p in its maximal-ideal filtration) and f (the residual size). In particular the different, the object and the stable arrows are three distinct recovery questions.

The odd-prime object bound is sharp at e=p: X^p−p and X^p−p(1+p) coincide modulo p² but give distinct fields. Over U=Q_p(ζ_p) in this example, p has valuation p−1 in uniformizer units, so α^p=p gives a cyclic degree-p extension. If β^p=p(1+p) lay in it, β would be an eigenvector for its cyclic generator, hence β=c α^j. The valuations force j=1, giving 1+p=c^p in U. Taking the norm to Q_p and using gcd(p,p−1)=1 would make 1+p a pth power in Q_p, impossible mod p². Here U denotes only the auxiliary cyclotomic field, not the unramified base used above. At p=2,e=2 the earlier √2/√10 pair gives the sharp object threshold. These examples do not assert optimal uniform object depth for every e.

**Archive transfers.** The [Galois ramification cluster chart](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) retains named pairwise conjugate distances, exactly the extra κ that gates when disjoint neighborhoods first become readable. [The March two-path tournament profile](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd) separates object identification from the retained relational information; likewise separating finite-ring isomorphism classes does not identify stable arrows. [Euler's theta endpoint search](https://github.com/eliottcassidy2000/math/commit/5ecbececf403fbfca3f2d2b6d9859694998775e0) first distinguishes the genuine branch and then counts its unresolved positions. Here the closest-root stage identifies the genuine branch, and q^max(0,d−(N−n)) counts exactly the remaining finite choices.
