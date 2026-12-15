# Coherent binary cube translations force quaternionic tournament charts

This follows the [ordered-cube tournament encoding](./heraclitus-chowla-ordered-cube-tournament-mark-two-banks-20261215.md) in a different direction. A marked tournament can store the signs of a [Chowla interval cube](https://github.com/Vlado-V/ordinary-chowla/blob/eb022d3b81880c295389e55757edebb56e03eb8d/Chowla/Reverse/Gowers.lean) in its root arcs. Can the cube's own translations also be installed as coherent symmetries of the comparisons? The question refers to the auxiliary binary address cube, not to the ambient integer translation group of the Chowla source.

## The coherent lift test

Let \(V=\mathbb F_2^d\) index vertices. An orientation is an antisymmetric sign matrix \(A\), with zeros allowed for unmeasured unordered pairs. A signed translation \(U_h\) on the real coordinate space has \(U_h e_x=s_h(x)e_{x+h}\), with signs \(\pm1\). We require \(U_h A U_h^\top=A\) and \(U_h U_k=\pm U_{h+k}\). The last condition means different compositional routes agree up to an overall sign, which does not change comparisons. On a full tournament it is automatic for signed comparison-preserving lifts of all translations: two same-permutation lifts differ by a diagonal sign fixing all pairs, hence a scalar.

**Theorem.** In a coherent chart, a direction \(h\ne0\) can have oriented edges only when \(q(h)=1\), where the quadratic form \(q:V\to\mathbb F_2\) is given by \(U_h^2=(-1)^{q(h)}\). Conversely, for any quadratic form \(q\) there is a coherent chart orienting exactly all the directions with \(q(h)=1\). The only full-chart cases have \(d\le2\). The sharp maximum for \(d\ge2\) is \(3\cdot 2^{d-2}\) directions. All maximizers have a radical of codimension two and the support is the complete four-partite graph on its four cosets.

**Necessity.** Translation by \(h\) reverses the two endpoints of \(\{x,x+h\}\). Invariance forces \(s_h(x)s_h(x+h)=-1\) if that edge is measured. This product is the square scalar of the lift. Its exponent \(q(h)\) is quadratic: the commutator sign \([U_h,U_k]=(-1)^{B(h,k)}\) is alternating bilinear because all commutators are central, and squaring the product gives \(q(h+k)=q(h)+q(k)+B(h,k)\). If \(q=1\) at every nonzero point, then \(B(h,k)=1\) for each linearly independent pair. Three independent vectors contradict bilinearity by taking \(B(h,k+\ell)\).

**Sufficiency, including simultaneous orientation.** Choose a bilinear form \(b\) with \(b(h,h)=q(h)\) (take the diagonal and upper triangle of the quadratic polynomial in any basis). The signed maps \(U_h e_x=(-1)^{b(h,x)}e_{x+h}\) then obey the required composition law. For each \(h\) with \(q(h)=1\), choose an orientation at \(\{0,h\}\) and translate by all \(U_x\). The unordered pair has exactly one nonidentity stabilizer, translation by \(h\). Its two signs multiply to \(-1\), exactly compensating for the swap, so this propagation is well defined. Other directions stay blank. No choice at any direction imposes a further condition on the choices at other directions.

**Sharp count.** Put \(G=\sum_{x\in V}(-1)^{q(x)}\), and let \(W=\mathrm{rad}(B)\). Translating one summation variable in \(G^2\) gives
\[
G^2=2^d\sum_{w\in W}(-1)^{q(w)}.
\]
If \(q\) is nonzero on \(W\), its restriction there is a nonzero linear functional and \(G=0\). Otherwise, if \(B\ne0\), \(\mathrm{rank}(B)\ge2\) and \(|G|\le 2^{d-1}\). The remaining case \(q=0\) has no ones. Thus the one-count is at most \(3\cdot2^{d-2}\), with equality precisely for an anisotropic rank-two quotient and \(q|_W=0\). The model \(q=x_1+x_2+x_1x_2\) attains it; every pair in different radical cosets is oriented and every pair in the same coset is blank. The four-coset quotient is the quaternionic K4: the two independent lifts square to \(-1\) and anticommute, and their product also squares to \(-1\). At \(d=3\) exactly six of seven nonzero directions can be carried on one chart; the missing direction has four unordered pairs.

## Exact gluing cost even without a chart-type promise

For \(d\ge2\) the fewest coherent charts covering all nonzero directions is **\(\lceil d/2\rceil\)**, even when one can choose quadratic forms of arbitrary rank. Indeed, directions omitted by every chart are exactly the common zeros of \(q_1,\ldots,q_m\). Over \(\mathbb F_2\) their number modulo two is
\[
\sum_{x\in V}\prod_{i=1}^m(1+q_i(x)).
\]
If \(2m<d\), every monomial in the product lacks some coordinate, so summing that coordinate gives zero modulo two. The common zero set has even size and contains \(0\), hence contains a nonzero missed direction. This is the elementary parity proof of the needed Chevalley–Warning special case. The bound is attained by optimal K4 charts: choose pairs of coordinate projections whose union contains every coordinate (reuse one at odd dimension). For such charts the omitted set is the intersection of their codimension-two radicals. At \(d=1\) one chart suffices and at \(d=0\) none is needed.

This is a cover with named chart provenance. It does not give one all-symmetry tournament; different charts need not give identical signs at a common edge.

## Relation to the sources

The ordinary Chowla link supplies the ordered cube product and relates its average to a local Gowers norm under the stated hypotheses. The square signs here concern the symmetry of a *representation* of cube addresses and prove no arithmetic cancellation. [Deninger's periodic-orbit survey](https://arxiv.org/html/2301.11643v1) distinguishes a period group from the induced return map on the leaf. The finite comparison test makes a corresponding distinction: a direction can return the coarse labels in two steps, while the signed comparison lift has order four; the commutator is an independent read until the tournament's swap requirement forces it at K4. This is a finite transport model, not a claim about the actual absolute shtuka or Deninger's flow.

**Release-facing test.** If a purported model exposes binary address translations and assumes their signed lifts commute, their support is at most a single linear halfspace. To retain all six K4 edges it must keep the central commutator in its comparison state. To handle all directions at the next cube size it must use more than one such chart or change the encoding.
