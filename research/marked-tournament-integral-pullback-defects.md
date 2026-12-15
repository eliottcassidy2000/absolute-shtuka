# A marked tournament model of integral pullback defects

**Scope.** The [checked source map](hadamard-source-map.md) identifies a prime-indexed
comparison structure in the public Lean source (project 02, `M32461.lean`),
with matrix-image comparison, marked integral pullbacks, and a weighted local
defect. This note constructs an independent exact sector: failures of integral
intersection to commute with reduction modulo all powers of a prime. It does not
identify the authors' full object or identify their abstract normalized-mass
functional with ordinary lattice dimension.

## The local-to-global formula

Let \(L\) be finite free over \(\mathbb Z\), and let \(U,V\) be saturated
sublattices of \(L\). Write bars for images in \(L/p^e L\). There is a natural
isomorphism
\[
 (\overline U\cap\overline V)/\overline{U\cap V}
    \;\simeq\; (L/(U+V))[p^e].
\]
Indeed, represent a common residue by \(u\in U,v\in V\) and send it to
\((u-v)/p^e\bmod U+V\). Saturation makes changes to either lift disappear in the
quotient. If that class vanishes, correcting the two lifts within their own
lattices gives one common integral lift. Every class killed by \(p^e\) produces
such a pair, so the map is onto. This argument also shows compatibility under
reduction: on the torsion side, reducing the precision by one corresponds to
multiplication by \(p\), not simply inclusion.

If the torsion invariant factors are \(d_i\), write
\[
 \delta_{p,e}=\log_p |(L/(U+V))[p^e]|=\sum_i\min(e,v_p(d_i)).
\]
The first differences count invariant factors still active at each precision;
all primes and depths recover the finite torsion group up to isomorphism, not
the embeddings or labeled transport. Summing \(\log p\,\delta_{p,\infty}\)
gives \(\log |(L/(U+V))_{\mathrm{tors}}|\). At a single residue field the
corresponding rank data sees only the first layer. When extending the residue
field, entrywise Frobenius leaves these matrix ranks unchanged by semilinear
base change. That is a feature of this test sector, not a replacement for the
source's full Frobenius comparison or a Frobenius endomorphism of \(\mathbb Z\).

## The tournament is an actual carrier

A marked tournament on two ordered banks of \(d\) vertices carries a binary
square matrix \(A\): set \(A_{ij}=1\) iff the arc from row vertex \(i\) points
to column vertex \(j\). Fix a transitive orientation internally in each
bank. There is a bijection with \(d\)-by-\(d\) binary matrices on these marked
banks. In \(L=\mathbb Z^{d}\oplus\mathbb Z^{d}\) use the saturated charts
\[
 U=\{(x,0)\},\qquad V=\{(x,Ax)\}.
\]
Then \(L/(U+V)\simeq\operatorname{coker} A\), and for nonsingular \(A\)
the excess intersection modulo \(p^e\) is literally \(\ker(A\bmod p^e)\).
Direct sums are physical: all off-block cross-bank entries are zero. These
claims use the bank marks. An unmarked tournament or its Hamiltonian path
count is not asserted to recover the torsion chart.

## The one-arc move

Given \(m\ge1\), let \(b_1\ldots b_\ell\) be its binary digits after the first
1. Present an abelian group with generator \(x\), one name \(\bar x\), and
initial variable \(y_0\), with relations \(x+\bar x=0\),
\(y_0+\bar x=0\). At digit \(b_{i+1}\) introduce new variables
\(u_i,v_i,y_{i+1}\), and relations
\[
 y_i+u_i=0,\qquad y_i+v_i=0,\qquad
 u_i+v_i+y_{i+1}+b_{i+1}\bar x=0.
\]
Thus \(y_{i+1}=2y_i+b_{i+1}x\); \(y_\ell=mx\). Close with
\(y_\ell+t x=0\), for \(t=0\) or \(1\). All row coefficients are 0 or 1.
The marked square matrix has side \(3\ell+3\); changing \(t\) reverses just
one physical arc and changes the group from \(\mathbb Z/m\) to
\(\mathbb Z/(m+1)\). Deleting the last relation and first generator gives
a determinant-one minor by the order of variable introduction. Therefore
there is no hidden extra invariant factor. Direct sums now realize every
finite abelian torsion group in the marked carrier.

For instance, \(\mathbb Z/p\) and \(\mathbb Z/p^2\) have identical rank-drop
profiles at every ordinary residue field (after identity padding to equal
size), but their marked pullbacks differ at depth two. For \(m=p^h-1>1\)
the single closing arc creates a \(p\)-primary defect of depth \(h\) from
none at \(p\). This is an integral analogue of the marked arc move, not a
Chan–Pak count. [Exact replay](tournament-integral-pullback-defects.js)
checks 512 determinants and their unit minors spanning 256 arc flips.

## Why pairwise checks do not suffice for gluing

In \(\mathbb Z^{d+1}\), take the \(d\) axes \(e_1,\ldots,e_d\) and the last
line spanned by \(w=e_1+\cdots+e_d+m e_{d+1}\). Every proper subfamily
generates a saturated subgroup: if it includes \(w\), an omitted axis
gives a unit coordinate. The full sum has index \(m\). Then for any
\(p\mid m\) the final line intersects the span of all the axes after
reduction, but meets no proper span of those axes there. For \(d=2\) this
is a genuinely three-way defect invisible to every two-line test, and the
same mechanism works at arbitrary arity. A gluing test restricted to
overlap pairs cannot be made exact by knowing all their local indices.

The next source-level test is to identify which lattice-analogue of this
canonical excess is preserved under the published comparison record's
actual changes of basis, and whether its ordered insertion bound admits a
compatible energetic realization. The finite wedge degree here measures an
index; the Lean source uses continuous mass and an archimedean term as well.
