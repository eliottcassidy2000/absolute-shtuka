# Affine prime-power transport on a tournament: an exact gluing test

Extends the [same-depth additive Kummer phase graph](https://github.com/eliottcassidy2000/math/blob/73601eb8b307fa5480cf730eb5809f551aac7e7b/research/absolute_shtuka_same_depth_kummer_phase_graph_20261215.md)
and the [two-cut paired-label source test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01019f96310de195ce724557c9c1e7ce648812b6/notes/heraclitus-source-paired-label-gate-ferrers-one-digit-alias-20261215.md).
The model allows the transport to move the root-of-unity basis as well as
the root origin. It tests any proposed such transport; it does not infer
that the released construction supplies it.

Let a finite tournament's edges be marked by precision \(k_e\le n\) and unit
affine maps over \(R=\mathbb Z/p^n\). Depth zero means no comparison, so an
arbitrary directed comparison graph of pairs can be completed to a tournament.
For each \(e:v\to w\) require \(x_w=g_e(x_v)\bmod p^{k_e}\). A vertex may
carry any number of equations \(a x_v=b\bmod p^k\). As usual one can traverse
a transport backwards by using its inverse.

**Algorithm and theorem.** Take a maximum-weight spanning forest \(T\)
on the positive precision edges, weighting by \(k_e\).
Lift each tree transport to an affine automorphism over \(R\).
From a root in each component, compose these maps to obtain full-depth
charts \(G_v\). Reparametrize \(x_v=G_v(y_v)\) at every vertex. Then:

1. Tree edges impose just \(y_v=y_w\bmod p^{k_e}\).
2. For each non-tree edge \(e:v\to w\), put
   \(G_w^{-1}g_eG_v(y)=hy+c\bmod p^{k_e}\).
   The edge becomes the single unary requirement
   \((1-h)y_v=c\bmod p^{k_e}\).
3. Move original unary equations into the new charts too. For any unary
   equation with coefficient \(A\), set \(r=\min(v_p(A),k)\), using
   \(v_p(0)=+\infty\). Reject it immediately if \(p^r\nmid b\).
   Otherwise it is either empty of constraints (\(r=k\)) or prescribes a
   single residue through depth \(k-r\).
4. At each depth \(j\), form components of the tree edges of depth at
   least \(j\). All prescribed \((j-1)\)-st base-\(p\) digits inside
   each component must agree. This is necessary **and sufficient**.
   Every component at every \(j\) with no prescribed digit gives one
   independent base-\(p\) choice, so the number of solutions is
   \(p^{\#\text{unprescribed components across depths}}\).

Proof of step 2: the tree path between endpoints of a non-tree edge has
bottleneck at least its depth, by the maximum spanning forest exchange
argument. In tree coordinates the endpoints therefore coincide to that
precision, and the transformed edge only asks whether that common
coordinate is fixed by the transported cycle. This step would be false
for a generic spanning tree. Solving the scalar congruence gives step 3.
For step 4, equality modulo \(p^j\) is digitwise agreement up through
digit \(j-1\), and the component constraints at all depths enforce exactly
these equalities. Lifts and the selected tree can change descriptions but
not the bijection with solutions to the input equations.

**What is new beyond the additive phase graph.** Additive holonomy
\(y\mapsto y+c\) either vanishes or creates a direct conflict. A basis
change \(y\mapsto hy+c\) can instead prescribe an intermediate-depth
digit. For example at \(p=2,n=3\) let two edges of a triangle be identities
and the third yield \(y\mapsto -y+2\) mod 8. The transported triangle
requires \(y\equiv1\bmod4\) and is consistent. Replace the closing map
by \(y\mapsto-y+1\) and it fails at once, since \(2y\equiv1\bmod8\)
has no solution. Alternatively attach a second triangle at one vertex
whose holonomy prescribes \(y\equiv0\bmod4\). Each cycle is then separately
consistent, but no simultaneous chart exists. A high-depth attachment
or common owner is what makes their prescribed digits collide.

This supplies a precise algebraic test for the cross-prime Kummer question:
if the proposed paired transport delivers a **common marked** affine
coordinate with unit multipliers, the forest test decides exactly whether
the finite readings separate the torsors. Size-only, digit-marginal, or
separately recentered local data does not determine the cycle
\(G_w^{-1}g_eG_v\). The next source burden is obtaining those actual unit
maps and their marked composition identities, not constructing another
compatible-looking independent alphabet.
