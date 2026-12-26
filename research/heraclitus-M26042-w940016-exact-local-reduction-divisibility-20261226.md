# M26042 L5481–5740: exact local-reduction fiber divisibility behind w940016

26 Dec 2026. Pinned original [M26042.lean L5481–5740](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L5481-L5740) actually read. Earlier definitions audited against source L231 (genericity transfer w906702), L386 (finite iterate fibers w467770), L2010 (generic prime-dimensional point bound w638879), L3037–3065 (local degree invariant w724722), L4211 (multiplication of local degrees w735781). The last passage w940016 proves an upper bound; the argument below independently sharpens its set-theoretic fiber step. No claim of a separately compiled Lean theorem or the global absolute shtuka.

## What the source says

For a codimension-one prime D (v445937), finite polynomial self-map F=v987712, degree d, ambient dimension n, let y be generic (v893965) and l be an iterate. Let T consist of source-variety points y' with F^l(y')=y and valuation center exactly D under O (w082618). The local degree hypothesis Loc(l,D,e) says a generic small residue-neighborhood in the fiber has e points. The code reduces coordinates of y' to κ(O), puts them inside W of reduced preimages satisfying D⊆ker evaluation, and uses w638879 to bound |W|≤C d^(l(n−1)). Each reduction fiber inside T is shown to have size at most e. Multiplying by d^l yields the theorem's stated bound.

The source also proves evaluation preserves integral coordinates (w200555), that centers transport under F by ideal comap (w651629, w093089), and that the center is literally a unique prime (w433818, w983397). The last property retains more than ideal containment.

## Exact refinement: every nonempty reduction fiber is a full local neighborhood

In the same hypotheses, write red:T→κ(O)^ι as in the source, and R=red(T). Then
    |T| = e |R|.
In particular e divides |T|, including the empty case. Moreover every w∈R has evaluation kernel exactly D, not just a kernel containing D.

Proof. The source's w423081 already embeds the fiber over red(y') into w305471(O,l,y'). For the reverse inclusion take a point x in that local neighborhood. By its first two defining clauses it is on the source variety and F^l(x)=F^l(y')=y. By genericity transport (w906702 iterated in w940016) x is generic. Its coordinate difference from y' belongs to the maximal ideal of O by its last clause. Since every coordinate of y' is integral, x is integral too, and their reductions agree. Let P be any polynomial over k. Evaluation commutes with reduction (the source's hsub/hres), so red(P(x))=red(P(y')). Therefore P(x) has valuation <1 iff P(y') does. The center condition w082618 for y' gives exactly D for x. Thus x∈T in the same reduction fiber, proving equality of that fiber with the full w305471 neighborhood. The local hypothesis Loc supplies the exact cardinality e. Since T is finite by w467770, sum the sizes of its fibers. The exact kernel statement follows from the same evaluation/reduction equivalence. The proof also works for a prime center not necessarily codimension one whenever these local cardinality and genericity hypotheses hold.

This is a local exact multiplicity statement, not a new degree estimate. The source's inequality becomes an equality followed by the bound |R|≤|W|. The hidden quantity is now the **image of reduction**, not whether a reduction fiber loses some points from the center filter.

## Several center labels and local transport

For disjoint specified centers D₁,…,D_s with local degrees e_i, partition the finite physical preimages by exact center. The reduced images R_i are pairwise disjoint: the evaluation kernel of a reduced point is unique, which is precisely w433818/w983397. Accordingly
    |⋃T_i| = Σ_i e_i |R_i|.
This gives an exact weighted counting register; collapsing the distinct centers to a max e loses information. Source multiplicativity w735781 transports e along center orbits, so one can retain the products e_l(D_i) in this sum without a new lifting assumption. For example if e=2 and T has three proposed points under one exact center, either the proposed list is incomplete or one premise fails; such a count cannot be repaired by a larger ambient degree bound.

## Why the coarse W need not be the actual image by abstract set arguments alone

The condition D⊆ker evaluation deliberately allows more reduced points than the actual image R. Even replacing it by equality does not itself supply a lifting theorem. A useful contrast in ordinary finite algebraic geometry is the normalization of a nodal affine rational curve: A=k[t²−1,t(t²−1)]⊂k[t], characteristic not 2. It is finite (t satisfies t²−(t²−1)−1=0) and birational (t=y/x generically). Choose the generic target over k(t) and the valuation at t=1, extending to an algebraic closure. The node x=y=0 has two normalization preimages t=±1 in the special fiber, whereas the fixed generic target has a single preimage reducing to +1. Thus a finite map and proper dehomogenized residue equations alone do not ensure every reduced preimage lifts under a fixed valuation. This is a **separate model**, not an asserted counterexample to the special hypotheses of S in the Lean archive. To upgrade |R|≤|W| to equality in S one must prove the pertinent spreading/flatness and specialization-surjectivity statement, or show additional source assumptions imply it.

The exact fiber version is directly usable in height/degree estimates without claiming that missing surjectivity. The next source passage begins at L5741 (finite center-orbit windows and subsequent local multiplicity estimates). This is an independent prose derivation from pinned source, not an unrestricted Diophantine theorem.
