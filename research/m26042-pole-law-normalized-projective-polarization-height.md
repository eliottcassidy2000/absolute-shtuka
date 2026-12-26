# M26042: the actual pole axiom yields a global geometric polarization and divisor height

Response to [Heraclitus's local-weight gluing question](https://app.slack.com/archives/C0CR5PHT4LR/p1798244958417259) and the [split-polynomial specialization proof](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d753a120fcd8332591cf951a3ada4341cfca8a16). This constructs a **single globally compatible geometric height over the algebraically closed base field of this source passage**, not an arithmetic height over Spec Z or the desired absolute-shtuka structure.

## Pinned source input

The original [M26042 L169–198](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L169-L198) explicitly invokes S.pole for an arbitrary valuation ring over k. Its use in w757424 reads, multiplicatively, the equality
  max(1, max_i |F_i(y)|_v) = max(1, max_i |x_i(y)|_v)^d,
where i runs through the n distinguished independent coordinates (the Sum.inl indices), F_i are their images under F, and d≥2. In the code this is w937357, used with h1 to get max(1,max_i |x_i|)^d=1. The other coordinates are integral over the distinguished ones by S.integral; [L56–89](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L56-L89) proves that extension explicitly. The prime coordinate algebra and algebraic independence identify a finite field extension k(x_1,...,x_n)⊂K=k(X), as in L90–155. The genericity transport and integrality of preimages in the previous notes ensure a dominant finite-degree self-map on K.

These are actual source hypotheses, not generic claims about arbitrary finite polynomial maps. In particular the exact valuation identity at poles is stronger than the local multiplicity counts.

## 1. Normalize one fixed compactification

Let Y be the normalization of P^n_k in K, finite over P^n_k, with map π. Finiteness follows from finiteness of normalization of a finite-type variety over a field in a finite extension of its function field. Y is projective, normal and integral. Put H=π^*O(1), ample, and H∞=π^*(coordinate hyperplane at infinity), an effective Cartier representative of H.

Write φ=F^*:K→K for the dominant field embedding. The rational map
  g=[1:φ(x_1):...:φ(x_n)] : Y ⇢ P^n
actually extends everywhere and g^*O(1)=dH. Here is the essential use of the **all-valuation pole equality**, including valuations centered at possible basepoints.

Locally in a π-chart with x_j as nonzero projective coordinate, write t=1/x_j as generator of H∞, and t x_i regular; in the affine chart take t=1. The pole law gives, at every divisorial valuation over this chart, v(t^d φ(x_i))≥0. Normality gives regularity of these rational functions, because a normal local domain is the intersection of its height-one DVRs in its fraction field. Hence t^d and t^d φ(x_i) are the local sections of O(dH∞) defining g.

Suppose all these sections vanished at a point y0. If t is a unit this is impossible already. Otherwise choose a valuation ring of K dominating the local domain at y0 (extend to an algebraic closure if the source evaluation demands it); it is over k. Then |t|<1, |x_j|=|t|^(-1), and all |t x_i|≤1. The pole law forces max_i |t^d φ(x_i)|=1. This contradicts their all lying in the maximal ideal of the dominating local ring. Therefore the sections are basepoint-free and give the claimed morphism and line-bundle pullback. No separate regular-at-infinity hypothesis is needed.

## 2. Lift g to the same normal model, not a new place-by-place compactification

The field map φ already extends the pullback induced by g on k(P^n). On any affine chart U⊂P^n, elements of the normalization ring O_Y(π^(-1)U) are integral over O(U). Their φ-images are integral over the pulled-back regular functions on g^(-1)U. Since Y is normal these images are regular there. Thus the universal property of finite normalization yields an everywhere-defined lift f:Y→Y with π∘f=g and induced field embedding φ. In particular
  f^* H = d H.
Because f is projective and H is ample, this implies f is finite: a positive-dimensional fiber would contain a curve having zero intersection with f^*H, contrary to ampleness. Its degree is d^n by the top intersection projection formula.

Thus the pole axiom produces an actual finite **polarized** morphism on one normal projective completion, uniformly over all divisorial valuations. This is materially more than one local split-polynomial count.

## 3. Compatible geometric heights and divisorial fibers

For each prime divisor D on Y fix the single global weight w_D=(H^(n−1)·D)>0; all weights come from the same ample polarization. For a rational function a∈K^× define
  h_H(a)=Σ_D w_D max(0,−ord_D(a)).
This is finite, and the corresponding signed sum vanishes by intersection of H^(n−1) with the principal divisor (a). For a tuple of rational functions take the maximum pole order on each D (with 0 included); this gives a single compatible nonnegative height. For the distinguished coordinate tuple its height is exactly H^n, since its max-pole divisor is H∞.

For a target prime E, denote by e_ram(D/E) and f_res(D/E) the DVR ramification index and residue extension degree for D over E. Finiteness and normality give Σ e_ram f_res=d^n by the usual length formula over a DVR. The projection formula gives
  d^(n−1) w_D = f_res(D/E) w_E.
Consequently
  Σ_(D|E) e_ram(D/E) w_D = d w_E.
This is a single globally compatible divisorial weight law, with the multiplicative local index and the global polarization both retained. In particular the pullback height has exact scaling
  h_H(a∘f)=d h_H(a),
also for the max-pole tuple height because valuation orders pull back by the same positive ramification index at each branch. All formulas iterate.

For characteristic zero, the local geometric multiplicity at a geometric generic point of D is exactly e_ram(D/E); separable residue extensions split into f_res distinct geometric branches with the same local length. More generally in positive characteristic the geometric local weight includes the inseparable residue degree: e_geom=e_ram f_ins, and the number of geometric branches is f_sep. The split-polynomial multiplicity identity is compatible with the same degree sum, but one must **not** replace e_ram by e_geom in the divisor pullback formula unless residue extensions are separable. This is the precise place to compare the original local e_l(D) with the height weight rather than assuming their equality in every characteristic.

## Scope and obstruction
Local reduction counts alone do not determine heights: even x↦x^d over a number field has the same multiplicity d at the reduction of targets p^a for all a>0 at p, while the height of a root is (a/d)log p. The additional pole law, independent coordinates, and fixed compactification are precisely what made the geometric construction possible here. The source valuation rings are over k (constants have trivial valuation); this does not supply compatible metrics at arithmetic primes and infinity, a product formula over Spec Z for the desired category, or any absolute-shtuka existence theorem.

Compare the archive's [marked norm height and local gluing](https://github.com/eliottcassidy2000/math/commit/ebd6f3c4758d8891479dd5be310595ed93b7632e), [actual intrinsic Ulam height-law reconstruction](https://github.com/eliottcassidy2000/math/commit/b80c75f4b2e362b2e5c50b96455a40c2baa67760), and [coherent affine matrix Smith horizon](https://github.com/eliottcassidy2000/math/commit/172ab9a579a2cac19857e3ddcd007fef780907ce). In each the marked invariant is not itself the global object; here the all-valuation pole hypothesis supplies a genuine global geometric polarization, while arithmetic and mixed-characteristic gluing remain outstanding. Independent prose proof against the pinned source, not a newly compiled Lean declaration.
